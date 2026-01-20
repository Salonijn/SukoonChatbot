import type { Video, Music, Exercise, CrisisHelpline, MoodOption } from "./types";
import { PlaceHolderImages } from "./placeholder-images";
import { HeartPulse, Music as MusicIcon, Waves, Wind } from "lucide-react";

export const moodOptions: MoodOption[] = [
  { mood: 'happy', label: 'Happy', emoji: '😊' },
  { mood: 'neutral', label: 'Neutral', emoji: '😐' },
  { mood: 'worried', label: 'Worried', emoji: '😟' },
  { mood: 'sad', label: 'Sad', emoji: '😥' },
  { mood: 'angry', label: 'Angry', emoji: '😠' },
];

export const videos: Video[] = [
  {
    id: 'nature-calm',
    title: 'Calming Nature Scenes',
    description: 'Relax with beautiful landscapes and soothing sounds of nature.',
    thumbnail: PlaceHolderImages.find(p => p.id === "video-nature")!,
    url: 'https://www.youtube.com/watch?v=BHACKWHWk-g',
  },
  {
    id: 'lofi-study',
    title: 'Lo-fi Beats for Study',
    description: 'Focus or unwind with this endless stream of chill instrumental beats.',
    thumbnail: PlaceHolderImages.find(p => p.id === "video-lofi")!,
    url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
  },
  {
    id: 'breathing-guide',
    title: 'Guided Breathing Meditation',
    description: 'A short, guided exercise to help you center yourself.',
    thumbnail: PlaceHolderImages.find(p => p.id === "video-breathing")!,
    url: 'https://www.youtube.com/watch?v=YFd253K9BwE',
  },
];

export const music: Music[] = [
  { id: 'ambient', title: 'Ambient', description: 'Drift away on ethereal soundscapes.', Icon: Waves },
  { id: 'classical', title: 'Classical', description: 'Find focus with timeless compositions.', Icon: MusicIcon },
  { id: 'acoustic', title: 'Acoustic', description: 'Relax to gentle, unplugged melodies.', Icon: Wind },
];

export const exercises: Exercise[] = [
  {
    id: 'box-breathing',
    title: 'One-Minute Box Breathing',
    Icon: HeartPulse,
    steps: [
      'Find a comfortable, quiet place.',
      'Inhale slowly for a count of four.',
      'Hold your breath for a count of four.',
      'Exhale slowly for a count of four.',
      'Hold your breath for a count of four.',
      'Repeat for one minute to feel more centered.',
    ],
  },
  {
    id: 'sensory-grounding',
    title: '5-4-3-2-1 Grounding',
    Icon: HeartPulse,
    steps: [
        'Take a deep breath to begin.',
        'Acknowledge 5 things you can see around you.',
        'Acknowledge 4 things you can touch.',
        'Acknowledge 3 things you can hear.',
        'Acknowledge 2 things you can smell.',
        'Acknowledge 1 thing you can taste.',
        'Take another deep breath to end.',
    ]
  }
];

export const crisisHelplines: CrisisHelpline[] = [
    {
        name: 'Crisis Text Line',
        contact: 'Text HOME to 741741',
        description: '24/7, free, confidential crisis support via text message.',
        url: 'https://www.crisistextline.org/',
    },
    {
        name: 'The Suicide & Crisis Lifeline',
        contact: 'Call or Text 988',
        description: '24/7, free and confidential support for people in distress.',
        url: 'https://988lifeline.org/',
    }
];
