'use server';
/**
 * @fileOverview An AI agent that provides tailored plant care recommendations.
 *
 * - intelligentPlantCareRecommendations - A function that handles the plant care recommendation process.
 * - IntelligentPlantCareInput - The input type for the intelligentPlantCareRecommendations function.
 * - IntelligentPlantCareOutput - The return type for the intelligentPlantCareRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentPlantCareInputSchema = z.object({
  plantName: z
    .string()
    .describe('The name of the plant species for which to generate care recommendations.'),
});
export type IntelligentPlantCareInput = z.infer<typeof IntelligentPlantCareInputSchema>;

const IntelligentPlantCareOutputSchema = z.object({
  watering: z
    .string()
    .describe('Detailed watering recommendations for the plant, including frequency and amount.'),
  light: z
    .string()
    .describe('Detailed light requirements for the plant, including intensity and duration.'),
  soil: z
    .string()
    .describe('Detailed soil type and nutrient recommendations for the plant.'),
  additionalTips: z
    .string()
    .describe('Any additional tips for optimal growth and health of the plant.'),
});
export type IntelligentPlantCareOutput = z.infer<typeof IntelligentPlantCareOutputSchema>;

export async function intelligentPlantCareRecommendations(
  input: IntelligentPlantCareInput
): Promise<IntelligentPlantCareOutput> {
  return intelligentPlantCareFlow(input);
}

const intelligentPlantCarePrompt = ai.definePrompt({
  name: 'intelligentPlantCarePrompt',
  input: {schema: IntelligentPlantCareInputSchema},
  output: {schema: IntelligentPlantCareOutputSchema},
  prompt: `You are an expert botanist and horticulturalist, specialized in providing detailed and tailored plant care recommendations.

Provide comprehensive care recommendations for the plant species named '{{{plantName}}}'.
Your recommendations should cover the following aspects:
- Watering: Frequency, amount, and any specific techniques.
- Light: Ideal light intensity, duration, and exposure.
- Soil: Preferred soil type, pH, and nutrient requirements.
- Additional Tips: Any other important advice for optimal growth, common issues to watch out for, or special considerations.

Ensure the recommendations are clear, practical, and easy to understand for a plant owner.`,
});

const intelligentPlantCareFlow = ai.defineFlow(
  {
    name: 'intelligentPlantCareFlow',
    inputSchema: IntelligentPlantCareInputSchema,
    outputSchema: IntelligentPlantCareOutputSchema,
  },
  async input => {
    const {output} = await intelligentPlantCarePrompt(input);
    return output!;
  }
);
