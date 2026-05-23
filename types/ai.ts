import type { Severity } from "@/types/database";

export type EntryAnalysis = {
  summary: string;
  tags: string[];
  issueType: string;
  suggestions: string[];
};

export type EmergencyAnalysis = {
  probableRootCause: string;
  confidenceScore: number;
  debuggingSteps: string[];
  possibleFixes: string[];
  relatedIssueSuggestions: string[];
};

export type DashboardMetrics = {
  stabilityScore: number;
  debuggingStreak: number;
  chaosMeter: number;
  commonBugType: string;
  weeklyInsight: string;
  severityMix: Record<Severity, number>;
};
