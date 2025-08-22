// src/components/certificate/CertificateViewer.jsx
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const CertificateViewer = () => {
  const { certificateId } = useParams();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);

  // Ref to capture certificate DOM
  const certificateRef = useRef();

  useEffect(() => {
    const fetchCertificate = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8080/api/v1/certificates/${certificateId}`,
          { withCredentials: true }
        );
        setCertificate(data);
      } catch (error) {
        console.error("Error fetching certificate:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificate();
  }, [certificateId]);

  const downloadPDF = async () => {
    const element = certificateRef.current;

    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`certificate-${certificateId}.pdf`);
  };

  if (loading) return <p className="text-center mt-10">Loading certificate...</p>;
  if (!certificate) return <p className="text-center mt-10">Certificate not found.</p>;

  return (
    <div className="p-10 flex flex-col items-center">
      {/* Certificate container */}
      <div
        ref={certificateRef}
        className="bg-white border-4 border-indigo-600 rounded-2xl shadow-2xl p-10 text-center w-[900px] h-[600px]"
      >
        <h1 className="text-4xl font-bold text-indigo-700 mb-6">
          Certificate of Completion
        </h1>
        <p className="text-lg mb-4">This is proudly presented to</p>
        <h2 className="text-3xl font-bold mb-4">
          {certificate.userId?.fullName || "Student"}
        </h2>
        <p className="mb-6">for successfully completing</p>
        <h3 className="text-2xl font-semibold">
          {certificate.courseId?.title || "Course"}
        </h3>
        <p className="mt-8 text-gray-500">
          Issued on {new Date(certificate.issueDate).toLocaleDateString()}
        </p>
      </div>

      {/* Download button */}
      <button
        onClick={downloadPDF}
        className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 shadow-lg"
      >
        Download as PDF
      </button>
    </div>
  );
};

export default CertificateViewer;
