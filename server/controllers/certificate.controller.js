// controllers/certificate.controller.js
import Certificate from "../models/certificate.model.js";
import { Course } from "../models/course.model.js";
import { User } from "../models/user.model.js";
import { uploadMedia } from "../utils/cloudinary.js";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

// 📌 Generate a unique certificate ID
const generateCertificateId = () => {
  return "CERT-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
};

// 📌 Generate certificate PDF
const generateCertificatePDF = async (user, course, certificateId) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ layout: "landscape", size: "A4" });
      const filePath = path.join("tmp", `${certificateId}.pdf`);
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      // Title
      doc.fontSize(28).text("Certificate of Completion", {
        align: "center",
        underline: true,
      });

      doc.moveDown(2);
      doc.fontSize(18).text(`This is to certify that`, { align: "center" });

      doc.moveDown(1);
      doc.fontSize(24).text(`${user.name}`, {
        align: "center",
      });

      doc.moveDown(1);
      doc.fontSize(18).text(
        `has successfully completed the course`,
        { align: "center" }
      );

      doc.moveDown(1);
      doc.fontSize(22).text(`${course.title}`, {
        align: "center",
      });

      doc.moveDown(2);
      doc.fontSize(14).text(`Certificate ID: ${certificateId}`, {
        align: "center",
      });

      doc.fontSize(14).text(`Issued on: ${new Date().toDateString()}`, {
        align: "center",
      });

      doc.end();

      stream.on("finish", () => resolve(filePath));
      stream.on("error", (err) => reject(err));
    } catch (error) {
      reject(error);
    }
  });
};

// 📌 Issue a new certificate
export const issueCertificate = async (req, res) => {
  try {
    const { userId, courseId } = req.body;

    const user = await User.findById(userId);
    const course = await Course.findById(courseId);

    if (!user || !course) {
      return res.status(404).json({ message: "User or Course not found" });
    }

    const certificateId = generateCertificateId();

    // 1️⃣ Generate PDF
    const pdfPath = await generateCertificatePDF(user, course, certificateId);

    // 2️⃣ Upload to Cloudinary
    const uploadResult = await uploadMedia(pdfPath);

    // 3️⃣ Save certificate in DB
    const certificate = await Certificate.create({
      user: user._id,
      course: course._id,
      certificateId,
      certificateUrl: uploadResult.secure_url,
    });

    // 4️⃣ Delete local tmp file
    fs.unlinkSync(pdfPath);

    res.status(201).json({
      success: true,
      message: "Certificate issued successfully",
      certificate,
    });
  } catch (error) {
    console.error("Error issuing certificate:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📌 Get all certificates of a user
export const getUserCertificates = async (req, res) => {
  try {
    const { userId } = req.params;

    const certificates = await Certificate.find({ user: userId })
      .populate("course", "title description")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, certificates });
  } catch (error) {
    console.error("Error fetching user certificates:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📌 Get single certificate details
export const getCertificateById = async (req, res) => {
  try {
    const { id } = req.params;

    const certificate = await Certificate.findById(id)
      .populate("user", "name email")
      .populate("course", "title description");

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.status(200).json({ success: true, certificate });
  } catch (error) {
    console.error("Error fetching certificate by ID:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📌 Download certificate as PDF
export const downloadCertificate = async (req, res) => {
  try {
    const { id } = req.params;

    const certificate = await Certificate.findById(id)
      .populate("user", "name email")
      .populate("course", "title description");

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    // Generate a new PDF for download
    const pdfPath = await generateCertificatePDF(
      certificate.user,
      certificate.course,
      certificate.certificateId
    );

    // Set headers for file download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="certificate-${certificate.certificateId}.pdf"`);
    
    // Stream the file
    const fileStream = fs.createReadStream(pdfPath);
    fileStream.pipe(res);
    
    // Clean up the temporary file
    fileStream.on('end', () => {
      fs.unlinkSync(pdfPath);
    });
    
  } catch (error) {
    console.error("Error downloading certificate:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
