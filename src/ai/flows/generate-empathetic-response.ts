'use server';

/**
 * @fileOverview A flow for generating empathetic responses based on detected mood.
 *
 * - generateEmpetheticResponse - A function that generates an empathetic response.
 * - EmpatheticResponseInput - The input type for the generateEmpatheticResponse function.
 * - EmpatheticResponseOutput - The return type for the generateEmpatheticResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmpatheticResponseInputSchema = z.object({
  mood: z.string().describe('The detected mood of the user.'),
  userInput: z.string().describe('The user input to respond to.'),
});
export type EmpatheticResponseInput = z.infer<typeof EmpatheticResponseInputSchema>;

const EmpatheticResponseOutputSchema = z.object({
  empatheticResponse: z.string().describe('The generated empathetic response.'),
});
export type EmpatheticResponseOutput = z.infer<typeof EmpatheticResponseOutputSchema>;

export async function generateEmpatheticResponse(input: EmpatheticResponseInput): Promise<EmpatheticResponseOutput> {
  return empatheticResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'empatheticResponsePrompt',
  model: 'googleai/gemini-2.5-flash',
  input: {schema: EmpatheticResponseInputSchema},
  output: {schema: EmpatheticResponseOutputSchema},
  prompt: `You are an AI trained to provide varied and empathetic responses to users based on their detected mood.

  Detected Mood: {{{mood}}}
  User Input: {{{userInput}}}

  Generate a validating and empathetic response to the user's input, taking into account their detected mood. The response should be conversational and supportive. **Do not use the same phrases repeatedly.**
  Response:`, 
  config: {
    temperature: 0.7,
  }
});

const empatheticResponseFlow = ai.defineFlow(
  {
    name: 'empatheticResponseFlow',
    inputSchema: EmpatheticResponseInputSchema,
    outputSchema: EmpatheticResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The AI model did not return a valid empathetic response.');
    }
    return output;
  }
);
