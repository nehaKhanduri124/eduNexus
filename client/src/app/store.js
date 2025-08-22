import {configureStore} from "@reduxjs/toolkit" 
import rootRedcuer from "./rootRedcuer";
import { authApi } from "@/features/api/authApi";
import { courseApi } from "@/features/api/courseApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";
import { studentsApi } from "@/features/api/studentsApi";

export const appStore = configureStore({
    reducer: rootRedcuer,
    middleware:(defaultMiddleware) => defaultMiddleware().concat(authApi.middleware, courseApi.middleware, purchaseApi.middleware, courseProgressApi.middleware, studentsApi.middleware)
});

// Initialize the app with proper error handling
const initializeApp = async () => {
  try {
    console.log('Initializing app...');
    const result = await appStore.dispatch(
      authApi.endpoints.loadUser.initiate(undefined, { 
        // Don't show error toast for 401 - it's expected when user is not logged in
        track: false // Disable default error tracking
      })
    ).unwrap()
    .then((data) => {
      console.log('User loaded successfully:', data);
      return { data };
    })
    .catch((error) => {
      if (error.status === 401) {
        console.log('No active session - user not logged in');
        appStore.dispatch(userLoggedOut());
      } else {
        console.error('Failed to load user:', error);
      }
      return { error };
    });

  } catch (error) {
    console.error('Unexpected error during app initialization:', error);
  } finally {
    console.log('App initialization complete');
  }
};

// Initialize the app
initializeApp();

// Optional: Add error boundary for the app
// This will catch any unhandled errors in the app
if (process.env.NODE_ENV === 'development') {
  window.addEventListener('error', (error) => {
    console.error('Unhandled error:', error);
  });
}