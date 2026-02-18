'use server';
/**
 * @fileOverview This file implements a Genkit flow to provide a personalized AI analysis of a TikTok account's performance.
 *
 * - getPersonalizedTikTokAIAnalysis - A function that triggers the AI analysis flow.
 * - GetPersonalizedTikTokAIAnalysisInput - The input type for the analysis function.
 * - GetPersonalizedTikTokAIAnalysisOutput - The return type for the analysis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetPersonalizedTikTokAIAnalysisInputSchema = z.object({
  followers: z.number().describe('The total number of followers on the TikTok account.'),
  engagementRate: z.number().describe('The engagement rate of the TikTok account, as a percentage (e.g., 5.2 for 5.2%).'),
  totalViews: z.number().describe('The total views on the TikTok account over a specific recent period (e.g., last 30 days).'),
  postingFrequency: z.string().describe('The typical posting frequency of the TikTok account (e.g., "5 times a week", "daily").'),
  topVideos: z.array(
    z.object({
      title: z.string().describe('Title or description of the top performing video.'),
      views: z.number().describe('Number of views for this video.'),
      likes: z.number().describe('Number of likes for this video.'),
      shares: z.number().describe('Number of shares for this video.'),
      comments: z.number().describe('Number of comments for this video.'),
      url: z.string().url().describe('URL to the top performing video.'),
    })
  ).describe('A list of the account\'s top performing videos, including their metrics.'),
  bestPostingTimes: z.array(z.string()).describe('A list of recommended optimal posting times (e.g., "Monday 7 PM", "Tuesday 10 AM").'),
});
export type GetPersonalizedTikTokAIAnalysisInput = z.infer<typeof GetPersonalizedTikTokAIAnalysisInputSchema>;

const GetPersonalizedTikTokAIAnalysisOutputSchema = z.object({
  summary: z.string().describe('A concise overall summary of the TikTok account\'s performance.'),
  strengths: z.array(z.string()).describe('Key strengths identified in the account\'s performance.'),
  areasForImprovement: z.array(z.string()).describe('Specific areas where the account can improve.'),
  recommendations: z.array(z.string()).describe('Actionable recommendations to enhance account performance.'),
  engagementAnalysis: z.object({
    rateComment: z.string().describe('Commentary on the current engagement rate.'),
    tips: z.array(z.string()).describe('Tips to improve engagement.'),
  }).describe('Detailed analysis of the account\'s engagement.'),
  contentAnalysis: z.object({
    topVideoInsights: z.string().describe('Insights derived from the top performing videos (e.g., common themes, successful formats).'),
    contentSuggestions: z.array(z.string()).describe('Suggestions for future content based on past performance and current trends.'),
  }).describe('Detailed analysis of the account\'s content strategy.'),
  postingStrategyAnalysis: z.object({
    frequencyComment: z.string().describe('Commentary on the current posting frequency and its impact.'),
    timeComment: z.string().describe('Commentary on the best posting times and how well they are being utilized.'),
    strategyTips: z.array(z.string()).describe('Tips for optimizing posting schedule and frequency.'),
  }).describe('Detailed analysis of the account\'s posting schedule and frequency.'),
});
export type GetPersonalizedTikTokAIAnalysisOutput = z.infer<typeof GetPersonalizedTikTokAIAnalysisOutputSchema>;

export async function getPersonalizedTikTokAIAnalysis(input: GetPersonalizedTikTokAIAnalysisInput): Promise<GetPersonalizedTikTokAIAnalysisOutput> {
  return getPersonalizedTikTokAIAnalysisFlow(input);
}

const personalizedTikTokAnalysisPrompt = ai.definePrompt({
  name: 'personalizedTikTokAnalysisPrompt',
  input: { schema: GetPersonalizedTikTokAIAnalysisInputSchema },
  output: { schema: GetPersonalizedTikTokAIAnalysisOutputSchema },
  prompt: `You are an expert TikTok strategist and data analyst specializing in helping creators and sellers optimize their presence. Your task is to provide a comprehensive, personalized AI analysis of the user's TikTok account performance.

Analyze the provided data to identify clear strengths, specific areas for improvement, and concrete, actionable recommendations. The analysis should be structured according to the output schema provided, using your expertise to interpret the metrics and suggest strategies.

TikTok Account Data:
- Followers: {{{followers}}}
- Engagement Rate: {{{engagementRate}}}%
- Total Views (recent period): {{{totalViews}}}
- Posting Frequency: {{{postingFrequency}}}
- Top Videos (up to 5 to keep it concise, sorted by views):
  {{#each topVideos}}
  - Title: "{{{this.title}}}", Views: {{{this.views}}}, Likes: {{{this.likes}}}, Shares: {{{this.shares}}}, Comments: {{{this.comments}}}, URL: {{{this.url}}}
  {{/each}}
- Best Posting Times: {{{bestPostingTimes}}}

Based on this data, provide a structured analysis to help the user understand their strengths and identify areas for improvement. Be constructive, detailed, and focus on practical advice.`,
});

const getPersonalizedTikTokAIAnalysisFlow = ai.defineFlow(
  {
    name: 'getPersonalizedTikTokAIAnalysisFlow',
    inputSchema: GetPersonalizedTikTokAIAnalysisInputSchema,
    outputSchema: GetPersonalizedTikTokAIAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedTikTokAnalysisPrompt(input);
    return output!;
  }
);
