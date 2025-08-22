import express from "express";
import { getUserProfile, login, logout, register, updateProfile, getAllStudents } from "./../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { isAdmin } from "../middlewares/isAdmin.js";
import { uploadThumbnail } from "../utils/multer.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile").get(isAuthenticated, getUserProfile);
router.route("/profile/update").put(isAuthenticated, uploadThumbnail.single("profilePhoto"), updateProfile);
router.route("/students").get(isAuthenticated, isAdmin, getAllStudents);

export default router;