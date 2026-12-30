import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, RotateCcw, Send, User, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const SUGGESTIONS = [
  "Tell me about Harshitha.",
  "What projects has she built?",
  "What are her technical skills?",
  "Tell me about her internship experience.",
  "What certifications has she completed?",
  "What roles is she interested in?",
];

export function AiAssistant({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [chatId, setChatId] = useState(() => `chat-${Date.now()}`);
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const { messages, sendMessage, status, error } = useChat({ id: chatId, transport });
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open, chatId, status]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    setInput("");
    void sendMessage({ text: value });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="glass fixed inset-x-3 bottom-3 z-[60] flex h-[76vh] flex-col overflow-hidden rounded-3xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[560px] sm:max-h-[calc(100dvh-3rem)] sm:w-[400px]"
          aria-label="AI portfolio assistant"
        >
          <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <div className="rounded-xl bg-gradient-to-br from-[var(--cyan)]/25 to-[var(--purple)]/25 p-2">
              <Bot className="h-4 w-4 text-[var(--cyan)]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">Harshitha&apos;s AI Assistant</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--cyan)]">
                {busy ? "thinking…" : "online"}
              </div>
            </div>
            <button
              onClick={() => setChatId(`chat-${Date.now()}`)}
              aria-label="New conversation"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={onClose}
              aria-label="Close assistant"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5 text-sm">
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Hi! I&apos;m Harshitha&apos;s AI assistant. I can tell you about her education, technical
                  skills, internships, projects, certifications and career interests. What would you
                  like to know?
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => submit(s)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-left font-mono text-[11px] text-muted-foreground transition hover:border-[var(--cyan)]/40 hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => {
              const text = m.parts
                .map((p) => (p.type === "text" ? p.text : ""))
                .join("")
                .trim();
              if (!text) return null;
              const mine = m.role === "user";
              return (
                <div key={m.id} className={`flex gap-2.5 ${mine ? "justify-end" : ""}`}>
                  {!mine && <Bot className="mt-1 h-4 w-4 shrink-0 text-[var(--cyan)]" />}
                  <div
                    className={
                      mine
                        ? "max-w-[80%] rounded-2xl rounded-br-sm border border-[var(--purple)]/30 bg-[var(--purple)]/15 px-3.5 py-2.5"
                        : "max-w-[85%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3.5 py-2.5"
                    }
                  >
                    <div className="md-body text-sm leading-relaxed">
                      <ReactMarkdown>{text}</ReactMarkdown>
                    </div>
                  </div>
                  {mine && <User className="mt-1 h-4 w-4 shrink-0 text-[var(--purple)]" />}
                </div>
              );
            })}

            {status === "submitted" && (
              <div className="flex items-center gap-1.5 pl-6">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--cyan)]"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                The assistant is unavailable right now. Please try again in a moment.
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="flex items-end gap-2 border-t border-white/10 p-3"
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit(input);
                }
              }}
              placeholder="Ask about projects, skills, resume…"
              className="max-h-28 flex-1 resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm outline-none transition focus:border-[var(--cyan)]/60"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="rounded-xl bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] p-2.5 text-background transition disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
