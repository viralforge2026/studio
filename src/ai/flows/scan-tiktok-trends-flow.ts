'use server';
/**
 * @fileOverview A Genkit flow for scanning TikTok trends and providing personalized recommendations.
 *
 * - scanTikTokTrends - A function that initiates the TikTok trend scanning process.
 * - ScanTikTokTrendsInput - The input type for the scanTikTokTrends function.
 * - ScanTikTokTrendsOutput - The return type for the scanTikTokTrends function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ScanTikTokTrendsInputSchema = z.object({
  niche: z.string().describe("The user's TikTok niche (e.g., 'cooking', 'fashion', 'gaming')."),
  preferences: z
    .string()
    .describe("The user's content preferences or specific topics they are interested in."),
  language: z.string().optional().default('French').describe('The language in which the recommendations should be generated.'),
  accountData: z
    .object({
      followers: z.number().optional().describe('Number of followers on TikTok.'),
      engagementRate: z.number().optional().describe('Engagement rate of the TikTok account.'),
      totalViews: z.number().optional().describe('Total views across all TikTok videos.'),
      postingFrequency: z.string().optional().describe('Frequency of posting (e.g., "daily", "3 times a week").'),
      topVideos: z.array(z.string()).optional().describe('Titles or themes of the user\'s top-performing videos.'),
      optimalPostingHours: z.array(z.string()).optional().describe('Optimal hours for posting to TikTok.'),
    })
    .optional()
    .describe('Optional TikTok account data for personalized recommendations.'),
});
export type ScanTikTokTrendsInput = z.infer<typeof ScanTikTokTrendsInputSchema>;

const ScanTikTokTrendsOutputSchema = z.object({
  trendingHashtags: z
    .array(z.string())
    .describe('A list of currently trending TikTok hashtags relevant to the user.'),
  trendingSounds: z
    .array(
      z.object({
        name: z.string().describe('The name of the trending sound.'),
        trendScore: z.number().min(0).max(100).describe('A score indicating the current popularity or virality of the sound (0-100).'),
      })
    )
    .describe('A list of currently trending TikTok sounds with their trend scores.'),
  personalizedRecommendations: z
    .array(z.string())
    .describe(
      'Personalized content recommendations based on the identified trends, user niche, and preferences.'
    ),
});
export type ScanTikTokTrendsOutput = z.infer<typeof ScanTikTokTrendsOutputSchema>;

export async function scanTikTokTrends(
  input: ScanTikTokTrendsInput
): Promise<ScanTikTokTrendsOutput> {
  return scanTikTokTrendsFlow(input);
}

const scanTikTokTrendsPrompt = ai.definePrompt({
  name: 'scanTikTokTrendsPrompt',
  input: { schema: ScanTikTokTrendsInputSchema },
  output: { schema: ScanTikTokTrendsOutputSchema },
  prompt: `You are an expert TikTok trend analyst for ViralForge. Your goal is to help TikTok creators by identifying current trends and providing personalized content recommendations.

IMPORTANT: Your entire response (hashtags, sound names, and recommendations) MUST be written in {{{language}}}.

Analyze the provided user information:
User Niche: {{{niche}}}
User Preferences: {{{preferences}}}
{{#if accountData}}
User TikTok Account Data:
  Followers: {{{accountData.followers}}}
  Engagement Rate: {{{accountData.engagementRate}}}%
  Total Views: {{{accountData.totalViews}}}
  Posting Frequency: {{{accountData.postingFrequency}}}
  Top Videos: {{#each accountData.topVideos}}- {{{this}}}
  {{/each}}
  Optimal Posting Hours: {{#each accountData.optimalPostingHours}}- {{{this}}}
  {{/each}}
{{/if}}

Based on this information, identify currently trending TikTok hashtags and sounds. Then, generate personalized content recommendations that align with the user's niche and preferences, leveraging these trends.

Provide your response in a structured JSON format as described by the output schema.`,
});

const scanTikTokTrendsFlow = ai.defineFlow(
  {
    name: 'scanTikTokTrendsFlow',
    inputSchema: ScanTikTokTrendsInputSchema,
    outputSchema: ScanTikTokTrendsOutputSchema,
  },
  async (input) => {
    const { output } = await scanTikTokTrendsPrompt(input);
    return output!;
  }
);
