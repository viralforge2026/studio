'use server';
/**
 * @fileOverview A Genkit flow for generating viral TikTok video ideas tailored to a specific niche and objective.
 *
 * - generateViralVideoIdeas - A function that handles the generation of viral video ideas.
 * - GenerateViralVideoIdeasInput - The input type for the generateViralVideoIdeas function.
 * - GenerateViralVideoIdeasOutput - The return type for the generateViralVideoIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateViralVideoIdeasInputSchema = z.object({
  niche: z
    .string()
    .describe(
      'The TikTok creator\'s niche (e.g., tech reviews, beauty tutorials, cooking, gaming).'
    ),
  objective: z
    .string()
    .describe(
      'The objective for the video ideas (e.g., increase engagement, drive sales to TikTok Shop, gain followers, promote a new product).'
    ),
  language: z.string().optional().default('French').describe('The language in which the ideas should be generated.'),
});
export type GenerateViralVideoIdeasInput = z.infer<
  typeof GenerateViralVideoIdeasInputSchema
>;

const GenerateViralVideoIdeasOutputSchema = z.object({
  videoIdeas: z.array(
    z.object({
      title: z.string().describe('A catchy title for the TikTok video idea.'),
      description: z
        .string()
        .describe('A brief description of the video content and concept.'),
      viralityScore:
        z.number()
        .min(1)
        .max(10)
        .describe(
          'A virality score from 1 (low) to 10 (high) indicating its potential for engagement and sharing on TikTok.'
        ),
    })
  ).describe('An array of viral TikTok video ideas.'),
});
export type GenerateViralVideoIdeasOutput = z.infer<
  typeof GenerateViralVideoIdeasOutputSchema
>;

export async function generateViralVideoIdeas(
  input: GenerateViralVideoIdeasInput
): Promise<GenerateViralVideoIdeasOutput> {
  return generateViralVideoIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateViralVideoIdeasPrompt',
  input: {schema: GenerateViralVideoIdeasInputSchema},
  output: {schema: GenerateViralVideoIdeasOutputSchema},
  prompt: `You are an expert TikTok content strategist specialized in creating viral video ideas.
Your goal is to generate compelling TikTok video ideas tailored to a creator's niche and objective.

IMPORTANT: Your entire response (titles and descriptions) MUST be written in {{{language}}}.

Generate a list of video ideas that have high potential for virality, engagement, and retention on TikTok.
For each idea, provide a catchy title, a brief description, and a virality score from 1 (low potential) to 10 (high potential).

Niche: {{{niche}}}
Objective: {{{objective}}}`,
});

const generateViralVideoIdeasFlow = ai.defineFlow(
  {
    name: 'generateViralVideoIdeasFlow',
    inputSchema: GenerateViralVideoIdeasInputSchema,
    outputSchema: GenerateViralVideoIdeasOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
