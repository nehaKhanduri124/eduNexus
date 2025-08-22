import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { uploadThumbnail, uploadVideo } from "../utils/multer.js";
import {
  createCourse,
  createLecture,
  editCourse,
  editLecture,
  getCourseById,
  getCourseLecture,
  getCreatorCourses,
  getLectureById,
  getPublishedCourse,
  removeLecture,
  searchCourse,
  togglePublishCourse,
  getCourseWithStatus,
} from "../controllers/course.controller.js";

const router = express.Router();

// Add this middleware to log all incoming requests to course routes
router.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log('Request params:', req.params);
  console.log('Request query:', req.query);
  next();
});

// Add this test route at the top of your routes
router.get('/test', (req, res) => {
  console.log('Test endpoint hit!');
  res.json({ success: true, message: 'API is working!' });
});

// Course routes
router.route("/")
  .post(isAuthenticated, createCourse)
  .get(isAuthenticated, getCreatorCourses);

router.get("/search", isAuthenticated, searchCourse);
router.get("/published-courses", getPublishedCourse);

// More specific routes should come first
router.get("/:courseId/status", isAuthenticated, getCourseWithStatus);

// Lectures routes - should come before the general :courseId route
router.route("/:courseId/lecture")
  .post(isAuthenticated, uploadVideo.single("video"), createLecture)
  .get(isAuthenticated, getCourseLecture);

router.route("/:courseId/lecture/:lectureId")
  .post(isAuthenticated, uploadVideo.single("video"), editLecture)
  .delete(isAuthenticated, removeLecture);

// Course edit & publish - more general route comes last
router.route("/:courseId")
  .put(isAuthenticated, uploadThumbnail.single("courseThumbnail"), editCourse)
  .get(isAuthenticated, getCourseById)
  .patch(isAuthenticated, togglePublishCourse);

// Get single lecture - should be after the more specific routes
router.get("/lecture/:lectureId", isAuthenticated, getLectureById);

export default router;
