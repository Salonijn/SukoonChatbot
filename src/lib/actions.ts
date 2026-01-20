"use server";

import { analyzeUserEmotionalTone } from "@/ai/flows/analyze-user-emotional-tone";
import { generateEmpatheticResponse } from "@/ai/flows/generate-empathetic-response";
import { crisisHelplines, exercises, music, videos } from "@/lib/data";

export type AIResponse = {
  id: string;
  role: "bot";
  text: string;
  component?: {
    type: "videos" | "music" | "exercise" | "crisis" | "mood";
    data?: any;
  };
};

export async function getAiResponse(
  message: string
): Promise<AIResponse> {
  const id = new Date().toISOString();

  // Basic keyword check for crisis support
  const crisisKeywords = ["self-harm", "kill myself", "suicide", "hopeless"];
  if (crisisKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
    return {
      id,
      role: "bot",
      text: "It sounds like you're going through a very difficult time. Please know that there are people who want to support you. Here are some resources that can help right now.",
      component: {
        type: "crisis",
        data: crisisHelplines,
      },
    };
  }

  try {
    const { emotionalTone } = await analyzeUserEmotionalTone({ message });
    const { empatheticResponse } = await generateEmpatheticResponse({
      mood: emotionalTone,
      userInput: message,
    });

    let component;

    // Simple logic to map emotion to content type
    switch (emotionalTone.toLowerCase()) {
      case "exhaustion":
      case "frustration":
      case "stress":
        const contentOptions = [
          { type: "videos", data: [videos[message.length % videos.length]] },
          { type: "exercise", data: exercises[message.length % exercises.length] }
        ];
        // Use a deterministic method to avoid hydration errors from Math.random()
        component = contentOptions[message.length % contentOptions.length];
        break;
      case "sadness":
      case "anxiety":
        component = { type: "music", data: music };
        break;
    }

    return {
      id,
      role: "bot",
      text: empatheticResponse,
      component,
    };

  } catch (error) {
    console.error("AI Error:", error);
    return {
      id,
      role: "bot",
      text: "I'm having a little trouble understanding right now. Could you please rephrase that?",
    };
  }
}
