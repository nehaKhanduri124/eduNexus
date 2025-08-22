import PDFDocument from "pdfkit";
import getStream from "get-stream";

export const generateCertificatePDF = async ({ userName, courseTitle, issuedAt }) => {
  const doc = new PDFDocument({
    size: "A4",
    margin: 50,
  });

  doc.fontSize(24).text("Certificate of Completion", { align: "center" });
  doc.moveDown();
  doc.fontSize(18).text(`This certifies that`, { align: "center" });
  doc.moveDown();
  doc.fontSize(28).text(userName, { align: "center", bold: true });
  doc.moveDown();
  doc.fontSize(18).text(`has successfully completed the course`, { align: "center" });
  doc.moveDown();
  doc.fontSize(22).text(courseTitle, { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`Issued on: ${new Date(issuedAt).toDateString()}`, {
    align: "center",
  });

  doc.end();

  const pdfBuffer = await getStream.buffer(doc);
  return pdfBuffer;
};
