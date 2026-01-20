"use client";

import type { Music } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface MusicRecommendationsProps {
  music: Music[];
}

export function MusicRecommendations({ music }: MusicRecommendationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Music for Your Mood</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {music.map((item) => (
          <a
            key={item.id}
            href="#"
            className="flex items-center p-3 -mx-3 rounded-lg hover:bg-accent transition-colors group"
          >
            <item.Icon className="h-8 w-8 text-primary mr-4" />
            <div className="flex-1">
              <h4 className="font-semibold text-card-foreground">{item.title}</h4>
              <p className="text-sm text-card-foreground/80">{item.description}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
          </a>
        ))}
      </CardContent>
    </Card>
  );
}
