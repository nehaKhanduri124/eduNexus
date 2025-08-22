import express from "express";
import { uploadVideo } from "../utils/multer.js";
import { uploadMedia } from "../utils/cloudinary.js";
import fs from 'fs';
import path from 'path';

const router = express.Router();

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

router.route("/upload-video").post(uploadVideo.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded or file upload failed"
            });
        }

        console.log("Uploading file:", req.file);
        const result = await uploadMedia(req.file.path);
        
        // Clean up the temporary file
        fs.unlinkSync(req.file.path);
        
        res.status(200).json({
            success: true,
            url: result.secure_url,
            publicId: result.public_id
        });
    } catch (error) {
        console.error("Error uploading video:", error);
        
        // Clean up the temporary file if it exists
        if (req.file?.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        
        res.status(500).json({
            success: false,
            message: "Failed to upload video",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

export default router;