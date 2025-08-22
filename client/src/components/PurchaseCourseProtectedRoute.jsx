import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import { useParams, Navigate, useSearchParams } from "react-router-dom";
import { useEffect } from 'react';

const PurchaseCourseProtectedRoute = ({ children }) => {
  const { courseId } = useParams();
  const [searchParams] = useSearchParams();
  const { 
    data, 
    isLoading, 
    isError, 
    refetch 
  } = useGetCourseDetailWithStatusQuery(courseId, {
    // Skip initial fetch if we're coming back from payment
    skip: searchParams.get('payment') === 'success'
  });

  // Handle payment success case
  useEffect(() => {
    if (searchParams.get('payment') === 'success') {
      // Force refetch to get latest purchase status
      refetch();
    }
  }, [searchParams, refetch]);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <Navigate to={`/course-detail/${courseId}`} />;

  // If payment was just completed, show a loading state
  if (searchParams.get('payment') === 'success' && !data) {
    return <p>Completing your purchase...</p>;
  }

  return data?.purchased ? children : <Navigate to={`/course-detail/${courseId}`} />;
};

export default PurchaseCourseProtectedRoute;