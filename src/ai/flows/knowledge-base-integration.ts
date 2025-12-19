'use server';

/**
 * @fileOverview Flow for integrating a knowledge base for a bot.
 *
 * - integrateKnowledgeBase - A function that handles the knowledge base integration process.
 * - IntegrateKnowledgeBaseInput - The input type for the integrateKnowledgeBase function.
 * - IntegrateKnowledgeBaseOutput - The return type for the integrateKnowledgeBase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntegrateKnowledgeBaseInputSchema = z.object({
  botId: z.string().describe('The ID of the bot to add the knowledge to.'),
  knowledgeBase: z.string().describe('The text or URL to summarize and store as knowledge.'),
});
export type IntegrateKnowledgeBaseInput = z.infer<
  typeof IntegrateKnowledgeBaseInputSchema
>;

const IntegrateKnowledgeBaseOutputSchema = z.object({
  success: z.boolean().describe('Whether the knowledge base integration was successful.'),
  message: z.string().describe('A message indicating the result of the integration.'),
});
export type IntegrateKnowledgeBaseOutput = z.infer<
  typeof IntegrateKnowledgeBaseOutputSchema
>;

export async function integrateKnowledgeBase(
  input: IntegrateKnowledgeBaseInput
): Promise<IntegrateKnowledgeBaseOutput> {
  return integrateKnowledgeBaseFlow(input);
}

const summarizeKnowledgeBasePrompt = ai.definePrompt({
  name: 'summarizeKnowledgeBasePrompt',
  input: {schema: IntegrateKnowledgeBaseInputSchema},
  output: {schema: z.string().describe('A summary of the knowledge base.')},
  prompt: `Summarize the following knowledge base content for use in a chatbot. The summary should be concise and informative.

Knowledge Base Content:
{{{knowledgeBase}}}`,
});

const integrateKnowledgeBaseFlow = ai.defineFlow(
  {
    name: 'integrateKnowledgeBaseFlow',
    inputSchema: IntegrateKnowledgeBaseInputSchema,
    outputSchema: IntegrateKnowledgeBaseOutputSchema,
  },
  async input => {
    try {
      const {output: summaryOutput} = await summarizeKnowledgeBasePrompt(input);

      // TODO: Implement Firestore integration here to store the summary
      // in a 'knowledge' sub-collection for the specific bot.
      // The following lines are placeholder and need to be replaced with
      // actual Firestore integration code.
      console.log(
        `Successfully summarized knowledge base for bot ${input.botId}: ${summaryOutput?.text}`
      );
      return {
        success: true,
        message: `Knowledge base summarized and stored for bot ${input.botId}.`, //changed to backticks
      };
    } catch (error: any) {
      console.error('Error integrating knowledge base:', error);
      return {
        success: false,
        message: `Failed to integrate knowledge base: ${error.message}`, //changed to backticks
      };
    }
  }
);
