'use server';

/**
 * @fileOverview Flow for calculating student presence confidence score based on various activity signals.
 *
 * - calculatePresenceConfidenceScore - Calculates the presence confidence score for a student.
 * - PresenceConfidenceInput - The input type for the calculatePresenceConfidenceScore function.
 * - PresenceConfidenceOutput - The return type for the calculatePresenceConfidenceScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PresenceConfidenceInputSchema = z.object({
  cameraOnRatio: z
    .number()
    .min(0)
    .max(1)
    .describe(
      'The ratio of time the camera was on during the session (0 to 1).'
    ),
  tabFocusRatio: z
    .number()
    .min(0)
    .max(1)
    .describe(
      'The ratio of time the Meet tab was in focus (0 to 1). Applicable when camera is off.'
    ),
  clickChallengeSuccess: z
    .boolean()
    .describe('Whether the student successfully completed the click challenge.'),
  typingChallengeSuccess: z
    .boolean()
    .describe('Whether the student successfully completed the typing challenge.'),
  livenessCheckSuccess: z
    .boolean()
    .describe('Whether the student successfully passed the liveness check.'),
  ipAddressFlag: z
    .boolean()
    .describe('Whether the student shares an IP address with multiple accounts.'),
  frozenFramesFlag: z
    .boolean()
    .describe('Whether the student had frozen video frames.'),
  unusualActivityPatternFlag: z
    .boolean()
    .describe('Whether there was a suspicious pattern of camera off and inactivity.'),
  extensionInstalled: z
    .boolean()
    .describe('Whether the student has the browser extension installed.'),
  extensionActiveTabRatio: z
    .number()
    .min(0)
    .max(1)
    .optional()
    .describe(
      'If the extension is installed, the ratio of time the current tab has been active.'
    ),
});
export type PresenceConfidenceInput = z.infer<typeof PresenceConfidenceInputSchema>;

const PresenceConfidenceOutputSchema = z.object({
  confidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe('The calculated presence confidence score (0-100).'),
  needsReview: z
    .boolean()
    .describe(
      'Indicates if the student needs review based on confidence score and flags.'
    ),
  reasons: z.array(
      z.string().describe('Reasons for low score or needing review')
    )
});
export type PresenceConfidenceOutput = z.infer<typeof PresenceConfidenceOutputSchema>;

export async function calculatePresenceConfidenceScore(
  input: PresenceConfidenceInput
): Promise<PresenceConfidenceOutput> {
  return presenceConfidenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'presenceConfidencePrompt',
  input: {schema: PresenceConfidenceInputSchema},
  output: {schema: PresenceConfidenceOutputSchema},
  prompt: `You are an AI assistant designed to calculate a student's presence confidence score during an online class.

  Based on the provided activity signals, determine a presence confidence score (0-100) and whether the student's activity warrants a manual review.

  Here are the activity signals:
  - Camera On Ratio: {{cameraOnRatio}}
  - Tab Focus Ratio (camera off): {{tabFocusRatio}}
  - Click Challenge Success: {{clickChallengeSuccess}}
  - Typing Challenge Success: {{typingChallengeSuccess}}
  - Liveness Check Success: {{livenessCheckSuccess}}
  - IP Address Flag: {{ipAddressFlag}}
  - Frozen Frames Flag: {{frozenFramesFlag}}
  - Unusual Activity Pattern Flag: {{unusualActivityPatternFlag}}
  - Extension Installed: {{extensionInstalled}}
  - Extension Active Tab Ratio: {{extensionActiveTabRatio}}

  Scoring Rubric:
  - Base Score: Start with a base score of 70.
  - Camera On: If cameraOnRatio > 0.8, add 20 points.
  - Tab Focus (Camera Off): If cameraOnRatio is low and tabFocusRatio < 0.5, subtract 15 points.
  - Challenges: Add 5 points for each successful challenge, subtract 10 for each failure (if any challenge was given).
  - Flags: Subtract 20 points for each flag (IP, frozen frames, unusual activity).
  - Extension: If the browser extension is installed and extensionActiveTabRatio > 0.7, add 10 points, otherwise subtract 5.

  Review Criteria:
  - If the final confidence score is below 60, set needsReview to true.
  - If any of the flags are true, set needsReview to true.
  - If the student failed all challenges, set needsReview to true.

  Reasons for needing review should be descriptive, for example "Low camera on ratio", "Failed click challenge", or "Shared IP address".

  Output the confidence score, whether the student needs review, and the specific reasons to be as detailed as possible.
  Make sure the outputted JSON is valid.`, 
});

const presenceConfidenceFlow = ai.defineFlow(
  {
    name: 'presenceConfidenceFlow',
    inputSchema: PresenceConfidenceInputSchema,
    outputSchema: PresenceConfidenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
