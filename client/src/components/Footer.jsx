import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, School, Award, BookOpen, Users, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <School className="w-8 h-8 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">EduNexus</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering learners worldwide with industry-recognized courses and verified certificates. Transform your career with expert-led education.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://linkedin.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:support@edunexus.com" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/course/search?query=" className="block hover:text-blue-400 transition-colors duration-200">
                Browse Courses
              </Link>
              <Link to="/certificates" className="block hover:text-blue-400 transition-colors duration-200">
                Certificates
              </Link>
              <Link to="/my-learning" className="block hover:text-blue-400 transition-colors duration-200">
                My Learning
              </Link>
              <Link to="/profile" className="block hover:text-blue-400 transition-colors duration-200">
                Profile
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Categories</h3>
            <div className="space-y-2">
              <Link to="/course/search?query=web%20development" className="block hover:text-blue-400 transition-colors duration-200">
                Web Development
              </Link>
              <Link to="/course/search?query=data%20science" className="block hover:text-blue-400 transition-colors duration-200">
                Data Science
              </Link>
              <Link to="/course/search?query=digital%20marketing" className="block hover:text-blue-400 transition-colors duration-200">
                Digital Marketing
              </Link>
              <Link to="/course/search?query=design" className="block hover:text-blue-400 transition-colors duration-200">
                Design
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400">support@edunexus.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400">San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="flex items-center justify-center mb-2">
                <Users className="w-6 h-6 text-blue-400 mr-2" />
                <span className="text-2xl font-bold text-white">50K+</span>
              </div>
              <p className="text-gray-400 text-sm">Active Learners</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <BookOpen className="w-6 h-6 text-green-400 mr-2" />
                <span className="text-2xl font-bold text-white">1000+</span>
              </div>
              <p className="text-gray-400 text-sm">Courses</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Award className="w-6 h-6 text-yellow-400 mr-2" />
                <span className="text-2xl font-bold text-white">25K+</span>
              </div>
              <p className="text-gray-400 text-sm">Certificates</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <School className="w-6 h-6 text-purple-400 mr-2" />
                <span className="text-2xl font-bold text-white">95%</span>
              </div>
              <p className="text-gray-400 text-sm">Success Rate</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2025 EduNexus. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm mt-4 md:mt-0">
            <Link to="/privacy-policy" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
