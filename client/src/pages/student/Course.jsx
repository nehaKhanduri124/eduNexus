import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Download } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Course = ({ course, showCertificateButton = false, onIssueCertificate }) => {
  const [isIssuing, setIsIssuing] = React.useState(false);

  const handleIssueCertificate = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!onIssueCertificate) return;
    
    try {
      setIsIssuing(true);
      await onIssueCertificate(course._id);
      toast.success('Certificate issued successfully!');
    } catch (error) {
      console.error('Error issuing certificate:', error);
      toast.error('Failed to issue certificate');
    } finally {
      setIsIssuing(false);
    }
  };
  return (
    <Link to={`/course-detail/${course._id}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      >
        <Card className="relative group h-80 flex flex-col overflow-hidden rounded-xl dark:bg-gray-800 bg-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-700">

          
          {/* Enrolled ribbon */}
          {course.isEnrolled && (
           <div className="absolute top-3 left-3 z-10 hidden group-hover:block">
           <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1.5 rounded-full shadow-lg font-medium">
              Enrolled
           </div>
           </div>
          )}

          {/* Thumbnail */}
          <div className="relative">
            <img
              src={course.courseThumbnail}
              alt="course"
              className="w-full h-40 object-cover rounded-t-xl"
            />
          </div>

          <CardContent className="px-4 py-4 flex-1 flex flex-col justify-between">
            {/* Course Title - Fixed Height */}
            <div className="mb-3">
              <div className="h-12">
                <h1 className="hover:underline font-semibold text-base text-gray-900 dark:text-white line-clamp-2 leading-tight">
                  {course.courseTitle}
                </h1>
              </div>
              {/* Certificate Button */}
              {showCertificateButton && (
                <div className="mt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full text-sm bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-600 dark:text-blue-300 border-blue-200 dark:border-blue-800 hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-800/40 dark:hover:to-purple-800/40"
                    onClick={handleIssueCertificate}
                    disabled={isIssuing}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {isIssuing ? 'Issuing...' : 'Get Certificate'}
                  </Button>
                </div>
              )}
            </div>

            {/* Author + Level */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={course.creator?.photoUrl || "https://github.com/shadcn.png"}
                    alt={course.creator?.name || "Author"}
                  />
                  <AvatarFallback className="bg-blue-500 text-white text-xs">
                    {course.creator?.name?.charAt(0) || "C"}
                  </AvatarFallback>
                </Avatar>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                  {course.creator?.name}
                </p>
              </div>
              <Badge className="bg-blue-500 text-white px-2 py-0.5 text-xs rounded capitalize">
                {course.courseLevel}
              </Badge>
            </div>

            {/* Duration + Price */}
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-gray-600 dark:text-gray-400">
                Lectures • {course.duration || 0} hrs
              </span>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                ₹{course.coursePrice}
              </span>
            </div>

            {/* Star Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  strokeWidth={1.5}
                  className="text-yellow-400"
                  fill={i < Math.floor(course.rating || 4) ? "currentColor" : "none"}
                />
              ))}
              <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                {course.rating || 4}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  );
};

export default Course;
