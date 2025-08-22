import { Badge } from "@/components/ui/badge";
import React from "react";
import { Link } from "react-router-dom";
import { Star, Clock, Users } from "lucide-react";

const SearchResult = ({ course }) => {
   
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600">
      <Link
        to={`/course-detail/${course._id}`}
        className="flex flex-col md:flex-row gap-0 group"
      >
        <div className="md:w-80 h-48 md:h-56 relative overflow-hidden">
          <img
            src={course.courseThumbnail}
            alt="course-thumbnail"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
        
        <div className="flex-1 p-6 space-y-4">
          <div className="space-y-3">
            <h1 className="font-bold text-xl md:text-2xl bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
              {course.courseTitle}
            </h1>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
              {course.subTitle}
            </p>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Instructor: <span className="font-semibold text-gray-900 dark:text-white">{course.creator?.name}</span>
              </p>
            </div>
            
            <div className="flex items-center justify-between">
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-3 py-1 text-sm font-semibold border-none">
                {course.courseLevel}
              </Badge>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration || "Self-paced"}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span>{course.rating || "4.5"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
      
      <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
        <div className="flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Price</p>
            <h2 className="font-bold text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              ₹{course.coursePrice}
            </h2>
          </div>
          <Link
            to={`/course-detail/${course._id}`}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            View Course
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SearchResult;
