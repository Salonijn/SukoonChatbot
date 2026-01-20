"use client";

import { moodOptions } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface MoodSelectorProps {
  onSelect: (mood: any, label: string) => void;
}

export function MoodSelector({ onSelect }: MoodSelectorProps) {
  return (
    <Card className="bg-card/80 backdrop-blur-md border-white/20">
      <CardContent className="p-4">
        <div className="grid grid-cols-5 gap-2">
          {moodOptions.map(({ mood, label, emoji }) => (
            <Button
              key={mood}
              suppressHydrationWarning
              variant="ghost"
              className="flex flex-col h-auto p-2 gap-1"
              onClick={() => onSelect(mood, label)}
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs text-card-foreground/80">{label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
