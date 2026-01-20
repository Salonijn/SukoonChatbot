"use client";

import type { CrisisHelpline } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { AlertTriangle, ExternalLink } from "lucide-react";
import { Button } from "../ui/button";

interface CrisisSupportProps {
  helplines: CrisisHelpline[];
}

export function CrisisSupport({ helplines }: CrisisSupportProps) {
  return (
    <Card className="border-destructive bg-destructive/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertTriangle />
          Immediate Support Available
        </CardTitle>
        <CardDescription className="text-destructive/80">
          Please reach out. You are not alone and help is available.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {helplines.map((helpline) => (
          <div key={helpline.name} className="p-3 rounded-md bg-destructive/10">
            <h4 className="font-bold text-destructive">{helpline.name}</h4>
            <p className="font-semibold text-lg text-destructive">{helpline.contact}</p>
            <p className="text-sm text-destructive/80 mb-2">{helpline.description}</p>
            <Button variant="destructive" size="sm" asChild>
              <a href={helpline.url} target="_blank" rel="noopener noreferrer">
                Visit Website <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
