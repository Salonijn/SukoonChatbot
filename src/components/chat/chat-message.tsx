"use client";

import type { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import { MoodSelector } from "./mood-selector";
import { VideoRecommendations } from "./video-recommendations";
import { MusicRecommendations } from "./music-recommendations";
import { MindfulnessExercise } from "./mindfulness-exercise";
import { CrisisSupport } from "./crisis-support";

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
  onMoodSelect?: (mood: any, label: string) => void;
}

export function ChatMessage({ message, isLoading = false, onMoodSelect }: ChatMessageProps) {
  const isBot = message.role === "bot";

  const renderComponent = () => {
    if (!message.component) return null;

    switch (message.component.type) {
      case "mood":
        return <MoodSelector onSelect={onMoodSelect!} />;
      case "videos":
        return <VideoRecommendations videos={message.component.data} />;
      case "music":
        return <MusicRecommendations music={message.component.data} />;
      case "exercise":
        return <MindfulnessExercise exercise={message.component.data} />;
      case "crisis":
        return <CrisisSupport helplines={message.component.data} />;
      default:
        return null;
    }
  };
  
  return (
    <div className={cn("flex items-start gap-3", isBot ? "" : "flex-row-reverse")}>
      <Avatar>
        <AvatarImage />
        <AvatarFallback className={cn(isBot ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground")}>
          {isBot ? <Bot /> : <User />}
        </AvatarFallback>
      </Avatar>
      <div className={cn("flex flex-col gap-2 max-w-[85%]", isBot ? "items-start" : "items-end")}>
        <div
          className={cn(
            "p-3 rounded-lg shadow-md",
            "border",
            isBot
              ? "bg-card/70 text-card-foreground border-white/20 backdrop-blur-md rounded-tl-none"
              : "bg-secondary/70 text-secondary-foreground border-white/20 backdrop-blur-md rounded-tr-none"
          )}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-0"></span>
              <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
              <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
            </div>
          ) : (
            <p className="whitespace-pre-wrap">{message.text}</p>
          )}
        </div>
        {message.component && (
          <div className="w-full">
            {renderComponent()}
          </div>
        )}
      </div>
    </div>
  );
}
