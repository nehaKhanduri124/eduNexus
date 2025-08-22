import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Course from "./Course";
import CertificateCard from "@/components/CertificateCard";
import { useLoadUserQuery } from "@/features/api/authApi";
import { motion } from "framer-motion";
import { getUserCertificates, issueCertificate } from "@/services/certificate.service";
import { toast } from "sonner";

const MyLearning = () => {
  const { data, isLoading } = useLoadUserQuery();
  const navigate = useNavigate();
  const myLearning = data?.user.enrolledCourses || [];
  const [certificates, setCertificates] = useState([]);
  const [loadingCerts, setLoadingCerts] = useState(true);
  const [activeTab, setActiveTab] = useState("courses");
  const [isIssuing, setIsIssuing] = useState({});

  // Fetch user's certificates
  useEffect(() => {
    const fetchCertificates = async () => {
      if (!data?.user?._id) return;
      try {
        setLoadingCerts(true);
        const response = await getUserCertificates(data.user._id);
        setCertificates(response); // ✅ response already contains data
      } catch (error) {
        console.error("Error fetching certificates:", error);
        toast.error("Failed to load certificates");
      } finally {
        setLoadingCerts(false);
      }
    };

    fetchCertificates();
  }, [data?.user?._id]);

  const handleIssueCertificate = async (courseId) => {
    try {
      setIsIssuing(prev => ({ ...prev, [courseId]: true }));
      const response = await issueCertificate({ courseId });
      toast.success("Certificate generated successfully!");
      const updatedCerts = await getUserCertificates(data.user._id);
      setCertificates(updatedCerts);
      setActiveTab("certificates");
      return response;
    } catch (error) {
      console.error("Error issuing certificate:", error);
      const errorMessage = error.response?.data?.message || "Failed to generate certificate";
      toast.error(errorMessage);
      throw error;
    } finally {
      setIsIssuing(prev => ({ ...prev, [courseId]: false }));
    }
  };

  const completedCourses = myLearning.filter(course => 
    course.completedLectures?.length >= (course.lectures?.length || 0) * 0.8
  );

  const hasCertificates = certificates.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900/30 dark:to-purple-900/30">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">My Learning</h1>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Continue learning and track your progress across all enrolled courses
          </p>

          {/* Tabs */}
          <div className="flex justify-center mt-8 space-x-2">
            <button
              onClick={() => setActiveTab("courses")}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeTab === "courses"
                  ? "bg-white text-blue-600 shadow-md"
                  : "text-white hover:bg-white/10"
              }`}
            >
              My Courses
            </button>
            <button
              onClick={() => setActiveTab("certificates")}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeTab === "certificates"
                  ? "bg-white text-blue-600 shadow-md"
                  : "text-white hover:bg-white/10"
              }`}
            >
              My Certificates
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "courses" ? (
          <>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">My Enrolled Courses</h2>
            {isLoading ? (
              <MyLearningSkeleton />
            ) : myLearning.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No courses yet</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  You haven't enrolled in any courses yet.
                </p>
                <a
                  href="/courses"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-lg shadow-md transition-all duration-300"
                >
                  Browse Courses
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {myLearning.map((course, index) => {
                  const hasCertificate = certificates.some(
                    (cert) => cert.course._id === course._id
                  );
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="h-full"
                    >
                      <Course
                        course={{ ...course, isEnrolled: true }}
                        showCertificateButton={!hasCertificate && course.progress === 100}
                        onIssueCertificate={handleIssueCertificate}
                      />
                    </motion.div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">My Certificates</h2>
            {loadingCerts ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden animate-pulse h-64"
                  ></div>
                ))}
              </div>
            ) : certificates.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No certificates yet</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Complete a course to earn your first certificate!
                </p>
                <button
                  onClick={() => setActiveTab("courses")}
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-lg shadow-md transition-all duration-300"
                >
                  View My Courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificates.map((certificate, index) => (
                  <motion.div
                    key={certificate._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <CertificateCard certificate={certificate} />
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MyLearning;

// Skeleton component for loading state
const MyLearningSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {[...Array(6)].map((_, index) => (
      <div
        key={index}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-pulse"
      >
        <div className="h-40 bg-gray-200 dark:bg-gray-700"></div>
        <div className="p-6">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="flex justify-between items-center">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-full w-24"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);
