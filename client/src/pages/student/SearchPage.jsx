import React, { useState } from "react";
import Filter from "./Filter";
import SearchResult from "./SearchResult";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetSearchCourseQuery } from "@/features/api/courseApi";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, Search, BookOpen, Filter as FilterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");
  const [selectedCategories, setSelectedCatgories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

 const { data, isLoading } = useGetSearchCourseQuery({
  searchQuery: query,
  categories: selectedCategories.join(","),  // ✅ Fixed
  sortByPrice,
});

  const isEmpty = !isLoading && data?.courses.length === 0;

  const handleFilterChange = (categories, price) => {
    setSelectedCatgories(categories);
    setSortByPrice(price);
  }
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Header Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 py-16">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-white/5 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Search className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="text-white font-medium">Search Results</span>
            </div>
            
            <h1 className="text-white text-4xl lg:text-5xl font-bold mb-4">
              Results for "<span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">{query || "All Courses"}</span>"
            </h1>
            
            <p className="text-blue-100 text-lg mb-8">
              {isLoading ? "Searching..." : `Found ${data?.courses?.length || 0} courses matching your search`}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-2 py-12">
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Sidebar Filter - Positioned to far left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-72 lg:ml-4"
          >
            <div className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-xl border border-blue-100 dark:border-gray-700 p-6 sticky top-24">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <FilterIcon className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Filter Courses
                </h2>
              </div>
              <Filter handleFilterChange={handleFilterChange}/>
            </div>
          </motion.div>

          {/* Results Section - Positioned more to the right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex-1 lg:mr-8 lg:ml-4"
          >
            {/* Results Header */}
            <div className="flex items-center justify-between mb-8 bg-gradient-to-r from-white to-purple-50 dark:from-gray-800 dark:to-purple-900/20 rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-gray-700">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {isLoading ? "Loading..." : `${data?.courses?.length || 0} Courses Found`}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                    Discover your next learning adventure
                  </p>
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="space-y-6">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, idx) => (
                  <CourseSkeleton key={idx} />
                ))
              ) : isEmpty ? (
                <CourseNotFound />
              ) : (
                data?.courses?.map((course, index) => (
                  <motion.div
                    key={course._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <SearchResult course={course}/>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;

const CourseNotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-12 text-center"
    >
      <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-6">
        <AlertCircle className="text-white h-10 w-10" />
      </div>
      <h1 className="font-bold text-3xl text-gray-900 dark:text-white mb-4">
        No Courses Found
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-md">
        We couldn't find any courses matching your search criteria. Try adjusting your filters or search terms.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold">
            Browse All Courses
          </Button>
        </Link>
        <Button 
          variant="outline" 
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-xl font-semibold"
        >
          Clear Filters
        </Button>
      </div>
    </motion.div>
  );
};

const CourseSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-80 h-48 md:h-56">
          <Skeleton className="h-full w-full" />
        </div>
        
        <div className="flex-1 p-6">
          <div className="space-y-4">
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            
            <div className="flex items-center gap-4">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-4 w-32" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-6 w-16" />
            </div>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-4 w-4" />
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-6 md:w-32 flex flex-col justify-between">
          <Skeleton className="h-8 w-20 mb-4" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    </div>
  );
};
