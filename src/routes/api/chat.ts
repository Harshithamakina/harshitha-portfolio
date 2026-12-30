import { createFileRoute } from "@tanstack/react-router";
import type { Content } from "@google/genai";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  safeValidateUIMessages,
  type UIMessage,
} from "ai";
import {
  generateGeminiChatStream,
  getGeminiApiErrorStatus,
  getGeminiApiKey,
} from "@/lib/gemini.server";
import { ASSISTANT_SYSTEM_PROMPT } from "@/lib/portfolio-context";

type ChatRequestBody = { messages?: unknown };

function getGeminiErrorMessage(status: number | undefined) {
  if (status === 429) {
    return "The AI assistant is receiving too many requests. Please try again shortly.";
  }
  if (status === 401 || status === 403) {
    return "Gemini could not authenticate this request. Check the server's GEMINI_API_KEY configuration.";
  }
  return "The AI service is temporarily unavailable. Please try again later.";
}

function logGeminiFailure(status: number | undefined) {
  console.error("Gemini chat request failed", { status: status ?? "unknown" });
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: ChatRequestBody | undefined;
        try {
          body = (await request.json()) as ChatRequestBody;
        } catch {
          return Response.json(
            { error: "A valid JSON request body is required." },
            { status: 400 },
          );
        }

        if (!body || !Array.isArray(body.messages)) {
          return Response.json({ error: "Messages are required." }, { status: 400 });
        }

        const validation = await safeValidateUIMessages<UIMessage>({ messages: body.messages });
        if (!validation.success) {
          return Response.json({ error: "The messages are invalid." }, { status: 400 });
        }

        const messages = validation.data;
        const key = getGeminiApiKey();
        if (!key) {
          return Response.json(
            { error: "The server is missing GEMINI_API_KEY configuration." },
            { status: 503 },
          );
        }

        let modelContents: Content[];
        try {
          const modelMessages = await convertToModelMessages(messages.slice(-16));
          modelContents = modelMessages.flatMap((message) => {
            if (message.role !== "user" && message.role !== "assistant") return [];

            const parts =
              typeof message.content === "string"
                ? [{ text: message.content }]
                : message.content.flatMap((part) =>
                    part.type === "text" ? [{ text: part.text }] : [],
                  );

            return parts.length
              ? [{ role: message.role === "assistant" ? "model" : "user", parts }]
              : [];
          });
        } catch {
          return Response.json({ error: "The messages could not be processed." }, { status: 400 });
        }

        if (modelContents.length === 0) {
          return Response.json(
            { error: "At least one text message is required." },
            { status: 400 },
          );
        }

        let geminiStream;
        try {
          geminiStream = await generateGeminiChatStream(
            key,
            modelContents,
            ASSISTANT_SYSTEM_PROMPT,
          );
        } catch (error) {
          const status = getGeminiApiErrorStatus(error);
          logGeminiFailure(status);
          return Response.json(
            { error: getGeminiErrorMessage(status) },
            { status: status === 429 ? 429 : 502 },
          );
        }

        const stream = createUIMessageStream({
          originalMessages: messages,
          onError: (error) => {
            const status = getGeminiApiErrorStatus(error);
            logGeminiFailure(status);
            return getGeminiErrorMessage(status);
          },
          execute: async ({ writer }) => {
            const textId = generateId();
            writer.write({ type: "text-start", id: textId });

            for await (const chunk of geminiStream) {
              const delta = chunk.text;
              if (delta) writer.write({ type: "text-delta", id: textId, delta });
            }

            writer.write({ type: "text-end", id: textId });
          },
        });

        return createUIMessageStreamResponse({ stream });
      },
    },
  },
});
