import { Brain, Clock, Repeat, Target, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateMetrics } from "@/lib/demo-data";
import type { DevVaultEntry } from "@/types/database";

export function InsightsView({ entries }: { entries: DevVaultEntry[] }) {
  const metrics = calculateMetrics(entries);
  const authCount = entries.filter((entry) =>
    `${entry.title} ${entry.description} ${entry.tags?.join(" ")}`.toLowerCase().includes("auth"),
  ).length;
  const timeLost = Math.max(2, entries.length * 1.7 + metrics.chaosMeter / 15).toFixed(1);

  const cards = [
    {
      icon: Repeat,
      title: "Recurring issue analysis",
      body:
        authCount >= 2
          ? `You have recreated the same auth bug ${authCount} times this month.`
          : `${metrics.commonBugType} is currently the strongest repeated signal.`,
    },
    {
      icon: TrendingUp,
      title: "Debugging trends",
      body: `Chaos is at ${metrics.chaosMeter}%. Recent entries suggest ${metrics.commonBugType.toLowerCase()} deserves a regression checklist.`,
    },
    {
      icon: Clock,
      title: "Estimated time lost",
      body: `${timeLost} engineering hours are likely tied to repeated diagnosis and context rebuilding.`,
    },
    {
      icon: Target,
      title: "Learning recommendation",
      body: "Convert your most common bug type into a short runbook and link it from future fix notes.",
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Card key={card.title} className="transition hover:border-vault-green/40">
            <CardContent className="p-5">
              <card.icon className="h-7 w-7 text-vault-green" />
              <h2 className="mt-5 text-lg font-semibold">{card.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{card.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>mistake detector</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-vault-magenta/25 bg-vault-magenta/10 p-4">
            <Brain className="h-6 w-6 text-vault-magenta" />
            <p className="mt-4 text-lg leading-8">
              Your next reliability win is not another tool. It is preserving the exact fix path
              after every incident.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="cyan">runbook candidate</Badge>
            <Badge variant="amber">regression risk</Badge>
            <Badge variant="outline">context loss detected</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
