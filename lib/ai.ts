import { groq } from "@ai-sdk/groq";
import { generateObject, streamObject } from "ai";
import { z } from "zod";

import type { EmergencyAnalysis, EntryAnalysis } from "@/types/ai";

const entryAnalysisSchema = z.object({
  summary: z.string().min(1),
  tags: z.array(z.string()).min(2).max(8),
  issueType: z.string().min(1),
  suggestions: z.array(z.string()).min(2).max(6),
});

const emergencySchema = z.object({
  probableRootCause: z.string().min(1),
  confidenceScore: z.number().min(0).max(100),
  debuggingSteps: z.array(z.string()).min(3).max(8),
  possibleFixes: z.array(z.string()).min(2).max(8),
  relatedIssueSuggestions: z.array(z.string()).min(1).max(5),
});

function hasGroqKey() {
  return Boolean(process.env.GROQ_API_KEY);
}

export async function analyzeEntry(input: {
  title: string;
  description: string;
  codeBlock?: string | null;
  fixSummary?: string | null;
}): Promise<EntryAnalysis> {
  if (!hasGroqKey()) {
    return fallbackEntryAnalysis(input);
  }

  try {
    const { object } = await generateObject({
      model: groq("llama-3.3-70b-versatile"),
      schema: entryAnalysisSchema,
      prompt: `You are DevVault AI, a concise senior debugging assistant.
Analyze this developer memory entry and return accurate structured metadata.

Title: ${input.title}
Description: ${input.description}
Code or logs:
${input.codeBlock || "None"}
Fix summary:
${input.fixSummary || "None"}`,
    });

    return object;
  } catch {
    return fallbackEntryAnalysis(input);
  }
}

export async function analyzeEmergency(input: string): Promise<EmergencyAnalysis> {
  if (!hasGroqKey()) {
    return fallbackEmergencyAnalysis(input);
  }

  try {
    const { object } = await generateObject({
      model: groq("llama-3.3-70b-versatile"),
      schema: emergencySchema,
      prompt: `You are DevVault AI in emergency debugging mode.
Analyze this stack trace, log, or console error. Be specific, practical, and honest about uncertainty.

Input:
${input}`,
    });

    return object;
  } catch {
    return fallbackEmergencyAnalysis(input);
  }
}

export function streamEmergencyAnalysis(input: string) {
  if (!hasGroqKey()) return null;

  return streamObject({
    model: groq("llama-3.3-70b-versatile"),
    schema: emergencySchema,
    prompt: `You are DevVault AI in emergency debugging mode.
Analyze this stack trace, log, or console error. Return structured debugging intelligence.

Input:
${input}`,
  });
}

function fallbackEntryAnalysis(input: {
  title: string;
  description: string;
  codeBlock?: string | null;
}): EntryAnalysis {
  const text = `${input.title} ${input.description} ${input.codeBlock || ""}`.toLowerCase();
  const tags = [
    text.includes("auth") ? "auth" : null,
    text.includes("deploy") || text.includes("vercel") ? "deployment" : null,
    text.includes("database") || text.includes("sql") ? "database" : null,
    text.includes("type") || text.includes("typescript") ? "typescript" : null,
    "debugging",
    "memory",
  ].filter(Boolean) as string[];

  return {
    summary: input.description.slice(0, 180) || "Captured developer debugging memory.",
    tags: Array.from(new Set(tags)).slice(0, 6),
    issueType: text.includes("auth")
      ? "Authentication"
      : text.includes("deploy")
        ? "Deployment"
        : text.includes("database")
          ? "Database"
          : "Runtime",
    suggestions: [
      "Preserve the exact error message and reproduction path.",
      "Add a regression check once the fix is confirmed.",
      "Link related entries so recurring failure patterns are easier to spot.",
    ],
  };
}

function fallbackEmergencyAnalysis(input: string): EmergencyAnalysis {
  const text = input.toLowerCase();
  const auth = text.includes("auth") || text.includes("jwt") || text.includes("session");
  const build = text.includes("build") || text.includes("module not found") || text.includes("typescript");

  return {
    probableRootCause: auth
      ? "The failure appears related to session, callback, or token handling."
      : build
        ? "The failure appears related to a missing import, type mismatch, or build-time configuration issue."
        : "The logs point to a runtime integration issue. Start by isolating the first thrown error and its caller.",
    confidenceScore: input.trim().length > 120 ? 68 : 45,
    debuggingSteps: [
      "Identify the first error in the stack trace before secondary failures cascade.",
      "Reproduce with the smallest input or route that triggers the failure.",
      "Check environment variables and runtime assumptions for that code path.",
      "Add a targeted assertion or log around the boundary that receives external data.",
    ],
    possibleFixes: [
      "Validate required configuration before executing the failing branch.",
      "Guard nullable external responses and return a typed error state.",
      "Add a regression test or smoke check for the failing workflow.",
    ],
    relatedIssueSuggestions: [
      "Search saved entries for matching error names, route names, package names, and environment variable keys.",
    ],
  };
}
