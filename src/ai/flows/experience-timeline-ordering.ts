'use server';

/**
 * @fileOverview Allows users to re-order and filter their experience timeline.
 *
 * - orderExperienceTimeline - A function to re-order and filter the experience timeline.
 * - OrderExperienceTimelineInput - The input type for the orderExperienceTimeline function.
 * - OrderExperienceTimelineOutput - The return type for the orderExperienceTimeline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExperienceSchema = z.object({
  title: z.string().describe('The title of the experience (e.g., Senior UI/UX Designer)'),
  company: z.string().describe('The company name (e.g., Ujao Technologies)'),
  startDate: z.string().describe('The start date of the experience (e.g., Mar 2023)'),
  endDate: z.string().describe('The end date of the experience (e.g., Present)'),
  description: z.string().describe('A brief description of the role and responsibilities'),
});

const OrderExperienceTimelineInputSchema = z.object({
  experiences: z.array(ExperienceSchema).describe('The list of experiences to order and filter'),
  keywords: z.string().describe('Keywords to prioritize in the ordering. Experiences with these keywords should be placed higher in the timeline.'),
});
export type OrderExperienceTimelineInput = z.infer<typeof OrderExperienceTimelineInputSchema>;

const OrderExperienceTimelineOutputSchema = z.array(ExperienceSchema);
export type OrderExperienceTimelineOutput = z.infer<typeof OrderExperienceTimelineOutputSchema>;

export async function orderExperienceTimeline(input: OrderExperienceTimelineInput): Promise<OrderExperienceTimelineOutput> {
  return orderExperienceTimelineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'orderExperienceTimelinePrompt',
  input: {
    schema: OrderExperienceTimelineInputSchema,
  },
  output: {
    schema: OrderExperienceTimelineOutputSchema,
  },
  prompt: `You are an expert career advisor, skilled at crafting compelling professional narratives.

  The user will provide you with a list of their experiences, and keywords. You will return a re-ordered list of experiences such that the experiences most relevant to the keywords are at the top.

  Here are the keywords: {{{keywords}}}

  Here are the experiences:
  {{#each experiences}}
  Title: {{{this.title}}}
  Company: {{{this.company}}}
  Start Date: {{{this.startDate}}}
  End Date: {{{this.endDate}}}
  Description: {{{this.description}}}
  {{/each}}

  Return the experiences in the ideal order, such that the most relevant experiences are first.
  Only return the experiences provided, do not add any new experiences.
  Do not include any descriptions or other text, just the list of experiences.
  `,
});

const orderExperienceTimelineFlow = ai.defineFlow(
  {
    name: 'orderExperienceTimelineFlow',
    inputSchema: OrderExperienceTimelineInputSchema,
    outputSchema: OrderExperienceTimelineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
