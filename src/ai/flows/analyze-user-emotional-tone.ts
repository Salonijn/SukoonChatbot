// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview This file contains a Genkit flow that analyzes user messages for emotional tone.
 *
 * The flow uses an AI model to detect emotional cues in the user's input and returns an analysis of the emotional state.
 *
 * @exports `analyzeUserEmotionalTone` - A function that calls the analyzeUserEmotionalToneFlow.
 * @exports `AnalyzeUserEmotionalToneInput` - The input type for the analyzeUserEmotionalTone function.
 * @exports `AnalyzeUserEmotionalToneOutput` - The return type for the analyzeUserEmotionalTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserEmotionalToneInputSchema = z.object({
  message: z.string().describe('The user message to analyze.'),
});

export type AnalyzeUserEmotionalToneInput = z.infer<
  typeof AnalyzeUserEmotionalToneInputSchema
>;

const AnalyzeUserEmotionalToneOutputSchema = z.object({
  emotionalTone: z
    .string()
    .describe(
      'The detected emotional tone of the user message (e.g., frustration, exhaustion, neutral).'      
    ),
  suggestedResponseAdaptation: z
    .string()
    .describe(
      'Suggestions on how to adapt the chatbot response based on the detected emotional tone.'
    ),
});

export type AnalyzeUserEmotionalToneOutput = z.infer<
  typeof AnalyzeUserEmotionalToneOutputSchema
>;

export async function analyzeUserEmotionalTone(
  input: AnalyzeUserEmotionalToneInput
): Promise<AnalyzeUserEmotionalToneOutput> {
  return analyzeUserEmotionalToneFlow(input);
}

const analyzeUserEmotionalTonePrompt = ai.definePrompt({
  name: 'analyzeUserEmotionalTonePrompt',
  input: {schema: AnalyzeUserEmotionalToneInputSchema},
  output: {schema: AnalyzeUserEmotionalToneOutputSchema},
  prompt: `You are an AI-powered emotional tone analyzer. Analyze the user's message below and determine their emotional state. Also, suggest how the chatbot should adapt its response based on the emotional tone.

User Message: {{{message}}}

Respond with an emotional tone and suggested adaptation for the chatbot to handle the emotion appropriately.

Output in JSON format.

Emotional Tone: {emotionalTone}
Suggested Response Adaptation: {suggestedResponseAdaptation}`,
});

const analyzeUserEmotionalToneFlow = ai.defineFlow(
  {
    name: 'analyzeUserEmotionalToneFlow',
    inputSchema: AnalyzeUserEmotionalToneInputSchema,
    outputSchema: AnalyzeUserEmotionalToneOutputSchema,
  },
  async input => {
    const {output} = await analyzeUserEmotionalTonePrompt(input);
    return output!;
  }
);
