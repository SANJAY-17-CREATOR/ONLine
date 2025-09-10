'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating short, relevant micro-questions for student check-ins.
 *
 * The flow takes a topic as input and returns a short question related to that topic.
 * @interface GenerateMicroQuestionInput - Input schema for the generateMicroQuestion function.
 * @interface GenerateMicroQuestionOutput - Output schema for the generateMicroQuestion function.
 * @function generateMicroQuestion - The exported function that calls the Genkit flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMicroQuestionInputSchema = z.object({
  topic: z
    .string() /* The topic for which to generate a micro-question */
    .describe('The topic for which to generate a micro-question.'),
});
export type GenerateMicroQuestionInput = z.infer<
  typeof GenerateMicroQuestionInputSchema
>;

const GenerateMicroQuestionOutputSchema = z.object({
  question: z
    .string() /* The generated micro-question */
    .describe('The generated micro-question.'),
});
export type GenerateMicroQuestionOutput = z.infer<
  typeof GenerateMicroQuestionOutputSchema
>;

/**
 * Generates a short micro-question for a given topic.
 * @param input - The input containing the topic.
 * @returns The output containing the generated question.
 */
export async function generateMicroQuestion(
  input: GenerateMicroQuestionInput
): Promise<GenerateMicroQuestionOutput> {
  return generateMicroQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMicroQuestionPrompt',
  input: {schema: GenerateMicroQuestionInputSchema},
  output: {schema: GenerateMicroQuestionOutputSchema},
  prompt: `You are a teacher who needs to ask a student a micro question to ensure they are paying attention. The question needs to be very short (1-3 words).

  Topic: {{{topic}}}
  Question:`,
});

const generateMicroQuestionFlow = ai.defineFlow(
  {
    name: 'generateMicroQuestionFlow',
    inputSchema: GenerateMicroQuestionInputSchema,
    outputSchema: GenerateMicroQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
