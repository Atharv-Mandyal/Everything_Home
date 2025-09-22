'use server';

/**
 * @fileOverview An AI agent that suggests related or missing items based on the current inventory.
 *
 * - suggestMissingItems - A function that suggests related or missing items based on the current inventory.
 * - SuggestMissingItemsInput - The input type for the suggestMissingItems function.
 * - SuggestMissingItemsOutput - The return type for the suggestMissingItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMissingItemsInputSchema = z.object({
  inventory: z
    .string()
    .describe('The current inventory of items, as a comma separated string.'),
});
export type SuggestMissingItemsInput = z.infer<typeof SuggestMissingItemsInputSchema>;

const SuggestMissingItemsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of suggested items related to the current inventory.'),
});
export type SuggestMissingItemsOutput = z.infer<typeof SuggestMissingItemsOutputSchema>;

export async function suggestMissingItems(input: SuggestMissingItemsInput): Promise<SuggestMissingItemsOutput> {
  return suggestMissingItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMissingItemsPrompt',
  input: {schema: SuggestMissingItemsInputSchema},
  output: {schema: SuggestMissingItemsOutputSchema},
  model: 'googleai/gemini-2.5-flash-preview',
  prompt: `You are a helpful assistant designed to suggest related or missing items based on a user's current inventory.

  Given the following inventory, suggest items that the user might want to add to their list. Respond as a comma separated list of items.

  Inventory: {{{inventory}}}
  `,
});

const suggestMissingItemsFlow = ai.defineFlow(
  {
    name: 'suggestMissingItemsFlow',
    inputSchema: SuggestMissingItemsInputSchema,
    outputSchema: SuggestMissingItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
