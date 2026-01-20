"use client";

import type { Video } from "@/lib/types";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface VideoRecommendationsProps {
  videos: Video[];
}

export function VideoRecommendations({ videos }: VideoRecommendationsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-1">
      {videos.slice(0, 1).map((video) => (
        <Card key={video.id} className="overflow-hidden">
          <CardHeader className="p-0">
             <Image
                src={video.thumbnail.imageUrl}
                alt={video.thumbnail.description}
                data-ai-hint={video.thumbnail.imageHint}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
          </CardHeader>
          <CardContent className="p-4">
            <CardTitle className="text-lg">{video.title}</CardTitle>
            <p className="text-sm text-card-foreground/80 mt-1">{video.description}</p>
          </CardContent>
          <CardFooter className="p-4 pt-0">
             <Button asChild className="w-full">
              <a href={video.url} target="_blank" rel="noopener noreferrer">
                Watch Now <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
