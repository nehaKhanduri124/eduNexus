import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_PURCHASE_API = "http://localhost:8080/api/v1/purchase";

export const purchaseApi = createApi({
  reducerPath: "purchaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: COURSE_PURCHASE_API,
    credentials: "include", // for sending cookies (auth)
  }),
  endpoints: (builder) => ({
    // 1. Create a Stripe checkout session
    createCheckoutSession: builder.mutation({
      query: ( courseId ) => ({   //maybe i removed {}
  url: "/checkout/create-checkout-session",
  method: "POST",
  body: { courseId },
}),

    }),

    // 2. Get course detail with purchase status
    getCourseDetailWithStatus: builder.query({
      query: (courseId) => ({
        url: `/course/${courseId}/detail-with-status`, 
        method: "GET",
      }),
    }),

    // 3. Get all purchased courses
    getPurchasedCourses: builder.query({
      query: () => ({
        url: "/",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateCheckoutSessionMutation,
  useGetCourseDetailWithStatusQuery,
  useGetPurchasedCoursesQuery,
} = purchaseApi;

