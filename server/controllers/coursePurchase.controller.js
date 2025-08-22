import Stripe from "stripe";
import mongoose from "mongoose"; // ✅ Proper placement at top

import { Course } from "../models/course.model.js";
import { CoursePurchase } from "../models/coursePurchase.model.js";
import { Lecture } from "../models/lecture.model.js";
import { User } from "../models/user.model.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ===============================
// 1. Create Stripe Checkout Session
// ===============================
export const createCheckoutSession = async (req, res) => {
  try {
    const userId = req.id;
    const { courseId } = req.body;

    console.log("REQ.ID:", userId);

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found!" });

    // ✅ Prevent double purchase
    const alreadyPurchased = await CoursePurchase.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      courseId: new mongoose.Types.ObjectId(courseId),
      status: "completed"
    });

    if (alreadyPurchased) {
      return res.status(400).json({ success: false, message: "Course already purchased." });
    }

    // Step 1: Create and save purchase record first to get its ID
    const newPurchase = new CoursePurchase({
      courseId,
      userId,
      amount: course.coursePrice,
      status: "pending",
      paymentId: `temp_${Date.now()}` // Temporary ID to be updated after session creation
    });
    
    const savedPurchase = await newPurchase.save();
    console.log('Created purchase record with ID:', savedPurchase._id);

    // Step 2: Create Stripe session with purchase ID in metadata
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "INR",
            product_data: {
              name: course.courseTitle,
              images: [course.courseThumbnail],
            },
            unit_amount: course.coursePrice * 100,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `http://localhost:3001/course-detail/${courseId}?payment=success`,
      cancel_url: `http://localhost:3001/course-detail/${courseId}`,
      client_reference_id: savedPurchase._id.toString(), // Important for webhook
      metadata: {
        courseId,
        userId,
        purchaseId: savedPurchase._id.toString() // Additional reference
      },
      shipping_address_collection: {
        allowed_countries: ["US", "GB", "CA", "AU", "SG"],
      },
    });

    // Step 3: Update purchase with actual Stripe session ID
    savedPurchase.paymentId = session.id;
    await savedPurchase.save();
    console.log('Updated purchase with Stripe session ID:', session.id);

    if (!session.url) {
      return res.status(400).json({
        success: false,
        message: "Error while creating session",
      });
    }

    await newPurchase.save();

    return res.status(200).json({
      success: true,
      url: session.url,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ===============================
// 2. Stripe Webhook for Payment Confirmation
// ===============================
export const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const secret = process.env.WEBHOOK_ENDPOINT_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, secret);
  } catch (error) {
    console.error("Webhook signature verification failed:", error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  if (event.type === "checkout.session.completed") {
    console.log("Stripe: checkout.session.completed received");

    try {
      const session = event.data.object;
      const { userId, courseId } = session.metadata;

      // Try multiple methods to find the purchase record
      let purchase;
      
      // 1. Try by paymentId (Stripe session ID)
      if (session.id) {
        purchase = await CoursePurchase.findOne({ 
          paymentId: session.id 
        }).populate("courseId");
        if (purchase) console.log("Found purchase by paymentId");
      }
      
      // 2. Try by client_reference_id (stored in metadata)
      if (!purchase && session.client_reference_id) {
        purchase = await CoursePurchase.findById(session.client_reference_id).populate("courseId");
        if (purchase) console.log("Found purchase by client_reference_id");
      }
      
      // 3. Try by metadata (fallback)
      if (!purchase && session.metadata?.purchaseId) {
        purchase = await CoursePurchase.findById(session.metadata.purchaseId).populate("courseId");
        if (purchase) console.log("Found purchase by metadata.purchaseId");
      }

      if (!purchase) {
        console.error("No matching purchase found for:", {
          sessionId: session.id,
          clientReferenceId: session.client_reference_id,
          metadata: session.metadata
        });
        return res.status(404).send("Purchase not found");
      }

      // ✅ Update purchase status
      purchase.status = "completed";
      purchase.amount = session.amount_total / 100;
      await purchase.save();

      // ✅ Update lectures (optional)
      if (purchase.courseId?.lectures?.length) {
        await Lecture.updateMany(
          { _id: { $in: purchase.courseId.lectures } },
          { $set: { isPreviewFree: true } }
        );
      }

      // ✅ Add course to user
      await User.findByIdAndUpdate(userId, {
        $addToSet: { enrolledCourses: courseId },
      });

      // ✅ Add student to course
      await Course.findByIdAndUpdate(courseId, {
        $addToSet: { enrolledStudents: userId },
      });

      console.log("Purchase completed and DB updated.");
    } catch (err) {
      console.error("Error processing webhook event:", err);
      return res.status(500).send("Server Error");
    }
  }

  res.status(200).send();
};

// ===============================
// 3. Get Course Detail + Purchase Status
// ===============================
export const getCourseDetailWithPurchaseStatus = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    const course = await Course.findById(courseId)
      .populate("creator")
      .populate("lectures");

    const purchaseRecord = await CoursePurchase.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      courseId: new mongoose.Types.ObjectId(courseId),
      status: "completed",
    });

    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    return res.status(200).json({
      course,
      purchased: !!purchaseRecord,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch course details" });
  }
};


// 4. Get All Purchased Courses

export const getAllPurchasedCourse = async (req, res) => {
  try {
    const userId = req.id;

    const purchasedCourses = await CoursePurchase.find({
      userId,
      status: "completed",
    }).populate("courseId");

    return res.status(200).json({
      purchasedCourse: purchasedCourses || [],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
