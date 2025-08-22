import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useLoadUserQuery } from "@/features/api/authApi"; // your RTK Query hook

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useSelector((store) => store.auth);
  console.log('ProtectedRoute - isAuthenticated:', isAuthenticated);
  console.log('ProtectedRoute - user:', user);

  // Only fetch if authenticated and no user data in Redux yet
  const { data, error, isLoading } = useLoadUserQuery(undefined, { 
    skip: !isAuthenticated || !!user,
    refetchOnMountOrArgChange: true
  });

  console.log('useLoadUserQuery - data:', data, 'error:', error, 'isLoading:', isLoading);

  if (isLoading) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  if (!isAuthenticated) {
    console.log('ProtectedRoute - Not authenticated, redirecting to login');
    return <Navigate to="/login" />;
  }

  console.log('ProtectedRoute - User authenticated, rendering children');
  return children;
};

export const AuthenticatedUser = ({ children }) => {
  const { isAuthenticated } = useSelector((store) => store.auth);

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return children;
};

export const AdminRoute = ({ children }) => {
  const { user, isAuthenticated } = useSelector((store) => store.auth);
  
  console.log('AdminRoute - User:', user);
  console.log('AdminRoute - isAuthenticated:', isAuthenticated);
  console.log('AdminRoute - User Role:', user?.role);

  if (!isAuthenticated) {
    console.log('AdminRoute - Not authenticated, redirecting to login');
    return <Navigate to="/login" />;
  }

  if (user?.role !== "instructor" && user?.role !== "admin") {
    console.log('AdminRoute - Unauthorized role, redirecting to home');
    return <Navigate to="/" />;
  }

  console.log('AdminRoute - Access granted');
  return children;
}