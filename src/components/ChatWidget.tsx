"use client";
import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatProps {
  data: any;
}

export default function ChatWidget({ data }: ChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { role: "assistant" | "user"; content: string }[]
  >([
    {
      role: "assistant",
      content: "Hi 👋 What do you want to improve today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  const report = data?.report || {};

  // 👇 Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // 🔥 MAIN SEND FUNCTION (FIXED)
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    const userMessage = input;

    // UI update
    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          userId: "user-123",
          context: report, // optional future use
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data?.data || "No response from agent",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔥 Text formatter
  const formatMessage = (text: string) => {
    return text.split("\n").map((line, index) => (
      <p key={index} className="mb-1">
        {line.split("**").map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i} className="font-black text-blue-700">
              {part}
            </strong>
          ) : (
            part
          )
        )}
      </p>
    ));
  };

  return (
    <div className="hidden">=
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-[320px] md:w-[380px] max-h-[520px] bg-white shadow-2xl rounded-3xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-950 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-black text-xs uppercase">
                  SM-OmniAgent
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-1.5 rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div
              ref={scrollRef}
              className="p-4 overflow-y-auto bg-slate-50 space-y-3 h-[300px]"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-[12px] shadow-sm ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-tr-none"
                        : "bg-white border text-slate-800 rounded-tl-none"
                    }`}
                  >
                    {msg.role === "assistant"
                      ? formatMessage(msg.content)
                      : msg.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="text-xs text-slate-400 italic animate-pulse">
                  Thinking...
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-slate-100 rounded-xl py-2 px-3 text-xs outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-blue-600 text-white p-2 rounded-lg disabled:opacity-50"
                >
                  <Send size={14} />
                </button>
              </form>

              <div className="mt-2 flex justify-between text-[8px] text-slate-500">
                <span>SM Tech AI</span>
                <a
                  href="https://wa.me/923010637955"
                  target="_blank"
                  className="text-green-600 font-bold"
                >
                  WhatsApp Expert
                </a>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setIsOpen(true)}
            className="bg-blue-700 text-white p-4 rounded-full shadow-xl hover:scale-110 flex items-center gap-2"
          >
            <MessageCircle size={22} />
            <span className="text-xs font-bold">Ask Agent</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}