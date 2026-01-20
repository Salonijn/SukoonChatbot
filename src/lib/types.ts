import type { LucideIcon } from 'lucide-react';
import type { ImagePlaceholder } from './placeholder-images';

export type Mood = 'happy' | 'neutral' | 'worried' | 'sad' | 'angry';

export type MoodOption = {
  mood: Mood;
  label: string;
  emoji: string;
};

export type Message = {
  id: string;
  role: 'user' | 'bot';
  text: string;
  component?: {
    type: 'videos' | 'music' | 'exercise' | 'crisis' | 'mood';
    data?: any;
  }
};

export type Video = {
  id: string;
  title: string;
  description: string;
  thumbnail: ImagePlaceholder;
  url: string;
};

export type Music = {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

export type Exercise = {
  id: string;
  title: string;
  Icon: LucideIcon;
  steps: string[];
};

export type CrisisHelpline = {
    name: string;
    contact: string;
    description: string;
    url: string;
};
