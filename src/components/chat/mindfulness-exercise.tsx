"use client";

import type { Exercise } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

interface MindfulnessExerciseProps {
  exercise: Exercise;
}

export function MindfulnessExercise({ exercise }: MindfulnessExerciseProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {exercise.Icon && <exercise.Icon className="h-6 w-6 text-primary" />}
          {exercise.title}
        </CardTitle>
        <CardDescription>A quick exercise to help you recenter.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 list-decimal list-inside text-card-foreground/80">
          {exercise.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
