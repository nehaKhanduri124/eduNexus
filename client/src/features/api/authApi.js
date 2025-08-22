import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn, userLoggedOut } from "../authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:8080/api/v1/user",
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    // You can add auth headers here if needed
    return headers;
  },
});

// Custom base query with enhanced error handling
const baseQueryWithReauth = async (args, api, extraOptions) => {
  try {
    let result = await baseQuery(args, api, extraOptions);
    
    // If 401, clear any existing auth state
    if (result.error?.status === 401) {
      console.log('Authentication required - clearing auth state');
      api.dispatch(userLoggedOut());
      return { error: { status: 'UNAUTHENTICATED', message: 'Please log in' } };
    }
    
    return result;
  } catch (error) {
    console.error('API Error:', error);
    return {
      error: {
        status: 'API_ERROR',
        message: error.message || 'An error occurred',
        data: error.data
      }
    };
  }
};

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (inputData) => ({
        url: "/register",
        method: "POST",
        body: inputData,
      }),
    }),

    loginUser: builder.mutation({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
        credentials: 'include',
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(userLoggedIn({ user: data.user }));
        } catch (err) {
          console.error(err);
        }
      },
    }),

    logoutUser: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "GET",
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(userLoggedOut());
        } catch (err) {
          console.error(err);
        }
      },
    }),

    loadUser: builder.query({
      query: () => ({
        url: "/profile",
        method: "GET",
        credentials: 'include',
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(userLoggedIn({ user: data.user }));
        } catch {
          // ignore if not logged in
        }
      },
    }),

    getUserProfile: builder.query({
      query: () => ({
        url: "/profile",
        method: "GET",
      }),
    }),

    updateUser: builder.mutation({
      query: (data) => ({
        url: "/profile/update",
        method: "PUT",
        body: data,
        // Don't set Content-Type header - let the browser set it with the correct boundary
        headers: {},
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled, getState }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user) {
            // Get current user data from the store
            const currentUser = getState().auth.user || {};
            // Merge the updated user data with the current user data
            const updatedUser = { ...currentUser, ...data.user };
            // Update the Redux store with the merged user data
            dispatch(userLoggedIn({ user: updatedUser }));
          }
        } catch (err) {
          console.error('Update user error:', err);
          // Re-throw the error to be handled by the component
          throw err;
        }
      },
    }),
    
    uploadAvatar: builder.mutation({
      query: (formData) => ({
        url: "/update-profile/avatar",
        method: "PATCH",
        body: formData,
        headers: {},
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(userLoggedIn({ user: data.user }));
        } catch (err) {
          console.error(err);
        }
      },
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useLoadUserQuery,
  useGetUserProfileQuery,
  useUpdateUserMutation,
  useUploadAvatarMutation,
} = authApi;
