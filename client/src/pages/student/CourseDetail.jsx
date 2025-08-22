import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams  } from "react-router-dom";
import ReactPlayer from "react-player";
import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import BuyCourseButton from "@/components/BuyCourseButton";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { BadgeInfo, Lock, PlayCircle, Users, Clock, Star, Award, BookOpen, Calendar, CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";



const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPaymentSuccess, setShowPaymentSuccess] = React.useState(false);

  React.useEffect(() => {
    if (searchParams.get("payment") === "success") {
      setShowPaymentSuccess(true);
      
      // Auto redirect to course progress after 4 seconds
      const redirectTimer = setTimeout(() => {
        navigate(`/course-progress/${courseId}`);
      }, 4000);

      // Cleanup timer on component unmount
      return () => clearTimeout(redirectTimer);
    }
  }, [searchParams, navigate, courseId]);

  const handleContinueToCourse = () => {
    setShowPaymentSuccess(false);
    navigate(`/course-progress/${courseId}`);
  };


  const { data, isLoading, isError } = useGetCourseDetailWithStatusQuery(courseId);

  // Debug log
  useEffect(() => {
    if (data) {
      console.log('Course detail API response:', data);
      console.log('Purchased status:', data.purchased);
    }
  }, [data]);

  if (isLoading) return <h1 className="text-center text-lg">Loading course details...</h1>;
  if (isError || !data) return <h1 className="text-red-600 text-center">Failed to load course details</h1>;

  const { course, purchased } = data;

  const handleContinue = () => {
    navigate(`/course-progress/${courseId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      
      {/* Payment Success Modal */}
      <AnimatePresence>
        {showPaymentSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowPaymentSuccess(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Success Icon */}
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>

              {/* Success Message */}
              <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
                Payment Successful! 🎉
              </h2>
              
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Welcome to your new course!
              </p>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                Your course has been added to My Learning. You can start learning right away.
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={handleContinueToCourse}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Start Learning Now
                </Button>
                
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Auto-redirecting in 4 seconds...
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Hero Header Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-white/5 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-3 gap-8 items-start"
          >
            {/* Course Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-4">
                <BookOpen className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="text-white font-medium">Course Details</span>
              </div>
              
              <h1 className="text-white text-4xl lg:text-5xl font-bold leading-tight">
                {course?.courseTitle}
              </h1>
              
              <p className="text-blue-100 text-lg leading-relaxed">
                {course?.subTitle || "Master new skills with this comprehensive course"}
              </p>

              {/* Course Meta */}
              <div className="flex flex-wrap items-center gap-6 text-blue-100">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <span>Created by <span className="text-yellow-400 font-semibold">{course?.creator?.name || "Expert Instructor"}</span></span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Updated {course?.createdAt?.split("T")[0]}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>{course?.enrolledStudents?.length || 0} students enrolled</span>
                </div>
              </div>

              {/* Course Stats */}
              <div className="flex flex-wrap gap-4">
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 text-sm font-semibold">
                  {course?.courseLevel || "All Levels"}
                </Badge>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <Star className="w-4 h-4 text-yellow-400 mr-2" />
                  <span className="text-white font-medium">4.8 Rating</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <Clock className="w-4 h-4 text-blue-300 mr-2" />
                  <span className="text-white font-medium">{course?.lectures?.length || 0} Lectures</span>
                </div>
              </div>
            </div>


          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left Section - Course Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Description Section */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Description
                      </h2>
                    </div>
                    <div
                      className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg"
                      dangerouslySetInnerHTML={{ __html: course?.description || "Get a deep knowledge of Data Science Fundamentals: From Zero to Insights" }}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.section>

            {/* Course Content Section */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                        <PlayCircle className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          Course Content
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">{course?.lectures?.length || 0} lectures</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {course?.lectures?.length ? (
                        course.lectures.map((lecture, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700/50 dark:to-gray-800/50 rounded-xl border border-blue-100 dark:border-gray-600 hover:from-blue-100 hover:to-purple-100 dark:hover:from-gray-600/50 dark:hover:to-gray-700/50 transition-all duration-300 group"
                          >
                            <div className="flex-shrink-0">
                              {purchased ? (
                                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                                  <PlayCircle className="w-4 h-4 text-white" />
                                </div>
                              ) : (
                                <div className="w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                                  <Lock className="w-4 h-4 text-white" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900 dark:text-white group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                                {lecture?.lectureTitle || `Lecture ${index + 1}`}
                              </p>
                            </div>
                            <div className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                              {index + 1}
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <BookOpen className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-gray-600 dark:text-gray-400 text-lg">No lectures available yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          </div>

          {/* Right Section - Video & Purchase */}
          <div className="lg:col-span-1 space-y-6">
            {/* Video Player */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="w-full"
            >
              <Card className="bg-white dark:bg-gray-800 shadow-2xl border-2 border-gray-200 dark:border-gray-700 hover:shadow-3xl hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-300 w-full">
                <CardContent className="p-0 w-full">
                  <div className="w-full aspect-video rounded-t-lg overflow-hidden relative">
                    {course?.lectures?.[0]?.videoUrl ? (
                      <ReactPlayer
                        url={course.lectures[0].videoUrl}
                        width="100%"
                        height="100%"
                        controls
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-pink-900/30">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <PlayCircle className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 font-medium">Preview not available</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 bg-gradient-to-br from-white to-blue-50/50 dark:from-gray-800 dark:to-gray-900">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <PlayCircle className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
                        {course?.lectures?.[0]?.lectureTitle || "Introduction to Data Science"}
                      </h3>
                    </div>
                    
                    {/* Price */}
                    <div className="text-center mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800">
                      <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        ₹{course?.coursePrice || 0}
                      </span>
                      <p className="text-green-700 dark:text-green-300 text-sm mt-1 font-medium">One-time payment</p>
                    </div>

                    {/* Purchase Button */}
                    <div>
                      {purchased ? (
                        <Button 
                          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                          onClick={handleContinue}
                        >
                          <PlayCircle className="w-5 h-5 mr-2" />
                          Continue Course
                        </Button>
                      ) : (
                        <BuyCourseButton courseId={courseId} />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
