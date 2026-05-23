import type { DashboardMetrics } from "@/types/ai";
import type { DevVaultEntry } from "@/types/database";

export const demoEntries: DevVaultEntry[] = [
  {
    id: "demo-auth-loop",
    user_id: "demo",
    project_id: "demo-project",
    title: "Supabase OAuth redirect loop after deploy",
    project_name: "DevVault AI",
    description:
      "GitHub login returned to production but middleware kept redirecting back to /login.",
    entry_type: "bug_report",
    severity: "high",
    code_block: "NEXT_PUBLIC_SITE_URL was still set to the preview URL in Supabase auth settings.",
    fix_summary: "Updated Supabase callback URLs and redeployed with the production origin.",
    tags: ["auth", "supabase", "vercel", "oauth"],
    ai_summary: "OAuth callback configuration caused a production-only redirect loop.",
    ai_issue_type: "Authentication",
    ai_suggestions: [
      "Keep production and preview callback URLs in Supabase.",
      "Log the resolved redirect target during OAuth callback handling.",
    ],
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: "demo-build-type",
    user_id: "demo",
    project_id: "demo-project",
    title: "Next build failed on nullable AI suggestions",
    project_name: "Debug Console",
    description: "The timeline card expected string[] but Supabase returned null for older rows.",
    entry_type: "fix_note",
    severity: "medium",
    code_block: "entry.ai_suggestions?.map(...)",
    fix_summary: "Added a default empty array and updated the schema default.",
    tags: ["typescript", "nextjs", "database"],
    ai_summary: "A nullable database field was not normalized before rendering.",
    ai_issue_type: "Type Safety",
    ai_suggestions: ["Normalize nullable DB fields at the boundary.", "Add seed data for legacy rows."],
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
  },
];

export const demoMetrics: DashboardMetrics = {
  stabilityScore: 82,
  debuggingStreak: 6,
  chaosMeter: 61,
  commonBugType: "Authentication",
  weeklyInsight: "Auth and deploy bugs are clustering around environment-specific callbacks.",
  severityMix: {
    low: 3,
    medium: 5,
    high: 2,
    critical: 1,
  },
};

export function calculateMetrics(entries: DevVaultEntry[]): DashboardMetrics {
  if (entries.length === 0) return demoMetrics;

  const severityWeights = { low: 4, medium: 8, high: 15, critical: 24 };
  const totalChaos = entries.reduce((sum, entry) => sum + severityWeights[entry.severity], 0);
  const chaosMeter = Math.min(96, Math.max(18, Math.round(totalChaos / entries.length + entries.length * 4)));
  const issueCounts = entries.reduce<Record<string, number>>((acc, entry) => {
    const key = entry.ai_issue_type || entry.entry_type.replaceAll("_", " ");
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const commonBugType =
    Object.entries(issueCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Runtime";

  return {
    stabilityScore: Math.max(8, 100 - chaosMeter),
    debuggingStreak: Math.min(14, Math.max(1, entries.length)),
    chaosMeter,
    commonBugType,
    weeklyInsight:
      entries.length > 3
        ? `You saved ${entries.length} fixes. ${commonBugType} is the most repeated failure pattern.`
        : "The vault needs a few more entries before trends become reliable.",
    severityMix: {
      low: entries.filter((entry) => entry.severity === "low").length,
      medium: entries.filter((entry) => entry.severity === "medium").length,
      high: entries.filter((entry) => entry.severity === "high").length,
      critical: entries.filter((entry) => entry.severity === "critical").length,
    },
  };
}
