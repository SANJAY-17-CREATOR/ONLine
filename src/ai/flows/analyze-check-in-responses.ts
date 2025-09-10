'use server';

/**
 * @fileOverview Analyzes student responses to check-in prompts to identify suspicious or nonsensical answers.
 *
 * - analyzeCheckInResponses - A function that analyzes student responses.
 * - AnalyzeCheckInResponsesInput - The input type for the analyzeCheckInResponses function.
 * - AnalyzeCheckInResponsesOutput - The return type for the analyzeCheckInResponses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCheckInResponsesInputSchema = z.object({
  question: z.string().describe('The check-in question asked to the student.'),
  response: z.string().describe('The student response to the check-in question.'),
});
export type AnalyzeCheckInResponsesInput = z.infer<typeof AnalyzeCheckInResponsesInputSchema>;

const AnalyzeCheckInResponsesOutputSchema = z.object({
  isSuspicious: z
    .boolean()
    .describe(
      'Whether the response is suspicious or nonsensical, indicating a possible attempt to circumvent the attendance monitoring system.'
    ),
  reason: z
    .string()
    .describe('The reason why the response is considered suspicious or nonsensical.'),
});
export type AnalyzeCheckInResponsesOutput = z.infer<typeof AnalyzeCheckInResponsesOutputSchema>;

export async function analyzeCheckInResponses(
  input: AnalyzeCheckInResponsesInput
): Promise<AnalyzeCheckInResponsesOutput> {
  return analyzeCheckInResponsesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCheckInResponsesPrompt',
  input: {schema: AnalyzeCheckInResponsesInputSchema},
  output: {schema: AnalyzeCheckInResponsesOutputSchema},
  prompt: `You are an AI assistant that analyzes student responses to check-in prompts and identifies suspicious or nonsensical answers.

  Determine if the student's response to the question is suspicious. A response is suspicious if it does not answer the question, is nonsensical, or contains gibberish.

  Question: {{{question}}}
  Response: {{{response}}}

  Based on your analysis, set the isSuspicious field to true if the response is suspicious, and provide a reason in the reason field.
  If the response is not suspicious, set isSuspicious to false and provide a reason why it is not suspicious.
`,
});

const analyzeCheckInResponsesFlow = ai.defineFlow(
  {
    name: 'analyzeCheckInResponsesFlow',
    inputSchema: AnalyzeCheckInResponsesInputSchema,
    outputSchema: AnalyzeCheckInResponsesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
