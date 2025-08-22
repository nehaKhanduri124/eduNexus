import { 
  ChartNoAxesColumn, 
  SquareLibrary, 
  Users, 
  Settings, 
  BarChart3,
  BookOpen,
  GraduationCap,
  Home
} from "lucide-react";
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  const menuItems = [
    {
      path: "dashboard",
      icon: <ChartNoAxesColumn size={20} />,
      label: "Dashboard",
      description: "Analytics & Overview"
    },
    {
      path: "course",
      icon: <BookOpen size={20} />,
      label: "Courses",
      description: "Manage your courses"
    },
    {
      path: "students",
      icon: <Users size={20} />,
      label: "Students",
      description: "View enrolled students"
    },
    {
      path: "analytics",
      icon: <BarChart3 size={20} />,
      label: "Analytics",
      description: "Detailed reports"
    },
    {
      path: "settings",
      icon: <Settings size={20} />,
      label: "Settings",
      description: "Account & preferences"
    }
  ];

  return (
    <div className="flex">
      <div className="hidden lg:block w-[280px] space-y-6 border-r border-gray-200 dark:border-gray-700 p-6 sticky top-0 h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <div className="flex items-center space-x-3 pb-6 border-b border-gray-200 dark:border-gray-700">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-900 dark:text-white">Admin Panel</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Course Management</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive(item.path)
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-r-2 border-blue-600"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <div className={`${isActive(item.path) ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <p className={`font-medium ${isActive(item.path) ? "text-blue-700 dark:text-blue-300" : "text-gray-900 dark:text-white"}`}>
                  {item.label}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Link
              to="course/create"
              className="flex items-center space-x-2 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
            >
              <SquareLibrary size={16} />
              <span>Create Course</span>
            </Link>
            <Link
              to="/"
              className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Home size={16} />
              <span>Back to Site</span>
            </Link>
          </div>
        </div>

        {/* Stats Preview */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Active Courses</span>
              <span className="font-medium text-gray-900 dark:text-white">12</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Total Students</span>
              <span className="font-medium text-gray-900 dark:text-white">1,234</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">This Month</span>
              <span className="font-medium text-green-600">₹45,678</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4 z-50">
        <div className="flex items-center justify-around">
          {menuItems.slice(0, 4).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                isActive(item.path)
                  ? "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 lg:p-8 pb-20 lg:pb-8">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar;
