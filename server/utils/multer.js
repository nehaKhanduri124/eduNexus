import multer from "multer";
import path from 'path';
import fs from 'fs';

// Create uploads directory if it doesn't exist
const createUploadDirs = () => {
  const baseDir = path.join(process.cwd(), 'uploads');
  const dirs = [
    path.join(baseDir, 'thumbnails'),
    path.join(baseDir, 'videos')
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`Created directory: ${dir}`);
    }
  });
};

// Run directory creation on import
createUploadDirs();

// Configure storage for course thumbnails (images)
const thumbnailStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/thumbnails/')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'thumbnail-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// Configure storage for lecture videos (in memory)
const videoStorage = multer.memoryStorage();

// File filter for thumbnails (images)
const imageFilter = (req, file, cb) => {
    const filetypes = /jpe?g|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype.startsWith('image/');
    
    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Only image files are allowed for thumbnails!'), false);
    }
};

// File filter for videos
const videoFilter = (req, file, cb) => {
    const filetypes = /mp4|mov|avi|mkv|webm/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype.startsWith('video/');
    
    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Only video files are allowed!'), false);
    }
};

// Initialize upload for thumbnails
export const uploadThumbnail = multer({
    storage: thumbnailStorage,
    fileFilter: imageFilter,
    limits: {
        fileSize: 1024 * 1024 * 5, // 5MB limit for thumbnails
        files: 1
    }
});

// Initialize upload for videos
export const uploadVideo = multer({
    storage: videoStorage,
    fileFilter: videoFilter,
    limits: {
        fileSize: 100 * 1024 * 1024, // 100MB limit
        files: 1
    }
});
