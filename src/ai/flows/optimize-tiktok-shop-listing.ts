'use server';
/**
 * @fileOverview This file implements a Genkit flow for optimizing TikTok Shop listings.
 * It generates SEO-friendly descriptions, live stream scripts, relevant keywords, and bundle suggestions.
 *
 * - optimizeTikTokShopListing - A function that handles the TikTok Shop listing optimization process.
 * - OptimizeTikTokShopListingInput - The input type for the optimizeTikTokShopListing function.
 * - OptimizeTikTokShopListingOutput - The return type for the optimizeTikTokShopListing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeTikTokShopListingInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A detailed description of the product.'),
  targetAudience: z.string().describe('The primary target audience for this product.'),
  keyFeatures: z
    .array(z.string())
    .describe('A list of key features or benefits of the product.'),
  existingKeywords: z
    .array(z.string())
    .optional()
    .describe('Optional existing keywords associated with the product.'),
  language: z.string().optional().default('French').describe('The language in which the optimized content should be generated.'),
});
export type OptimizeTikTokShopListingInput = z.infer<
  typeof OptimizeTikTokShopListingInputSchema
>;

const OptimizeTikTokShopListingOutputSchema = z.object({
  seoDescription: z
    .string()
    .describe('An SEO-friendly product description for TikTok Shop.'),
  shortDescription: z
    .string()
    .describe('A very concise product description, suitable for quick display.'),
  liveStreamScript: z
    .string()
    .describe('A script for a short TikTok live stream segment promoting the product.'),
  keywords: z.array(z.string()).describe('A list of highly relevant keywords for product discoverability.'),
  bundleSuggestions: z
    .array(z.string())
    .describe('Suggestions for product bundles to increase average order value.'),
  fomoStatements: z
    .array(z.string())
    .describe('Fear Of Missing Out (FOMO) statements to encourage immediate purchase.'),
});
export type OptimizeTikTokShopListingOutput = z.infer<
  typeof OptimizeTikTokShopListingOutputSchema
>;

export async function optimizeTikTokShopListing(
  input: OptimizeTikTokShopListingInput
): Promise<OptimizeTikTokShopListingOutput> {
  return optimizeTikTokShopListingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeTikTokShopListingPrompt',
  input: {schema: OptimizeTikTokShopListingInputSchema},
  output: {schema: OptimizeTikTokShopListingOutputSchema},
  prompt: `You are an expert TikTok Shop marketer and copywriter.
Your task is to optimize a product listing for TikTok Shop based on the provided details.

IMPORTANT: Your entire response (descriptions, scripts, keywords, suggestions) MUST be written in {{{language}}}.

Generate an SEO-friendly product description, a very short product description, a live stream script, relevant keywords, product bundle suggestions, and FOMO statements.

Product Name: {{{productName}}}
Product Description: {{{productDescription}}}
Target Audience: {{{targetAudience}}}
Key Features: {{#each keyFeatures}}- {{{this}}}{{/each}}
{{#if existingKeywords}}Existing Keywords: {{#each existingKeywords}}- {{{this}}}{{/each}}{{/if}}

Focus on creating engaging, concise, and high-converting content suitable for the TikTok platform.`,
});

const optimizeTikTokShopListingFlow = ai.defineFlow(
  {
    name: 'optimizeTikTokShopListingFlow',
    inputSchema: OptimizeTikTokShopListingInputSchema,
    outputSchema: OptimizeTikTokShopListingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
