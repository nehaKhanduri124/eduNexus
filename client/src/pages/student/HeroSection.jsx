import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Play, Users, Award, BookOpen, Star, TrendingUp } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/course/search?query=${searchQuery}`);
    }
    setSearchQuery("");
  };

  const stats = [
    { icon: Users, value: "50K+", label: "Active Learners" },
    { icon: BookOpen, value: "1000+", label: "Courses" },
    { icon: Award, value: "25K+", label: "Certificates Issued" },
    { icon: Star, value: "4.8", label: "Average Rating" }
  ];

  const features = [
    { icon: Play, title: "Interactive Learning", desc: "Hands-on projects and real-world applications" },
    { icon: Award, title: "Industry Certificates", desc: "Earn recognized certificates upon completion" },
    { icon: TrendingUp, title: "Career Growth", desc: "Advance your career with in-demand skills" }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Main Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-white/5 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Award className="w-4 h-4 text-yellow-400 mr-2" />
                <span className="text-white text-sm font-medium">Trusted by 50,000+ learners worldwide</span>
              </div>
              
              <h1 className="text-white text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Master New Skills with
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"> Expert-Led</span> Courses
              </h1>
              
              <p className="text-blue-100 text-lg lg:text-xl mb-8 leading-relaxed">
                Join thousands of learners advancing their careers with comprehensive courses, expert instructors, and verified certificates.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={searchHandler}
                className="relative flex items-center bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden max-w-2xl mx-auto lg:mx-0 mb-8"
              >
                <Search className="absolute left-6 text-gray-400 dark:text-gray-500" size={24} />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What do you want to learn today?"
                  className="pl-16 pr-4 py-6 w-full text-lg text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus-visible:ring-2 focus-visible:ring-blue-400 dark:focus-visible:ring-blue-600 focus-visible:outline-none border-none bg-transparent"
                />
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-200"
                >
                  Search
                </Button>
              </form>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => navigate(`/course/search?query`)}
                  className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-xl shadow-lg font-semibold text-lg transition-all duration-200"
                >
                  Explore Courses
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-200"
                >
                  Watch Demo
                </Button>
              </div>
            </motion.div>

            {/* Right Content - Hero Image/Animation */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                      className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center"
                    >
                      <feature.icon className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                      <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                      <p className="text-blue-100 text-sm">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
