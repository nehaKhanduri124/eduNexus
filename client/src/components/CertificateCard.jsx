// src/components/CertificateCard.jsx
import { Button } from "@/components/ui/button";
import { downloadCertificate } from "@/services/certificate.service";

const CertificateCard = ({ certificate }) => {
  return (
    <div className="p-4 border rounded-lg shadow-md flex flex-col">
      <h3 className="text-lg font-semibold">{certificate.title}</h3>
      <p className="text-sm text-gray-500">{certificate.courseName}</p>
      <Button
        className="mt-2"
        onClick={() => downloadCertificate(certificate._id)}
      >
        Download Certificate
      </Button>
    </div>
  );
};

export default CertificateCard;
