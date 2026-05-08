"use client";

import { useState, useRef, useEffect } from "react";
import API from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;
    setMessage("");

    // Add user message immediately
    setChat((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setLoading(true);

    try {
      const res = await API.post("/ai/chat", {
        message: userMessage,
      });

      // ✅ FIX: extract answer from response object
      const aiResponse = res.data.answer;

      setChat((prev) => [
        ...prev,
        { role: "assistant", text: aiResponse },
      ]);
    } catch (err) {
      console.error(err);
      setChat((prev) => [
        ...prev,
        { role: "assistant", text: "Something went wrong." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Chat</h1>

      {/* Chat Messages */}
      <Card className="flex-1 p-4 overflow-y-auto space-y-4">
        {chat.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-lg max-w-[70%] ${
                msg.role === "user"
                  ? "bg-black text-white"
                  : "bg-gray-200"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-gray-500 text-sm">AI is thinking...</p>
        )}

        <div ref={bottomRef} />
      </Card>

      {/* Input */}
      <div className="flex gap-2 mt-4">
        <Input
          placeholder="Ask something about your documents..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <Button onClick={sendMessage} disabled={loading}>
          {loading ? "..." : "Send"}
        </Button>
      </div>
    </div>
  );
}