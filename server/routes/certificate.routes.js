// routes/certificate.routes.js
import express from "express";
import {
  issueCertificate,
  getUserCertificates,
  getCertificateById,
  downloadCertificate,
} from "../controllers/certificate.controller.js";

const router = express.Router();

// 📌 Issue a new certificate
router.post("/issue", issueCertificate);

// 📌 Get all certificates of a user
router.get("/user/:userId", getUserCertificates);

// 📌 Get single certificate by ID
router.get("/:id", getCertificateById);

// 📌 Download certificate as PDF
router.get("/:id/download", downloadCertificate);

export default router;
