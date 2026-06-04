import { ChatOpenAI } from "@langchain/openai";
import { ChatAnthropic } from "@langchain/anthropic";
import { ChatGroq } from "@langchain/groq";
import { BaseLanguageModel } from "@langchain/core/language_models/base";
import { ModelConfig } from "./types";

let cachedModel: BaseLanguageModel | null = null;

export function getModelConfig(): ModelConfig {
  const provider = (process.env.MODEL_PROVIDER || "openai") as "openai" | "anthropic" | "groq";
  const temperature = parseFloat(process.env.TEMPERATURE || "0.1");
  const maxTokens = process.env.MAX_TOKENS ? parseInt(process.env.MAX_TOKENS) : 4096;

  if (temperature < 0 || temperature > 2) {
    throw new Error("Temperature must be between 0 and 2");
  }

  let model: string;
  switch (provider) {
    case "openai":
      if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not set");
      }
      model = process.env.OPENAI_MODEL || "gpt-4o";
      break;
    case "anthropic":
      if (!process.env.ANTHROPIC_API_KEY && !process.env.CLAUDE_API_KEY) {
        throw new Error("ANTHROPIC_API_KEY or CLAUDE_API_KEY is not set");
      }
      model = process.env.ANTHROPIC_MODEL || process.env.CLAUDE_MODEL || "claude-3-5-sonnet-20241022";
      break;
    case "groq":
      if (!process.env.GROQ_API_KEY) {
        throw new Error("GROQ_API_KEY is not set");
      }
      model = process.env.GROQ_MODEL || "mixtral-8x7b";
      break;
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }

  return { provider, model, temperature, maxTokens };
}

export function createModel(): BaseLanguageModel | any {
  const config = getModelConfig();

  switch (config.provider) {
    case "openai":
      return new ChatOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        model: config.model,
        temperature: config.temperature,
        maxTokens: config.maxTokens,
      });

    case "anthropic":
      return new ChatAnthropic({
        apiKey: process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY,
        model: config.model,
        temperature: config.temperature,
        maxTokens: config.maxTokens,
      });

    case "groq":
      return new ChatGroq({
        apiKey: process.env.GROQ_API_KEY,
        model: config.model,
        temperature: config.temperature,
      });

    default:
      throw new Error(`Unknown provider: ${config.provider}`);
  }
}

export function getModel(): BaseLanguageModel | any {
  if (!cachedModel) {
    cachedModel = createModel();
  }
  return cachedModel;
}

export function getModelInfo() {
  const config = getModelConfig();
  return {
    provider: config.provider,
    model: config.model,
    temperature: config.temperature,
  };
}
