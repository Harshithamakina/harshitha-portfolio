import { ApiError, GoogleGenAI, type Content } from "@google/genai";

const GEMINI_MODEL = "gemini-3.8-flash";

export function getGeminiApiKey() {
  return process.env.GEMINI_API_KEY?.trim() || undefined;
}

export function getGeminiApiErrorStatus(error: unknown) {
  return error instanceof ApiError ? error.status : undefined;
}

export function generateGeminiChatStream(
  apiKey: string,
  contents: Content[],
  systemInstruction: string,
) {
  const ai = new GoogleGenAI({ apiKey });
  return ai.models.generateContentStream({
    model: GEMINI_MODEL,
    contents,
    config: { systemInstruction },
  });
}
