import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const STUDENTS_API = "http://localhost:8080/api/v1/user";

export const studentsApi = createApi({
  reducerPath: "studentsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: STUDENTS_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    getAllStudents: builder.query({
      query: () => ({
        url: "/students",
        method: "GET",
      }),
      providesTags: ["Students"],
    }),
  }),
});

export const {
  useGetAllStudentsQuery,
} = studentsApi; 