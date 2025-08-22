import React from 'react';
import { motion } from 'framer-motion';
import { Award, Download, Share2, Verified, Star, Trophy, Medal, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CertificatesSection = () => {
  const certificateFeatures = [
    {
      icon: Verified,
      title: "Industry Recognized",
      description: "Certificates verified by leading industry professionals and organizations"
    },
    {
      icon: Download,
      title: "Downloadable PDFs",
      description: "High-quality certificates you can download and share with employers"
    },
    {
      icon: Share2,
      title: "LinkedIn Integration",
      description: "Easily add certificates to your LinkedIn profile with one click"
    },
    {
      icon: Trophy,
      title: "Achievement Badges",
      description: "Earn digital badges for completing courses and skill assessments"
    }
  ];

  const sampleCertificates = [
    {
      title: "Full Stack Web Development",
      issuer: "EduNexus",
      date: "December 2024",
      grade: "A+",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      hours: "120 hours"
    },
    {
      title: "Data Science & Analytics",
      issuer: "EduNexus",
      date: "November 2024",
      grade: "A",
      skills: ["Python", "Machine Learning", "SQL", "Tableau"],
      hours: "100 hours"
    },
    {
      title: "Digital Marketing Mastery",
      issuer: "EduNexus",
      date: "October 2024",
      grade: "A+",
      skills: ["SEO", "Social Media", "Analytics", "PPC"],
      hours: "80 hours"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full px-6 py-3 mb-6">
            <Award className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
            <span className="text-blue-800 dark:text-blue-300 font-semibold">Industry Certificates</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Earn <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Verified Certificates</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Showcase your achievements with industry-recognized certificates that validate your skills and boost your career prospects
          </p>
        </motion.div>

        {/* Certificate Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certificateFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mb-4">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Sample Certificates */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Sample Certificates
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleCertificates.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-gray-200 dark:border-gray-700 hover:border-yellow-400 dark:hover:border-yellow-500">
                  <CardContent className="p-6">
                    {/* Certificate Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <Medal className="w-6 h-6 text-yellow-500 mr-2" />
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                          {cert.grade}
                        </Badge>
                      </div>
                      <div className="flex items-center text-green-600 dark:text-green-400">
                        <CheckCircle className="w-5 h-5 mr-1" />
                        <span className="text-sm font-medium">Verified</span>
                      </div>
                    </div>

                    {/* Certificate Title */}
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {cert.title}
                    </h4>
                    
                    {/* Certificate Details */}
                    <div className="space-y-2 mb-4">
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        <span className="font-medium">Issued by:</span> {cert.issuer}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        <span className="font-medium">Completed:</span> {cert.date}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        <span className="font-medium">Duration:</span> {cert.hours}
                      </p>
                    </div>

                    {/* Skills */}
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Skills Learned:</p>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex} 
                            variant="outline" 
                            className="text-xs border-blue-200 text-blue-700 dark:border-blue-700 dark:text-blue-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-8 lg:p-12"
        >
          <Award className="w-16 h-16 text-blue-500 mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Earn Your First Certificate?
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Start learning today and join thousands of professionals who have advanced their careers with our verified certificates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-3 text-lg font-semibold">
              Browse Courses
            </Button>
            <Button variant="outline" className="px-8 py-3 text-lg font-semibold">
              View Sample Certificate
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificatesSection;
