'use server';

/**
 * @fileOverview Summarizes AR scanned data and formats it for AR display.
 *
 * - summarizeAndDisplayData - A function that summarizes the scanned data and prepares it for AR display.
 * - SummarizeAndDisplayDataInput - The input type for the summarizeAndDisplayData function.
 * - SummarizeAndDisplayDataOutput - The return type for the summarizeAndDisplayData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAndDisplayDataInputSchema = z.object({
  inventory: z.string().describe('The inventory list as a string.'),
  alerts: z.string().describe('The alerts as a string.'),
});
export type SummarizeAndDisplayDataInput = z.infer<typeof SummarizeAndDisplayDataInputSchema>;

const SummarizeAndDisplayDataOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the inventory and alerts, formatted for AR display.'),
});
export type SummarizeAndDisplayDataOutput = z.infer<typeof SummarizeAndDisplayDataOutputSchema>;

export async function summarizeAndDisplayData(input: SummarizeAndDisplayDataInput): Promise<SummarizeAndDisplayDataOutput> {
  return summarizeAndDisplayDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAndDisplayDataPrompt',
  input: {schema: SummarizeAndDisplayDataInputSchema},
  output: {schema: SummarizeAndDisplayDataOutputSchema},
  model: 'googleai/gemini-2.5-flash-preview',
  prompt: `You are an AI assistant that summarizes inventory and alerts for display in augmented reality.

  Summarize the following information in a concise and easy-to-understand format, suitable for displaying in AR. Prioritize the most important information and keep the summary brief.

  Inventory: {{{inventory}}}
  Alerts: {{{alerts}}}
  `,
});

const summarizeAndDisplayDataFlow = ai.defineFlow(
  {
    name: 'summarizeAndDisplayDataFlow',
    inputSchema: SummarizeAndDisplayDataInputSchema,
    outputSchema: SummarizeAndDisplayDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
