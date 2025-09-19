'use server';

/**
 * @fileOverview Generates a summary of the technologies used by the user.
 *
 * - generateSkillsSummary - A function that generates a summary of the technologies used.
 * - SkillsSectionSummaryInput - The input type for the generateSkillsSummary function.
 * - SkillsSectionSummaryOutput - The return type for the generateSkillsSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillsSectionSummaryInputSchema = z.object({
  skills: z
    .string()
    .describe('A list of skills, such as: HTML, CSS, JavaScript, React, etc.'),
});
export type SkillsSectionSummaryInput = z.infer<typeof SkillsSectionSummaryInputSchema>;

const SkillsSectionSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summary of the technologies used by the user.'),
});
export type SkillsSectionSummaryOutput = z.infer<typeof SkillsSectionSummaryOutputSchema>;

export async function generateSkillsSummary(input: SkillsSectionSummaryInput): Promise<SkillsSectionSummaryOutput> {
  return skillsSectionSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillsSectionSummaryPrompt',
  input: {schema: SkillsSectionSummaryInputSchema},
  output: {schema: SkillsSectionSummaryOutputSchema},
  prompt: `You are an expert at creating professional summaries.

  Given the following skills, create a short summary highlighting the user's expertise.  Focus on the breadth and depth of the technologies they are familiar with, but do not include every single skill.

Skills: {{{skills}}}`,
});

const skillsSectionSummaryFlow = ai.defineFlow(
  {
    name: 'skillsSectionSummaryFlow',
    inputSchema: SkillsSectionSummaryInputSchema,
    outputSchema: SkillsSectionSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
