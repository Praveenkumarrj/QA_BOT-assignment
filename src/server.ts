import express, { Express, Request, Response, NextFunction } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import "dotenv/config";

import { InvokeSchema, FileUploadSchema, InvokeResult, UploadResult, ErrorResponse, PromptType } from "./types";
import { getModel, getModelInfo } from "./model";
import { loadDocument, validateFile } from "./loaders";
import { queryDocument } from "./chain";

const app: Express = express();
const PORT = process.env.PORT || 3000;
const UPLOADS_DIR = path.join(process.cwd(), "uploads");

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Configure multer
const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const requestId = randomUUID();
  (req as any).requestId = requestId;
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${requestId} ${req.method} ${req.path}`);
  next();
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  const requestId = (req as any).requestId || "unknown";
  console.error(`[${requestId}] Error:`, err.message);
  
  // Handle specific error types
  if (err.message.includes("API key")) {
    return res.status(401).json({
      error: "Authentication failed",
      details: "Invalid or missing API key. Please check your .env configuration.",
      requestId,
    } as ErrorResponse);
  }
  
  if (err.message.includes("Unsupported file format")) {
    return res.status(415).json({
      error: "Unsupported file type",
      details: err.message,
      requestId,
    } as ErrorResponse);
  }
  
  if (err.message.includes("exceeds")) {
    return res.status(413).json({
      error: "File too large",
      details: err.message,
      requestId,
    } as ErrorResponse);
  }
  
  res.status(500).json({
    error: "Internal server error",
    details: err.message,
    requestId,
  } as ErrorResponse);
});

// Routes

// Serve frontend
app.get("/", (req: Request, res: Response) => {
  const indexPath = path.join(process.cwd(), "public", "index.html");
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({ error: "Frontend not found" });
  }
});

// Health check
app.get("/health", (req: Request, res: Response) => {
  const modelInfo = getModelInfo();
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    model: modelInfo,
  });
});

// POST /search/document - Answer question about provided document
app.post("/search/document", async (req: Request, res: Response, next: NextFunction) => {
  const requestId = (req as any).requestId;
  try {
    const validation = InvokeSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: "Invalid request",
        details: validation.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("; "),
        requestId,
      } as ErrorResponse);
    }

    const { question, documentPath, documentText, promptType = "default" } = validation.data;

    const startTime = Date.now();

    let documentContent: string;
    if (documentText) {
      documentContent = documentText;
    } else if (documentPath) {
      documentContent = await loadDocument(documentPath);
    } else {
      return res.status(400).json({
        error: "No document provided",
        requestId,
      } as ErrorResponse);
    }

    const model = getModel();
    const answer = await queryDocument(model, documentContent, question, promptType as PromptType);
    const duration = Date.now() - startTime;

    const modelInfo = getModelInfo();

    console.log(`[${requestId}] Query completed in ${duration}ms`);

    res.json({
      output: answer,
      model: modelInfo.model,
      provider: modelInfo.provider,
      promptType,
      duration,
    } as InvokeResult & { duration: number });
  } catch (err: any) {
    next(err);
  }
});

// POST /search/upload - Upload files and ask question
app.post("/search/upload", upload.array("files", 10), async (req: Request, res: Response, next: NextFunction) => {
  const requestId = (req as any).requestId;
  try {
    const validation = FileUploadSchema.safeParse(req.body);

    if (!validation.success) {
      // Clean up uploaded files
      if (req.files) {
        (req.files as Express.Multer.File[]).forEach((file) => {
          const filePath = path.join(UPLOADS_DIR, file.filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        });
      }

      return res.status(400).json({
        error: "Invalid request",
        details: validation.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("; "),
        requestId,
      } as ErrorResponse);
    }

    if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
      return res.status(400).json({
        error: "No files uploaded",
        requestId,
      } as ErrorResponse);
    }

    const { question, promptType = "default" } = validation.data;
    const files = req.files as Express.Multer.File[];
    const startTime = Date.now();

    // Validate files
    const validatedFiles: Express.Multer.File[] = [];
    for (const file of files) {
      try {
        validateFile(file);
        validatedFiles.push(file);
      } catch (err: any) {
        // Clean up all files
        files.forEach((f) => {
          const filePath = path.join(UPLOADS_DIR, f.filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        });

        return res.status(400).json({
          error: "File validation error",
          details: err.message,
          requestId,
        } as ErrorResponse);
      }
    }

    // Load documents
    const documentContents: string[] = [];
    for (const file of validatedFiles) {
      const filePath = path.join(UPLOADS_DIR, file.filename);
      const content = await loadDocument(filePath);
      documentContents.push(content);
    }

    const combinedDocument = documentContents.join("\n\n=== Next Document ===\n\n");

    const model = getModel();
    const answer = await queryDocument(model, combinedDocument, question, promptType as PromptType);
    const duration = Date.now() - startTime;

    const modelInfo = getModelInfo();
    const filesProcessed = validatedFiles.map((f) => f.originalname);

    // Clean up uploaded files
    validatedFiles.forEach((file) => {
      const filePath = path.join(UPLOADS_DIR, file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    console.log(`[${requestId}] Upload and query completed in ${duration}ms for files: ${filesProcessed.join(", ")}`);

    res.json({
      output: answer,
      model: modelInfo.model,
      provider: modelInfo.provider,
      promptType,
      filesProcessed,
      duration,
    } as UploadResult & { duration: number });
  } catch (err: any) {
    // Clean up any uploaded files on error
    if (req.files) {
      (req.files as Express.Multer.File[]).forEach((file) => {
        const filePath = path.join(UPLOADS_DIR, file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      });
    }
    next(err);
  }
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`QA Bot server is running on http://localhost:${PORT}`);
  console.log(`Environment: NODE_ENV=${process.env.NODE_ENV || "development"}`);
  const modelInfo = getModelInfo();
  console.log(`Model Provider: ${modelInfo.provider}, Model: ${modelInfo.model}`);
});

// Handle graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });
});

export default app;
