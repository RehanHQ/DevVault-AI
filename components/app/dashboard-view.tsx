"use client";

import { motion } from "framer-motion";
import { Activity, Bug, Flame, Gauge, GitBranch, Sparkles } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatDate } from "@/lib/utils";
import type { DashboardMetrics } from "@/types/ai";
import type { DevVaultEntry } from "@/types/database";

const metricCards = [
  { key: "stabilityScore", label: "Developer Stability Score", icon: Activity, suffix: "/100" },
  { key: "debuggingStreak", label: "Debugging Streak", icon: Flame, suffix: " days" },
  { key: "chaosMeter", label: "Chaos Meter", icon: Gauge, suffix: "%" },
  { key: "commonBugType", label: "Most Common Bug Type", icon: Bug, suffix: "" },
] as const;

export function DashboardView({
  metrics,
  entries,
}: {
  metrics: DashboardMetrics;
  entries: DevVaultEntry[];
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((item, index) => {
          const value = metrics[item.key];
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <Card className="h-full">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="mt-4 text-3xl font-semibold">
                        {value}
                        <span className="text-base text-muted-foreground">{item.suffix}</span>
                      </p>
                    </div>
                    <item.icon className="h-6 w-6 text-vault-green" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>weekly ai insight</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-vault-green/20 bg-vault-green/5 p-5">
              <Sparkles className="h-6 w-6 text-vault-green" />
              <p className="mt-4 text-lg leading-8">{metrics.weeklyInsight}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>chaos meter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-4xl font-semibold">{metrics.chaosMeter}%</p>
              <Badge variant={metrics.chaosMeter > 70 ? "danger" : "amber"}>
                {metrics.chaosMeter > 70 ? "volatile" : "contained"}
              </Badge>
            </div>
            <Progress value={metrics.chaosMeter} className="mt-5" />
            <p className="mt-4 font-mono text-sm text-vault-cyan">
              Authentication bugs are emotionally attached to this codebase.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle>timeline preview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {entries.slice(0, 4).map((entry) => (
              <div key={entry.id} className="relative border-l border-vault-cyan/35 pl-5">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-vault-cyan" />
                <p className="text-sm font-semibold">{entry.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{formatDate(entry.created_at)}</p>
              </div>
            ))}
            <Button asChild variant="outline" className="w-full">
              <Link href="/timeline">Open full timeline</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>recent fixes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {entries.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="rounded-lg border border-border/80 bg-background/40 p-4 transition hover:border-vault-green/40"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-semibold">{entry.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{entry.ai_summary || entry.description}</p>
                  </div>
                  <Badge variant={entry.severity === "critical" ? "danger" : "cyan"}>
                    {entry.severity}
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.tags?.slice(0, 4).map((tag) => (
                    <Badge key={tag} variant="outline">#{tag}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>severity distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-4">
            {Object.entries(metrics.severityMix).map(([severity, count]) => (
              <div key={severity} className="rounded-lg border border-border/70 bg-background/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="capitalize text-muted-foreground">{severity}</span>
                  <GitBranch className="h-4 w-4 text-vault-cyan" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{count}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
