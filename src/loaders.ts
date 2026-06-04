import { Document } from "@langchain/core/documents";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { DocxLoader } from "@langchain/community/document_loaders/fs/docx";
import { CSVLoader } from "@langchain/community/document_loaders/fs/csv";
import fs from "fs";

const SUPPORTED_FORMATS = [".pdf", ".docx", ".csv", ".txt"];

export async function loadDocument(filePath: string): Promise<string> {
  const ext = filePath.toLowerCase().slice(filePath.lastIndexOf("."));

  if (!SUPPORTED_FORMATS.includes(ext)) {
    throw new Error(`Unsupported file format: ${ext}`);
  }

  let documents: Document[] = [];

  switch (ext) {
    case ".pdf":
      const pdfLoader = new PDFLoader(filePath);
      documents = await pdfLoader.load();
      break;

    case ".docx":
      const docxLoader = new DocxLoader(filePath);
      documents = await docxLoader.load();
      break;

    case ".csv":
      const csvLoader = new CSVLoader(filePath);
      documents = await csvLoader.load();
      break;

    case ".txt":
      const content = fs.readFileSync(filePath, "utf-8");
      if (content.length > 1024 * 1024) {
        console.warn(`Large file detected: ${filePath} (${content.length} bytes)`);
      }
      documents = [new Document({ pageContent: content })];
      break;
  }

  // Combine documents into single text
  return documents.map((doc) => doc.pageContent).join("\n---\n");
}

export function validateFile(file: Express.Multer.File): void {
  const ext = file.originalname.toLowerCase().slice(file.originalname.lastIndexOf("."));

  if (!SUPPORTED_FORMATS.includes(ext)) {
    throw new Error(`Unsupported file format: ${ext}. Supported: ${SUPPORTED_FORMATS.join(", ")}`);
  }

  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    throw new Error(`File size exceeds 10MB limit: ${(file.size / (1024 * 1024)).toFixed(2)}MB`);
  }
}
