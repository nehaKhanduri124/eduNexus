import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetPurchasedCoursesQuery } from "@/features/api/purchaseApi";
import { useGetCreatorCourseQuery } from "@/features/api/courseApi";
import React from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorBoundary from "@/components/ErrorBoundary";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  BookOpen, 
  DollarSign, 
  Eye, 
  Star,
  Calendar,
  Target
} from "lucide-react";

const Dashboard = () => {
  const { data: purchaseData, isSuccess: purchaseSuccess, isError: purchaseError, isLoading: purchaseLoading } = useGetPurchasedCoursesQuery();
  const { data: courseData, isLoading: courseLoading } = useGetCreatorCourseQuery();

  if (purchaseLoading || courseLoading) return (
    <LoadingSpinner size="large" text="Loading dashboard data..." />
  );
  
  if (purchaseError) return (
    <div className="flex items-center justify-center h-64">
      <h1 className="text-red-500 text-xl">Failed to load dashboard data</h1>
    </div>
  );

  // ✅ Safer fallback
  const purchasedCourse = purchaseData?.purchasedCourse || [];
  const courses = courseData?.courses || [];

  // Calculate statistics
  const totalRevenue = purchasedCourse.reduce(
    (acc, element) => acc + (element.amount || 0),
    0
  );

  const totalSales = purchasedCourse.length;
  const totalCourses = courses.length;
  const publishedCourses = courses.filter(course => course.isPublished).length;
  const draftCourses = totalCourses - publishedCourses;

  // Mock data for demonstration (in real app, these would come from APIs)
  const monthlyRevenue = [
    { month: 'Jan', revenue: 12000, sales: 45 },
    { month: 'Feb', revenue: 15000, sales: 52 },
    { month: 'Mar', revenue: 18000, sales: 61 },
    { month: 'Apr', revenue: 22000, sales: 78 },
    { month: 'May', revenue: 25000, sales: 85 },
    { month: 'Jun', revenue: 28000, sales: 92 },
  ];

  const coursePerformance = courses.map(course => ({
    name: course.courseTitle,
    sales: Math.floor(Math.random() * 50) + 10, // Mock data
    revenue: Math.floor(Math.random() * 5000) + 1000, // Mock data
    rating: (Math.random() * 2 + 3).toFixed(1), // Mock rating between 3-5
  }));

  const categoryData = [
    { name: 'Programming', value: 35, color: '#8884d8' },
    { name: 'Design', value: 25, color: '#82ca9d' },
    { name: 'Business', value: 20, color: '#ffc658' },
    { name: 'Marketing', value: 15, color: '#ff7300' },
    { name: 'Other', value: 5, color: '#8dd1e1' },
  ];

  const recentSales = purchasedCourse.slice(0, 5).map(purchase => ({
    course: purchase.courseId?.courseTitle || 'Unknown Course',
    amount: purchase.amount || 0,
    date: new Date(purchase.createdAt || Date.now()).toLocaleDateString(),
  }));

  return (
    <ErrorBoundary>
      <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your courses.</p>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">₹{totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              +{Math.floor(Math.random() * 20 + 10)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Sales</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalSales}</div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              +{Math.floor(Math.random() * 15 + 5)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{totalCourses}</div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {publishedCourses} published, {draftCourses} drafts
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Students</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{Math.floor(totalSales * 1.2)}</div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              +{Math.floor(Math.random() * 25 + 10)}% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Revenue Trend */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              Revenue Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  formatter={(value, name) => [name === 'revenue' ? `₹${value.toLocaleString()}` : value, name === 'revenue' ? 'Revenue' : 'Sales']}
                  labelStyle={{ color: '#6b7280' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#4a90e2" 
                  fill="#4a90e2" 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Course Categories */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              Course Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Course Performance and Recent Sales */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Course Performance */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              Course Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={coursePerformance.slice(0, 5)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                  dataKey="name" 
                  stroke="#6b7280" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#6b7280" />
                <Tooltip formatter={(value, name) => [name === 'revenue' ? `₹${value}` : value, name === 'revenue' ? 'Revenue' : 'Sales']} />
                <Bar dataKey="sales" fill="#8884d8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="revenue" fill="#82ca9d" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              Recent Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSales.length > 0 ? (
                recentSales.map((sale, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{sale.course}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{sale.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">₹{sale.amount}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No recent sales</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Eye className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {Math.floor(totalSales * 15 + Math.random() * 1000).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-600" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Rating</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {(Math.random() * 1 + 4).toFixed(1)} ⭐
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {Math.floor(Math.random() * 20 + 75)}%
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
              ₹{Math.floor(totalRevenue * 0.3).toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>
      </div>
    </ErrorBoundary>
  );
};

export default Dashboard;
