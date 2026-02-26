import fs from "fs";
import pdfParse from "pdf-parse/lib/pdf-parse.js";

export async function loadPDF(filePath) {
  const buffer = fs.readFileSync(filePath); // 🔑 use uploaded file path
  const data = await pdfParse(buffer);
  
  return data.text;
}
