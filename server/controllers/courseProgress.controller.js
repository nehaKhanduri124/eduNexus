import { CourseProgress } from "../models/courseProgress.js";
import { Course } from "../models/course.model.js";
import { issueCertificate } from "./certificate.controller.js";

export const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    // step-1 fetch the user course progress
    let courseProgress = await CourseProgress.findOne({
      courseId,
      userId,
    }).populate({
      path: 'courseId',
      populate: {
        path: 'lectures',
        select: 'lectureTitle videoUrl isPreviewFree publicId _id',
      },
    });

    // Get course details with all necessary lecture fields
    const courseDetails = await Course.findById(courseId)
      .populate({
        path: 'lectures',
        select: 'lectureTitle videoUrl isPreviewFree publicId _id',
        options: { lean: true } // Ensure we get plain JavaScript objects
      })
      .lean();

    if (!courseDetails) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    // Ensure all lectures have the required fields
    courseDetails.lectures = courseDetails.lectures.map(lecture => ({
      ...lecture,
      videoUrl: lecture.videoUrl || null,
      publicId: lecture.publicId || null,
      isPreviewFree: lecture.isPreviewFree || false
    }));

    console.log('Course Lectures with video URLs:', 
      courseDetails.lectures.map(l => ({
        _id: l._id,
        lectureTitle: l.lectureTitle,
        hasVideo: !!l.videoUrl,
        videoUrl: l.videoUrl ? 'Video URL present' : 'No video URL'
      }))
    );

    // Step-2 If no progress found, return course details with an empty progress
    if (!courseProgress) {
      return res.status(200).json({
        data: {
          courseDetails,
          progress: [],
          completed: false,
        },
      });
    }

    // Step-3 Return the user's course progress along with course details
    return res.status(200).json({
      data: {
        courseDetails,
        progress: courseProgress.lectureProgress,
        completed: courseProgress.completed,
      },
    });
  } catch (error) {
    console.error('Error in getCourseProgress:', error);
    return res.status(500).json({
      message: "Failed to fetch course progress",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

export const updateLectureProgress = async (req, res) => {
  try {
    const { courseId, lectureId } = req.params;
    const userId = req.id;

    // fetch or create course progress
    let courseProgress = await CourseProgress.findOne({ courseId, userId });

    if (!courseProgress) {
      // If no progress exist, create a new record
      courseProgress = new CourseProgress({
        userId,
        courseId,
        completed: false,
        lectureProgress: [],
      });
    }

    // find the lecture progress in the course progress
    const lectureIndex = courseProgress.lectureProgress.findIndex(
      (lecture) => lecture.lectureId === lectureId
    );

    if (lectureIndex !== -1) {
      // if lecture already exist, update its status
      courseProgress.lectureProgress[lectureIndex].viewed = true;
    } else {
      // Add new lecture progress
      courseProgress.lectureProgress.push({
        lectureId,
        viewed: true,
      });
    }

    // if all lecture is complete
    const lectureProgressLength = courseProgress.lectureProgress.filter(
      (lectureProg) => lectureProg.viewed
    ).length;

    const course = await Course.findById(courseId);

    if (course.lectures.length === lectureProgressLength)
      courseProgress.completed = true;

    await courseProgress.save();

    return res.status(200).json({
      message: "Lecture progress updated successfully.",
    });
  } catch (error) {
    console.log(error);
  }
};

export const markAsCompleted = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    const courseProgress = await CourseProgress.findOne({ courseId, userId });
    if (!courseProgress) {
      return res.status(404).json({ message: "Course progress not found" });
    }

    // Mark all lectures as viewed and update completion status
    courseProgress.lectureProgress.forEach(lectureProgress => {
      lectureProgress.viewed = true;
    });
    courseProgress.completed = true;
    await courseProgress.save();

    // Issue certificate upon course completion
    try {
      // Create a mock request object for the certificate controller
      const certReq = {
        body: { userId, courseId },
        id: userId
      };
      const certRes = {
        status: (code) => ({
          json: (data) => {
            if (code >= 400) {
              console.error('Error issuing certificate:', data);
            } else {
              console.log('Certificate issued successfully:', data);
            }
          }
        }),
        json: (data) => console.log('Certificate response:', data)
      };

      // Call the certificate issuance function
      await issueCertificate(certReq, certRes);
    } catch (certError) {
      console.error('Error in certificate issuance:', certError);
      // Don't fail the entire request if certificate issuance fails
    }

    return res.status(200).json({ 
      message: "Course marked as completed.",
      completed: true
    });
  } catch (error) {
    console.error('Error in markAsCompleted:', error);
    return res.status(500).json({ 
      message: "An error occurred while updating course progress" 
    });
  }
};

export const markAsInCompleted = async (req, res) => {
    try {
      const { courseId } = req.params;
      const userId = req.id;
  
      const courseProgress = await CourseProgress.findOne({ courseId, userId });
      if (!courseProgress)
        return res.status(404).json({ message: "Course progress not found" });
  
      courseProgress.lectureProgress.map(
        (lectureProgress) => (lectureProgress.viewed = false)
      );
      courseProgress.completed = false;
      await courseProgress.save();
      return res.status(200).json({ message: "Course marked as incompleted." });
    } catch (error) {
      console.log(error);
    }
  };
