import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lecture.model.js";
import { CoursePurchase } from "../models/coursePurchase.model.js"; 
import { v2 as cloudinary } from "cloudinary";
import { isValidObjectId } from "mongoose";
import { uploadMedia, deleteMediaFromCloudinary } from "../utils/cloudinary.js";

// ✅ NEW: GET COURSE WITH STATUS (used by frontend)

const deleteVideoFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'video' });
    console.log(`Successfully deleted video ${publicId} from Cloudinary`);
  } catch (error) {
    console.error(`Error deleting video ${publicId} from Cloudinary:`, error);
    throw error; // Re-throw to handle in the calling function
  }
};

export const getCourseWithStatus = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id;

    if (!courseId || !isValidObjectId(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID format"
      });
    }

    // Find the course with populated lectures
    const course = await Course.findById(courseId)
      .populate({
        path: 'lectures',
        select: 'lectureTitle videoUrl publicId isPreviewFree',
        options: { sort: { createdAt: 1 } }
      });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found!"
      });
    }

    // Check if user has purchased the course
    const isPurchased = await CoursePurchase.findOne({
      courseId: course._id,
      userId,
    });

    // Get user's progress for this course
    let progress = 0;
    if (isPurchased) {
      const totalLectures = course.lectures.length;
      if (totalLectures > 0) {
        const completedLectures = isPurchased.completedLectures?.length || 0;
        progress = Math.round((completedLectures / totalLectures) * 100);
      }
    }

    return res.status(200).json({
      success: true,
      course: {
        ...course.toObject(),
        isPurchased: !!isPurchased,
        progress,
      },
    });

  } catch (error) {
    console.error("Error in getCourseWithStatus:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to get course status",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


export const createCourse = async (req, res) => {
  try {
    const { courseTitle, category } = req.body;
    if (!courseTitle || !category) {
      return res.status(400).json({
        message: "Course title and category is required.",
      });
    }

    const course = await Course.create({
      courseTitle,
      category,
      creator: req.id,
    });

    return res.status(201).json({
      course,
      message: "Course created.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to create course",
    });
  }
};

export const searchCourse = async (req, res) => {
  try {
    const { query = "", categories = "", sortByPrice = "" } = req.query;

    const parsedCategories = categories
      ? categories.split(",").map((cat) => cat.trim())
      : [];

    let filter = [{ isPublished: true }];

    // If search query exists, push $or condition
    if (query.trim()) {
      filter.push({
        $or: [
          { courseTitle: { $regex: query, $options: "i" } },
          { subTitle: { $regex: query, $options: "i" } },
          { category: { $regex: query, $options: "i" } },
        ],
      });
    }

    // If category selected, push category filter
    if (parsedCategories.length > 0) {
      filter.push({
        category: { $in: parsedCategories },
      });
    }

    // Sorting logic
    const sortOptions = {};
    if (sortByPrice === "low") sortOptions.coursePrice = 1;
    if (sortByPrice === "high") sortOptions.coursePrice = -1;

    const courses = await Course.find({ $and: filter })
      .populate({ path: "creator", select: "name photoUrl" })
      .sort(sortOptions);

    return res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};




export const getPublishedCourse = async (_, res) => {
  try {
    const courses = await Course.find({ isPublished: true }).populate({
      path: "creator",
      select: "name photoUrl",
    });
    if (!courses) {
      return res.status(404).json({
        message: "Course not found",
      });
    }
    return res.status(200).json({
      courses,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get published courses",
    });
  }
};

export const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.id;
    const courses = await Course.find({ creator: userId });
    if (!courses) {
      return res.status(404).json({
        courses: [],
        message: "Course not found",
      });
    }
    return res.status(200).json({
      courses,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to create course",
    });
  }
};

export const editCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const {
      courseTitle,
      subTitle,
      description,
      category,
      courseLevel,
      coursePrice,
    } = req.body;
    const thumbnail = req.file;

    let course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        message: "Course not found!",
      });
    }

    let courseThumbnail;
    if (thumbnail) {
      if (course.courseThumbnail) {
        const publicId = course.courseThumbnail.split("/").pop().split(".")[0];
        await deleteMediaFromCloudinary(publicId);
      }
      courseThumbnail = await uploadMedia(thumbnail.path);
    }

    const updateData = {
      courseTitle,
      subTitle,
      description,
      category,
      courseLevel,
      coursePrice,
      courseThumbnail: courseThumbnail?.secure_url,
    };

    course = await Course.findByIdAndUpdate(courseId, updateData, { new: true });

    return res.status(200).json({
      course,
      message: "Course updated successfully.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to create course",
    });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    if (!courseId || !isValidObjectId(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID format"
      });
    }

    const course = await Course.findById(courseId)
      .populate({
        path: 'lectures',
        select: 'lectureTitle videoUrl publicId isPreviewFree',
        options: { sort: { createdAt: 1 } }
      });
      
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found!"
      });
    }
    
    return res.status(200).json({
      success: true,
      course,
    });
    
  } catch (error) {
    console.error("Error in getCourseById:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to get course",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const createLecture = async (req, res) => {
  try {
    console.log("=== CREATE LECTURE REQUEST ===");
    console.log("Request body:", req.body);
    console.log("Request file:", req.file ? {
      fieldname: req.file.fieldname,
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    } : "No file uploaded");
    console.log("Request params:", req.params);
    console.log("Request headers:", req.headers);

    const { lectureTitle, isPreviewFree = false } = req.body;
    const { courseId } = req.params;

    if (!lectureTitle || !courseId) {
      console.error("Missing required fields:", { lectureTitle, courseId });
      return res.status(400).json({
        success: false,
        message: `Missing required fields. Got: ${JSON.stringify({ lectureTitle, courseId })}`,
      });
    }

    if (!req.file) {
      console.error("No file was uploaded or file upload failed");
      return res.status(400).json({
        success: false,
        message: "Video file is required and must be a valid video file",
        details: {
          allowedTypes: ["mp4", "mov", "avi", "mkv", "webm"],
          maxSize: "100MB"
        }
      });
    }

    // Upload video to Cloudinary
    let videoUrl = 'No video URL';
    let publicId = null;
    let hasVideo = false;

    try {
      // Convert buffer to base64 for Cloudinary upload
      const base64Video = req.file.buffer.toString('base64');
      const dataUri = `data:${req.file.mimetype};base64,${base64Video}`;
      
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_large(dataUri, 
          {
            resource_type: "video",
            folder: "lectures",
            chunk_size: 6000000, // 6MB chunks for better reliability
            public_id: `lecture-${Date.now()}`
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
      });

      if (!result) {
        throw new Error('Cloudinary upload returned no result');
      }

      videoUrl = result.secure_url;
      publicId = result.public_id;
      hasVideo = true;
    } catch (uploadError) {
      console.error("Cloudinary upload error:", uploadError);
      return res.status(500).json({
        success: false,
        message: "Failed to upload video to Cloudinary",
        error: process.env.NODE_ENV === 'development' ? uploadError.message : undefined
      });
    }

    // Create the lecture with video info
    const lecture = await Lecture.create({
      lectureTitle,
      videoUrl,
      publicId,
      hasVideo,
      isPreviewFree: isPreviewFree === 'true' || isPreviewFree === true,
    });

    // Add lecture to course
    const course = await Course.findById(courseId);
    if (!course) {
      // Clean up the lecture if course not found
      await Lecture.findByIdAndDelete(lecture._id);
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    course.lectures.push(lecture._id);
    await course.save();

    return res.status(201).json({
      success: true,
      lecture: {
        ...lecture.toObject(),
        hasVideo,
        videoUrl
      },
      message: "Lecture created successfully",
    });
  } catch (error) {
    console.error("Error in createLecture:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create lecture",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getCourseLecture = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("lectures");
    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }
    return res.status(200).json({
      lectures: course.lectures,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get lectures",
    });
  }
};

export const editLecture = async (req, res) => {
  try {
    const { lectureTitle, isPreviewFree, videoInfo } = req.body;
    const { courseId, lectureId } = req.params;

    if (!lectureId || !isValidObjectId(lectureId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lecture ID format"
      });
    }

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({ 
        success: false,
        message: "Lecture not found!" 
      });
    }

    // Update video if new video info is provided
    if (videoInfo?.videoUrl && videoInfo?.publicId) {
      // Delete old video from Cloudinary if exists
      if (lecture.publicId) {
        try {
          await deleteVideoFromCloudinary(lecture.publicId);
        } catch (error) {
          console.error("Error deleting old video:", error);
          // Continue with update even if deletion fails
        }
      }
      
      // Update video info
      lecture.videoUrl = videoInfo.videoUrl;
      lecture.publicId = videoInfo.publicId;
      console.log("Video info updated from frontend:", videoInfo.videoUrl);
    }
    // Handle direct file upload (if needed)
    else if (req.file) {
      if (lecture.publicId) {
        try {
          await deleteVideoFromCloudinary(lecture.publicId);
        } catch (error) {
          console.error("Error deleting old video:", error);
        }
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "video",
        folder: "lectures",
      });

      lecture.videoUrl = result.secure_url;
      lecture.publicId = result.public_id;
      console.log("Video uploaded to Cloudinary:", result.secure_url);
    }

    // Update other fields
    if (lectureTitle) lecture.lectureTitle = lectureTitle;
    if (isPreviewFree !== undefined) lecture.isPreviewFree = isPreviewFree;

    console.log("🎯 Saving lecture with data:", {
      lectureTitle: lecture.lectureTitle,
      videoUrl: lecture.videoUrl,
      publicId: lecture.publicId,
      isPreviewFree: lecture.isPreviewFree
    });

    // Save the lecture
    const updatedLecture = await lecture.save();
    console.log("✅ Lecture saved successfully:", updatedLecture);

    return res.status(200).json({
      success: true,
      lecture: updatedLecture,
      message: "Lecture updated successfully.",
    });
  } catch (error) {
    console.error("❌ Error in editLecture:", error);
    return res.status(500).json({ 
      success: false,
      message: "Failed to update lecture",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const removeLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const lecture = await Lecture.findByIdAndDelete(lectureId);
    if (!lecture) {
      return res.status(404).json({
        message: "Lecture not found!",
      });
    }

    if (lecture.publicId) {
      await deleteVideoFromCloudinary(lecture.publicId);
    }

    await Course.updateOne(
      { lectures: lectureId },
      { $pull: { lectures: lectureId } }
    );

    return res.status(200).json({
      message: "Lecture removed successfully.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to remove lecture",
    });
  }
};

export const getLectureById = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({
        message: "Lecture not found!",
      });
    }
    return res.status(200).json({
      lecture,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get lecture by id",
    });
  }
};

export const togglePublishCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { publish } = req.query;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        message: "Course not found!",
      });
    }

    course.isPublished = publish === "true";
    await course.save();

    const statusMessage = course.isPublished ? "Published" : "Unpublished";
    return res.status(200).json({
      message: `Course is ${statusMessage}`,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to update status",
    });
  }
};
