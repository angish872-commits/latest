'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { generate } from 'genkit/ai';

const ChatInputSchema = z.object({
  systemPrompt: z.string().describe('The system prompt for the AI model.'),
  message: z.string().describe('The user\'s message.'),
});

export async function chat(input: z.infer<typeof ChatInputSchema>) {
    const { systemPrompt, message } = input;
    
    const llmResponse = await generate({
        model: ai.model,
        prompt: message,
        config: {
            // This is where system prompt is usually placed, depending on model API
            // For Gemini, it's part of the conversation history or a system instruction.
            // Let's prepend it for simplicity.
        },
        history: [{role: 'system', content: [{text: systemPrompt}]}],
    });

    return llmResponse.text();
}
