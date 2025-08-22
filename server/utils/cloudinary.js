import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import path from "path";
dotenv.config({});

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

/**
 * Upload media to Cloudinary with dynamic resource_type
 * Automatically detects image/video based on file extension
 * @param {string} file - local file path
 * @returns {object} uploadResponse
 */
export const uploadMedia = async (file) => {
  try {
    const ext = path.extname(file).toLowerCase();

    // Choose resource_type based on file extension
    let resourceType = "image";
    if ([".mp4", ".mov", ".avi", ".mkv", ".webm"].includes(ext)) {
      resourceType = "video";
    }

    const uploadResponse = await cloudinary.uploader.upload(file, {
      resource_type: resourceType,
    });

    return uploadResponse;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    throw new Error("Failed to upload media to Cloudinary");
  }
};

/**
 * Delete image or video from Cloudinary (auto detects)
 * @param {string} publicId
 * @returns void
 */
export const deleteMediaFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId, {
      invalidate: true,
    });
  } catch (error) {
    console.error("Cloudinary Delete Error:", error);
    throw new Error("Failed to delete media from Cloudinary");
  }
};

/**
 * Specifically delete video file from Cloudinary
 * @param {string} publicId
 */
export const deleteVideoFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "video",
      invalidate: true,
    });
  } catch (error) {
    console.error("Cloudinary Video Delete Error:", error);
    throw new Error("Failed to delete video from Cloudinary");
  }
};
