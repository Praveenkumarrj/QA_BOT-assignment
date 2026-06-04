import { z } from "zod";

// Prompt type options
export type PromptType = "default" | "detailed" | "concise" | "technical";

// Request body types
export const InvokeSchema = z.object({
  question: z.string().min(1, "Question cannot be empty"),
  documentPath: z.string().optional(),
  documentText: z.string().optional(),
  promptType: z.enum(["default", "detailed", "concise", "technical"]).default("default"),
}).refine(
  (data) => data.documentPath || data.documentText,
  { message: "Either documentPath or documentText must be provided" }
);

export type InvokeBody = z.infer<typeof InvokeSchema>;

// File upload schema
export const FileUploadSchema = z.object({
  question: z.string().min(1, "Question cannot be empty"),
  promptType: z.enum(["default", "detailed", "concise", "technical"]).default("default"),
});

export type FileUploadBody = z.infer<typeof FileUploadSchema>;

// Response types
export interface InvokeResult {
  output: string;
  model: string;
  provider: string;
  promptType: PromptType;
}

export interface UploadResult extends InvokeResult {
  filesProcessed: string[];
}

export interface HealthCheckResponse {
  status: string;
  timestamp: string;
  model: {
    provider: string;
    model: string;
    temperature: number;
  };
}

// Model config
export interface ModelConfig {
  provider: "openai" | "anthropic" | "groq";
  model: string;
  temperature: number;
  maxTokens?: number;
}

// Error response
export interface ErrorResponse {
  error: string;
  details?: string;
  requestId?: string;
}
