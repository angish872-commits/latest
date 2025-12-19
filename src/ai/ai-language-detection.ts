'use server';

/**
 * @fileOverview Automatically detects user's language (Nepali or Hindi) and responds in the same language.
 *
 * - aiLanguageDetection - A function that handles the language detection and response generation.
 * - AiLanguageDetectionInput - The input type for the aiLanguageDetection function.
 * - AiLanguageDetectionOutput - The return type for the aiLanguageDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiLanguageDetectionInputSchema = z.object({
  userText: z.string().describe('The text input from the user.'),
  botPrompt: z.string().describe('The system prompt for the bot.'),
});
export type AiLanguageDetectionInput = z.infer<typeof AiLanguageDetectionInputSchema>;

const AiLanguageDetectionOutputSchema = z.object({
  botResponse: z.string().describe('The response from the bot in the detected language.'),
});
export type AiLanguageDetectionOutput = z.infer<typeof AiLanguageDetectionOutputSchema>;

export async function aiLanguageDetection(input: AiLanguageDetectionInput): Promise<AiLanguageDetectionOutput> {
  return aiLanguageDetectionFlow(input);
}

const languageDetectionPrompt = ai.definePrompt({
  name: 'languageDetectionPrompt',
  input: {schema: AiLanguageDetectionInputSchema},
  output: {schema: AiLanguageDetectionOutputSchema},
  prompt: `You are an AI assistant that detects the language of the user's input and responds in the same language.

  If the user is typing in Nepali or Hindi, you must respond in that same language, regardless of the system prompt.

  Here is the user's input: {{{userText}}}
  Here is the system prompt for the bot: {{{botPrompt}}}

  Respond in the detected language:
  `,
});

const aiLanguageDetectionFlow = ai.defineFlow(
  {
    name: 'aiLanguageDetectionFlow',
    inputSchema: AiLanguageDetectionInputSchema,
    outputSchema: AiLanguageDetectionOutputSchema,
  },
  async input => {
    const {output} = await languageDetectionPrompt(input);
    return output!;
  }
);
