import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  BookOpen, 
  DollarSign, 
  Eye,
  Star,
  Calendar,
  Download,
  Filter
} from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorBoundary from "@/components/ErrorBoundary";

const Analytics = () => {
  // Mock data for analytics
  const monthlyData = [
    { month: 'Jan', revenue: 12000, sales: 45, students: 120, views: 2500 },
    { month: 'Feb', revenue: 15000, sales: 52, students: 145, views: 3200 },
    { month: 'Mar', revenue: 18000, sales: 61, students: 168, views: 4100 },
    { month: 'Apr', revenue: 22000, sales: 78, students: 195, views: 5200 },
    { month: 'May', revenue: 25000, sales: 85, students: 220, views: 6100 },
    { month: 'Jun', revenue: 28000, sales: 92, students: 245, views: 7200 },
  ];

  const coursePerformance = [
    { name: 'React Mastery', sales: 45, revenue: 22500, rating: 4.8, completion: 85 },
    { name: 'Node.js Basics', sales: 38, revenue: 19000, rating: 4.6, completion: 78 },
    { name: 'Python for Data', sales: 52, revenue: 26000, rating: 4.9, completion: 92 },
    { name: 'UI/UX Design', sales: 29, revenue: 14500, rating: 4.7, completion: 81 },
    { name: 'Mobile Development', sales: 41, revenue: 20500, rating: 4.5, completion: 76 },
  ];

  const categoryData = [
    { name: 'Programming', value: 35, color: '#8884d8' },
    { name: 'Design', value: 25, color: '#82ca9d' },
    { name: 'Business', value: 20, color: '#ffc658' },
    { name: 'Marketing', value: 15, color: '#ff7300' },
    { name: 'Other', value: 5, color: '#8dd1e1' },
  ];

  const studentEngagement = [
    { subject: 'Course Completion', A: 85, B: 70, C: 60, fullMark: 100 },
    { subject: 'Assignment Submission', A: 90, B: 75, C: 65, fullMark: 100 },
    { subject: 'Discussion Participation', A: 70, B: 60, C: 50, fullMark: 100 },
    { subject: 'Quiz Performance', A: 88, B: 72, C: 58, fullMark: 100 },
    { subject: 'Overall Satisfaction', A: 92, B: 78, C: 68, fullMark: 100 },
  ];

  const kpiCards = [
    {
      title: "Total Revenue",
      value: "₹1,45,000",
      change: "+12.5%",
      trend: "up",
      icon: <DollarSign className="h-4 w-4" />,
      color: "text-green-600"
    },
    {
      title: "Total Students",
      value: "1,234",
      change: "+8.2%",
      trend: "up",
      icon: <Users className="h-4 w-4" />,
      color: "text-blue-600"
    },
    {
      title: "Course Views",
      value: "45,678",
      change: "+15.3%",
      trend: "up",
      icon: <Eye className="h-4 w-4" />,
      color: "text-purple-600"
    },
    {
      title: "Avg. Rating",
      value: "4.7",
      change: "+2.1%",
      trend: "up",
      icon: <Star className="h-4 w-4" />,
      color: "text-yellow-600"
    }
  ];

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Detailed insights and performance metrics.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {kpiCards.map((kpi, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {kpi.title}
                </CardTitle>
                <div className={`${kpi.color}`}>
                  {kpi.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{kpi.value}</div>
                <div className="flex items-center space-x-2 mt-1">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <span className={`text-sm ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {kpi.change}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          {/* Revenue Trend */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                  Revenue Trend
                </CardTitle>
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'revenue' ? `₹${value.toLocaleString()}` : value, 
                      name === 'revenue' ? 'Revenue' : name.charAt(0).toUpperCase() + name.slice(1)
                    ]}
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
                Course Categories Distribution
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

        {/* Course Performance */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                Course Performance
              </CardTitle>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={coursePerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                  dataKey="name" 
                  stroke="#6b7280" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#6b7280" />
                <Tooltip formatter={(value, name) => [
                  name === 'revenue' ? `₹${value.toLocaleString()}` : value, 
                  name === 'revenue' ? 'Revenue' : name.charAt(0).toUpperCase() + name.slice(1)
                ]} />
                <Bar dataKey="sales" fill="#8884d8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="revenue" fill="#82ca9d" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Student Engagement Radar Chart */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              Student Engagement Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={studentEngagement}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="High Performers"
                  dataKey="A"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
                <Radar
                  name="Average"
                  dataKey="B"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.6}
                />
                <Radar
                  name="Low Performers"
                  dataKey="C"
                  stroke="#ffc658"
                  fill="#ffc658"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Detailed Metrics Table */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              Detailed Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Metric</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Current</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Previous</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Change</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 px-4 text-gray-700 dark:text-gray-300">Monthly Revenue</td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">₹28,000</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">₹25,000</td>
                    <td className="py-3 px-4 text-green-600">+12%</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        Growing
                      </Badge>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 px-4 text-gray-700 dark:text-gray-300">New Students</td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">92</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">85</td>
                    <td className="py-3 px-4 text-green-600">+8.2%</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        Growing
                      </Badge>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 px-4 text-gray-700 dark:text-gray-300">Course Completion</td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">85%</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">82%</td>
                    <td className="py-3 px-4 text-green-600">+3.7%</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        Growing
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-700 dark:text-gray-300">Student Satisfaction</td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">4.7/5</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">4.6/5</td>
                    <td className="py-3 px-4 text-green-600">+2.2%</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        Growing
                      </Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </ErrorBoundary>
  );
};

export default Analytics; 