import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { BaseLanguageModel } from "@langchain/core/language_models/base";
import { PromptType } from "./types";

const PROMPT_TEMPLATES: Record<PromptType, string> = {
  default: `You are a helpful assistant that answers questions about documents. 
Based on the provided document, answer the following question accurately and concisely.
If the information is not in the document, say so explicitly.

Document:
{document}

Question: {question}

Answer:`,

  detailed: `You are an expert document analyst. Provide a comprehensive, detailed analysis of the question based on the document.
Include all relevant information, context, background, and connections between ideas.
Structure your answer clearly with multiple paragraphs if needed.
If information is limited or missing, acknowledge this.

Document:
{document}

Question: {question}

Detailed Analysis:`,

  concise: `You are a concise assistant. Answer the question in the shortest possible way while maintaining accuracy.
Use bullet points or numbered lists if appropriate.
Keep your response brief and to the point.

Document:
{document}

Question: {question}

Concise Answer:`,

  technical: `You are a technical expert. Answer the question from a technical perspective using industry terminology.
Explain technical concepts clearly with depth and precision.
Include technical details and specifications where relevant.

Document:
{document}

Question: {question}

Technical Answer:`,
};

let cachedChains: Map<PromptType, any> = new Map();

export function buildChain(model: BaseLanguageModel, promptType: PromptType = "default"): any {
  // Return cached chain if available
  if (cachedChains.has(promptType)) {
    return cachedChains.get(promptType)!;
  }

  const templateString = PROMPT_TEMPLATES[promptType];

  const prompt = ChatPromptTemplate.fromTemplate(templateString);

  const chain = prompt
    .pipe(model)
    .pipe(new StringOutputParser());

  // Cache the chain
  cachedChains.set(promptType, chain);

  return chain;
}

export async function queryDocument(
  model: BaseLanguageModel,
  document: string,
  question: string,
  promptType: PromptType = "default"
): Promise<string> {
  const chain = buildChain(model, promptType);

  const result = await chain.invoke({
    document,
    question,
  });

  return result;
}

export function clearChainCache(): void {
  cachedChains.clear();
}
