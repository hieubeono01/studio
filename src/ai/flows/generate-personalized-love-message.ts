'use server';
/**
 * @fileOverview AI agent that generates personalized love messages based on the number of days of love.
 *
 * - generatePersonalizedLoveMessage - A function that generates personalized love messages.
 * - GeneratePersonalizedLoveMessageInput - The input type for the generatePersonalizedLoveMessage function.
 * - GeneratePersonalizedLoveMessageOutput - The return type for the generatePersonalizedLoveMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedLoveMessageInputSchema = z.object({
  daysOfLove: z.number().describe('The number of days of love.'),
});
export type GeneratePersonalizedLoveMessageInput = z.infer<typeof GeneratePersonalizedLoveMessageInputSchema>;

const GeneratePersonalizedLoveMessageOutputSchema = z.object({
  message: z.string().describe('A personalized love message.'),
});
export type GeneratePersonalizedLoveMessageOutput = z.infer<typeof GeneratePersonalizedLoveMessageOutputSchema>;

export async function generatePersonalizedLoveMessage(
  input: GeneratePersonalizedLoveMessageInput
): Promise<GeneratePersonalizedLoveMessageOutput> {
  return generatePersonalizedLoveMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedLoveMessagePrompt',
  input: {schema: GeneratePersonalizedLoveMessageInputSchema},
  output: {schema: GeneratePersonalizedLoveMessageOutputSchema},
  prompt: `You are a love message generator. You will generate a personalized love message based on the number of days of love.

  Number of days of love: {{{daysOfLove}}}

  Please generate a personalized love message. Keep it short and sweet.`,
});

const generatePersonalizedLoveMessageFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLoveMessageFlow',
    inputSchema: GeneratePersonalizedLoveMessageInputSchema,
    outputSchema: GeneratePersonalizedLoveMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
