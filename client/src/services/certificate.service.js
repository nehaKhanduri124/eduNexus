// src/services/certificate.service.js
import api from "./api";

// ✅ Download Certificate (force download)
export const downloadCertificate = async (certificateId) => {
  const response = await api.get(`/v1/certificates/${certificateId}/download`, {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `certificate-${certificateId}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

// ✅ View Certificate (open in new tab)
export const viewCertificate = async (certificateId) => {
  const response = await api.get(`/v1/certificates/${certificateId}/download`, {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  window.open(url, "_blank");

  // optional cleanup
  setTimeout(() => window.URL.revokeObjectURL(url), 5000);
};

// ✅ Get all certificates for the current user
export const getUserCertificates = async (userId) => {
  try {
    console.log('Fetching certificates for user:', userId);
    const response = await api.get(`/v1/certificates/user/${userId}`);
    console.log('Certificates response:', response.data);
    if (!response.data || !response.data.success) {
      console.warn('Unexpected response format:', response.data);
      return [];
    }
    return response.data.certificates || [];
  } catch (error) {
    console.error('Error fetching user certificates:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    throw error;
  }
};

// ✅ Issue a new certificate for a course
export const issueCertificate = async (courseId) => {
  try {
    const response = await api.post('/v1/certificates/issue', { courseId });
    return response.data;
  } catch (error) {
    console.error('Error issuing certificate:', error);
    throw error;
  }
};
