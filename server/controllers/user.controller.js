import {User} from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
import { deleteMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";

export const register = async (req,res) => {
    try {
       
        const {name, email, password} = req.body; // patel214
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                success:false,
                message:"User already exist with this email."
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            name,
            email,
            password:hashedPassword
        });
        return res.status(201).json({
            success:true,
            message:"Account created successfully."
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to register"
        })
    }
}
export const login = async (req,res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            });
        }
        generateToken(res, user, `Welcome back ${user.name}`);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to login"
        })
    }
}
export const logout = async (_,res) => {
    try {
        return res.status(200).cookie("token", "", {maxAge:0}).json({
            message:"Logged out successfully.",
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to logout"
        }) 
    }
}
export const getUserProfile = async (req,res) => {
    try {
        const userId = req.id;
        const user = await User.findById(userId).select("-password").populate("enrolledCourses");
        if(!user){
            return res.status(404).json({
                message:"Profile not found",
                success:false
            })
        }
        return res.status(200).json({
            success:true,
            user
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to load user"
        })
    }
}
export const updateProfile = async (req, res) => {
    try {
      const userId = req.id;
      const { name } = req.body;
      const profilePhoto = req.file;
  
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          message: "User not found",
          success: false,
        });
      }
  
      const updatedData = { name };
  
      // Only update photo if a new one is uploaded
      if (profilePhoto) {
        // delete old photo if it exists
        if (user.photoUrl) {
          const publicId = user.photoUrl.split("/").pop().split(".")[0];
          await deleteMediaFromCloudinary(publicId);
        }
  
        // upload new photo
        const cloudResponse = await uploadMedia(profilePhoto.path);
        updatedData.photoUrl = cloudResponse.secure_url;
      }
  
      const updatedUser = await User.findByIdAndUpdate(userId, updatedData, {
        new: true,
      }).select("-password");
  
      return res.status(200).json({
        success: true,
        user: updatedUser,
        message: "Profile updated successfully.",
      });
    } catch (error) {
        console.error("Update profile error:", error); // ✅ Print complete error object
        return res.status(500).json({
          success: false,
          message: "Failed to update profile",
        });
      }
      
  };
  

// Get all students for admin dashboard
export const getAllStudents = async (req, res) => {
    try {
        const students = await User.find({ role: "student" })
            .select("-password")
            .populate({
                path: "enrolledCourses",
                select: "courseTitle coursePrice"
            })
            .sort({ createdAt: -1 });

        // Calculate additional stats for each student
        const studentsWithStats = students.map(student => {
            const totalSpent = student.enrolledCourses.reduce((acc, course) => {
                return acc + (course.coursePrice || 0);
            }, 0);

            const lastActive = student.updatedAt || student.createdAt;

            return {
                _id: student._id,
                name: student.name,
                email: student.email,
                photoUrl: student.photoUrl,
                enrolledCourses: student.enrolledCourses,
                totalSpent,
                lastActive,
                joinDate: student.createdAt,
                enrolledCoursesCount: student.enrolledCourses.length,
                status: student.enrolledCourses.length > 0 ? "active" : "inactive"
            };
        });

        // Calculate overall statistics
        const totalStudents = studentsWithStats.length;
        const activeStudents = studentsWithStats.filter(s => s.status === "active").length;
        const totalRevenue = studentsWithStats.reduce((acc, s) => acc + s.totalSpent, 0);
        const avgCoursesPerStudent = totalStudents > 0 ? 
            (studentsWithStats.reduce((acc, s) => acc + s.enrolledCoursesCount, 0) / totalStudents).toFixed(1) : 0;

        return res.status(200).json({
            success: true,
            students: studentsWithStats,
            stats: {
                totalStudents,
                activeStudents,
                totalRevenue,
                avgCoursesPerStudent
            }
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch students"
        });
    }
};