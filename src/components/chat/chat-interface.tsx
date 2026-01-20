"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import type { Message, Mood } from "@/lib/types";
import { getAiResponse } from "@/lib/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, LoaderCircle } from "lucide-react";
import { ChatMessage } from "./chat-message";
import { moodOptions } from "@/lib/data";

const initialMessage: Message = {
  id: "initial",
  role: "bot",
  text: "Hello! I'm Serene, your student well-being companion. How are you feeling today?",
  component: {
    type: "mood",
  },
};

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentMood, setCurrentMood] = useState<Mood | null>(null);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleMoodSelect = (mood: Mood, label: string) => {
    setCurrentMood(mood);
    setMessages([
      {
        id: "initial-mood-selection",
        role: "user",
        text: `Feeling ${label.toLowerCase()}.`,
      },
      {
        id: "mood-response",
        role: "bot",
        text: `I understand. What's on your mind? Feel free to share anything.`,
      },
    ]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: new Date().toISOString(),
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const aiResponse = await getAiResponse(userMessage.text);
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      const errorResponse: Message = {
        id: new Date().toISOString() + "-error",
        role: "bot",
        text: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} onMoodSelect={handleMoodSelect} />
        ))}
        {isLoading && (
          <ChatMessage
            message={{ id: "loading", role: "bot", text: "" }}
            isLoading={true}
          />
        )}
      </div>

      <div className="p-4 bg-background/30 backdrop-blur-lg border-t border-white/10">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            suppressHydrationWarning
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading || currentMood === null}
            className="flex-1 bg-card/80 text-card-foreground placeholder:text-card-foreground/60 border-0 focus-visible:ring-2 focus-visible:ring-ring ring-offset-0"
          />
          <Button suppressHydrationWarning type="submit" size="icon" disabled={isLoading || !input.trim()}>
            {isLoading ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Send />
            )}
            <span className="sr-only">Send message</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
