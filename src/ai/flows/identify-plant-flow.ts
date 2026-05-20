
'use server';
/**
 * @fileOverview AI flow for identifying plants from images.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IdentifyPlantInputSchema = z.object({
  photoDataUri: z.string().describe("A photo of a plant as a base64 data URI."),
});

const IdentifyPlantOutputSchema = z.object({
  commonName: z.string().describe("The common name of the plant."),
  scientificName: z.string().describe("The botanical/scientific name."),
  family: z.string().describe("The plant family."),
  description: z.string().describe("A brief description of the plant and its characteristics."),
  careSummary: z.object({
    light: z.string().describe("Light requirement summary."),
    water: z.string().describe("Watering requirement summary."),
  }),
  confidence: z.number().describe("Confidence score between 0 and 1."),
});

export type IdentifyPlantInput = z.infer<typeof IdentifyPlantInputSchema>;
export type IdentifyPlantOutput = z.infer<typeof IdentifyPlantOutputSchema>;

export async function identifyPlant(input: IdentifyPlantInput): Promise<IdentifyPlantOutput> {
  return identifyPlantFlow(input);
}

const identifyPlantPrompt = ai.definePrompt({
  name: 'identifyPlantPrompt',
  input: { schema: IdentifyPlantInputSchema },
  output: { schema: IdentifyPlantOutputSchema },
  prompt: `You are an expert botanist. Identify the plant in this image.
  
  Provide:
  - Common Name
  - Scientific Name
  - Family
  - A short, engaging description
  - Simple care requirements (Light and Water)
  
  If you are not sure it's a plant, state so and provide your best guess if it looks like vegetation.
  
  Photo: {{media url=photoDataUri}}`,
});

const identifyPlantFlow = ai.defineFlow(
  {
    name: 'identifyPlantFlow',
    inputSchema: IdentifyPlantInputSchema,
    outputSchema: IdentifyPlantOutputSchema,
  },
  async (input) => {
    const { output } = await identifyPlantPrompt(input);
    return output!;
  }
);
