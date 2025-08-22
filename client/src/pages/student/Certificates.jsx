// src/pages/student/Certificates.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user")); // adjust if you use redux/ctx

  useEffect(() => {
    console.log('User from localStorage:', user);
    if (!user?._id) {
      console.log('No user ID found, skipping certificate fetch');
      setLoading(false);
      return;
    }

    const fetchCertificates = async () => {
      console.log('Fetching certificates for user:', user._id);
      try {
        const { data } = await axios.get(
          `http://localhost:8080/api/v1/certificates/user/${user._id}`,
          { 
            withCredentials: true,
            headers: {
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache',
              'Expires': '0'
            }
          }
        );
        console.log('Certificates data received:', data);
        setCertificates(data.certificates || data || []);
      } catch (error) {
        console.error("Error fetching certificates:", {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [user]);

  if (loading) return <p className="text-center mt-10">Loading certificates...</p>;

  if (certificates.length === 0)
    return <p className="text-center mt-10">No certificates earned yet 🎓</p>;

  return (
    <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {certificates.map((cert) => (
        <div
          key={cert._id}
          className="bg-white shadow-lg rounded-xl p-5 flex flex-col justify-between"
        >
          <h3 className="text-lg font-bold">{cert.courseId?.title || "Course"}</h3>
          <p className="text-sm text-gray-500">Issued: {new Date(cert.issueDate).toLocaleDateString()}</p>
          <Link
            to={`/certificates/${cert._id}`}
            className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg text-center hover:bg-indigo-700"
          >
            View Certificate
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Certificates;
