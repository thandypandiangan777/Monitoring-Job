'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating an AI-powered executive summary of equipment status based on technician notes.
 *
 * - generateAIMaintenanceSummary - A function that orchestrates the AI summary generation process.
 * - AIMaintenanceSummaryInput - The input type for the generateAIMaintenanceSummary function.
 * - AIMaintenanceSummaryOutput - The return type for the generateAIMaintenanceSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIMaintenanceSummaryInputSchema = z.object({
  technicianNotes: z
    .string()
    .describe(
      'Detailed notes provided by the technician regarding equipment inspection and maintenance activities.'
    ),
});
export type AIMaintenanceSummaryInput = z.infer<
  typeof AIMaintenanceSummaryInputSchema
>;

const AIMaintenanceSummaryOutputSchema = z.object({
  executiveSummary: z
    .string()
    .describe(
      'A concise executive summary of the equipment status, highlighting any identified issues or good health, suitable for a non-technical administrator.'
    ),
});
export type AIMaintenanceSummaryOutput = z.infer<
  typeof AIMaintenanceSummaryOutputSchema
>;

export async function generateAIMaintenanceSummary(
  input: AIMaintenanceSummaryInput
): Promise<AIMaintenanceSummaryOutput> {
  return aiMaintenanceSummaryFlow(input);
}

const aiMaintenanceSummaryPrompt = ai.definePrompt({
  name: 'aiMaintenanceSummaryPrompt',
  input: { schema: AIMaintenanceSummaryInputSchema },
  output: { schema: AIMaintenanceSummaryOutputSchema },
  prompt: `You are an AI Maintenance Analyst. Your task is to review technician notes and generate a concise executive summary of the equipment's current status. The summary should be suitable for a non-technical administrator, focusing on overall health and highlighting any critical or potential issues. If the equipment is in good working order, clearly state this.

Technician Notes:
{{{technicianNotes}}}`,
});

const aiMaintenanceSummaryFlow = ai.defineFlow(
  {
    name: 'aiMaintenanceSummaryFlow',
    inputSchema: AIMaintenanceSummaryInputSchema,
    outputSchema: AIMaintenanceSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await aiMaintenanceSummaryPrompt(input);
    return output!;
  }
);
