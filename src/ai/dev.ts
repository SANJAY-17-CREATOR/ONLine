import { config } from 'dotenv';
config();

import '@/ai/flows/presence-confidence-scoring.ts';
import '@/ai/flows/analyze-check-in-responses.ts';
import '@/ai/flows/generate-micro-question.ts';