'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating optimized TikTok scripts.
 *
 * - generateOptimizedTikTokScript - A function that generates a structured TikTok script based on a video idea.
 * - GenerateOptimizedTikTokScriptInput - The input type for the generateOptimizedTikTokScript function.
 * - GenerateOptimizedTikTokScriptOutput - The return type for the generateOptimizedTikTokScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedTikTokScriptInputSchema = z.object({
  videoIdea: z.string().describe('The core idea or topic for the TikTok video.'),
  language: z.string().optional().default('French').describe('The language in which the script should be generated.'),
});
export type GenerateOptimizedTikTokScriptInput = z.infer<typeof GenerateOptimizedTikTokScriptInputSchema>;

const GenerateOptimizedTikTokScriptOutputSchema = z.object({
  hook: z.string().describe('The engaging opening statement designed to immediately capture viewer attention.'),
  problem: z.string().describe('Clearly states the problem or pain point the target audience faces, related to the video idea.'),
  solution: z.string().describe('Presents the product, service, or idea as the ideal solution to the identified problem, stemming from the video idea.'),
  socialProof: z.string().describe('Provides evidence or testimonials to build trust and credibility, relevant to the video idea.'),
  callToAction: z.string().describe('A clear and concise instruction for the viewer to take a specific action (e.g., follow, link in bio, comment).'),
  nativeVersion: z.string().describe('A version of the script designed to feel organic and blend seamlessly with typical TikTok content, avoiding overt sales language.'),
  salesVersion: z.string().describe('A version of the script optimized for direct sales or promotion, with a clear focus on conversion.'),
  retentionAnalysis: z.string().describe('An AI-powered analysis of the script, highlighting elements that promote viewer retention and suggesting improvements.'),
});
export type GenerateOptimizedTikTokScriptOutput = z.infer<typeof GenerateOptimizedTikTokScriptOutputSchema>;

export async function generateOptimizedTikTokScript(input: GenerateOptimizedTikTokScriptInput): Promise<GenerateOptimizedTikTokScriptOutput> {
  return generateOptimizedTikTokScriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimizedTikTokScriptPrompt',
  input: {schema: GenerateOptimizedTikTokScriptInputSchema},
  output: {schema: GenerateOptimizedTikTokScriptOutputSchema},
  prompt: `You are an expert TikTok content strategist. Your goal is to generate a highly engaging and structured TikTok script based on the provided video idea.

IMPORTANT: Your entire response (all versions of the script and the analysis) MUST be written in {{{language}}}.

The script should include a clear hook, problem, solution, social proof, and a call to action. You need to provide two versions of the script: one that feels native to TikTok's organic content style, and another optimized for sales.

Finally, provide an AI-powered analysis focusing on viewer retention for the generated script, suggesting specific improvements.

Video Idea: {{{videoIdea}}}`,
});

const generateOptimizedTikTokScriptFlow = ai.defineFlow(
  {
    name: 'generateOptimizedTikTokScriptFlow',
    inputSchema: GenerateOptimizedTikTokScriptInputSchema,
    outputSchema: GenerateOptimizedTikTokScriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
