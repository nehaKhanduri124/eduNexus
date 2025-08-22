import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  useCompleteCourseMutation,
  useGetCourseProgressQuery,
  useInCompleteCourseMutation,
  useUpdateLectureProgressMutation,
} from "@/features/api/courseProgressApi";
import { CheckCircle, CheckCircle2, CirclePlay } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, Loader2, RefreshCw } from "lucide-react";

const CourseProgress = () => {
  const params = useParams();
  const courseId = params.courseId;
  const { data, isLoading, isError, refetch } =
    useGetCourseProgressQuery(courseId);

  const [updateLectureProgress] = useUpdateLectureProgressMutation();
  const [
    completeCourse,
    { data: markCompleteData, isSuccess: completedSuccess },
  ] = useCompleteCourseMutation();
  const [
    inCompleteCourse,
    { data: markInCompleteData, isSuccess: inCompletedSuccess },
  ] = useInCompleteCourseMutation();

  useEffect(() => {
    console.log(markCompleteData);

    if (completedSuccess) {
      refetch();
      toast.success(markCompleteData.message);
    }
    if (inCompletedSuccess) {
      refetch();
      toast.success(markInCompleteData.message);
    }
  }, [completedSuccess, inCompletedSuccess]);

  const [currentLecture, setCurrentLecture] = useState(null);
  const [initialLecture, setInitialLecture] = useState(null);

  useEffect(() => {
    if (data?.data?.courseDetails?.lectures?.length > 0) {
      const firstLecture = currentLecture || data.data.courseDetails.lectures[0];
      setInitialLecture(firstLecture);
      
      // Debug logs
      console.log("Initial Lecture Data:", firstLecture);
      if (firstLecture) {
        console.log("Video URL:", firstLecture.videoUrl);
        console.log("Public ID:", firstLecture.publicId);
        console.log("Available fields:", Object.keys(firstLecture));
      }
    }
  }, [currentLecture, data]);

  const [currentVideo, setCurrentVideo] = useState({
    url: '',
    isLoading: true,
    error: null
  });

  // Update video state when lecture changes
  useEffect(() => {
    if (initialLecture?.videoUrl) {
      console.log('Setting video URL:', initialLecture.videoUrl);
      setCurrentVideo({
        url: initialLecture.videoUrl,
        isLoading: false,
        error: null
      });
    } else if (initialLecture) {
      console.log('No video URL found for lecture:', initialLecture);
      setCurrentVideo({
        url: '',
        isLoading: false,
        error: 'No video available for this lecture'
      });
    }
  }, [initialLecture]);

  const handleVideoError = (e) => {
    console.error('Video Error:', e);
    console.error('Video Element:', e.target);
    console.error('Video Source:', e.target.src);
    
    setCurrentVideo(prev => ({
      ...prev,
      isLoading: false,
      error: 'Failed to load video. The video may be corrupted or the URL is invalid.'
    }));
  };

  // Handle loading and error states first
  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><p>Loading course content...</p></div>;
  if (isError) return <div className="min-h-screen flex items-center justify-center"><p className="text-red-500">Failed to load course details. Please try again later.</p></div>;
  if (!data?.data) return <div className="min-h-screen flex items-center justify-center"><p>No course data available</p></div>;
  
  const { courseDetails, progress, completed } = data.data;
  const { courseTitle, lectures = [] } = courseDetails;

  // If no lectures are available, show a message
  if (!lectures?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No lectures available for this course yet.</p>
      </div>
    );
  }

  // Safe way to get the current lecture
  const getCurrentLecture = () => {
    return currentLecture || lectures[0];
  };

  const currentLectureData = getCurrentLecture();

  const isLectureCompleted = (lectureId) => {
    return progress?.some((prog) => prog.lectureId === lectureId && prog.viewed) || false;
  };

  const handleLectureProgress = async (lectureId) => {
    await updateLectureProgress({ courseId, lectureId });
    refetch();
  };
  // Handle select a specific lecture to watch
  const handleSelectLecture = (lecture) => {
    setCurrentLecture(lecture);
    handleLectureProgress(lecture._id);
  };

  const handleCompleteCourse = async () => {
    await completeCourse(courseId);
  };
  const handleInCompleteCourse = async () => {
    await inCompleteCourse(courseId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20">
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        {/* Course header with title and completion status */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{courseTitle}</h1>
          <Button
            variant={completed ? "outline" : "default"}
            size="sm"
            className={`${completed ? 'bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/40' : ''} w-full sm:w-auto`}
            onClick={async () => {
              if (completed) {
                await inCompleteCourse(courseId);
              } else {
                await completeCourse(courseId);
              }
            }}
          >
            {completed ? (
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2" />
                <span>Completed</span>
              </div>
            ) : (
              <span>Mark as completed</span>
            )}
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Video section - Takes remaining space */}
          <div className="flex-1">
            <div className="bg-black rounded-xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl">
              {currentVideo.isLoading ? (
                <div className="w-full aspect-video flex items-center justify-center bg-gray-900">
                  <div className="text-center p-6">
                    <Loader2 className="h-12 w-12 animate-spin text-blue-400 mx-auto mb-4" />
                    <p className="text-gray-300 font-medium">Loading video content...</p>
                  </div>
                </div>
              ) : currentVideo.error ? (
                <div className="w-full aspect-video flex flex-col items-center justify-center bg-gray-900 p-6 text-center">
                  <AlertTriangle className="h-12 w-12 text-yellow-500 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Video Unavailable</h3>
                  <p className="text-gray-300 mb-6 max-w-md">{currentVideo.error}</p>
                  <Button 
                    variant="outline" 
                    className="text-white border-white/30 hover:bg-white/10 hover:border-white/50 transition-colors"
                    onClick={() => window.location.reload()}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" /> Refresh Page
                  </Button>
                </div>
              ) : (
                <div className="relative w-full aspect-video">
                  <video
                    key={currentVideo.url}
                    src={currentVideo.url}
                    controls
                    controlsList="nodownload"
                    className="w-full h-full object-cover"
                    onPlay={() => initialLecture?._id && handleLectureProgress(initialLecture._id)}
                    onError={handleVideoError}
                    onLoadedData={() => {
                      console.log('Video loaded successfully');
                      setCurrentVideo(prev => ({ ...prev, isLoading: false }));
                    }}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}
            </div>
            
            {/* Video info section */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-2">
                    {currentLectureData?.lectureTitle || 'No lecture selected'}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Lecture {lectures.findIndex(lec => lec._id === currentLectureData?._id) + 1} • {Math.floor(Math.random() * 10) + 5} min
                  </p>
                </div>
                {currentLectureData?.isPreviewFree && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                    Free Preview
                  </Badge>
                )}
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                Continue watching to track your progress. Your progress will be saved automatically.
              </p>
            </div>
          </div>
          
          {/* Simplified Course content sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Course Content</h2>
              </div>
              
              <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                {courseDetails.lectures.map((lecture, index) => (
                  <div
                    key={lecture._id}
                    className={`p-3 cursor-pointer transition-colors ${
                      (currentLecture?._id === lecture._id || (!currentLecture && index === 0))
                        ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 border-l-4 border-transparent'
                    }`}
                    onClick={() => handleSelectLecture(lecture)}
                  >
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-6 mr-2">
                        {index + 1}.
                      </span>
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {lecture.lectureTitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CourseProgress;
