

/**
 * @fileOverview Genkit AI configuration.
 * Ensures proper setup for Google Genkit AI integration
 * in both development and production environments.
 */

import { genkit } from "genkit";
import { googleAI } from "@genkit-ai/googleai";
import { logger } from "genkit/logging";

const isDev = process.env.NODE_ENV === "development";

// Environment-based logging
logger.info(`Genkit initialized in ${isDev ? "development" : "production"} mode`);

// Configure Genkit AI
export const ai = genkit({
  plugins: [
    googleAI({
      apiKey:
        process.env.GOOGLE_AI_API_KEY ||
        process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY,
    }),
  ],
  // ✅ REMOVED: enableTracingAndMetrics (not supported in current Genkit version)
});
