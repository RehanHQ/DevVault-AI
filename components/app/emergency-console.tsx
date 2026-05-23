"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Crosshair, Siren } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import type { EmergencyAnalysis } from "@/types/ai";

export function EmergencyConsole() {
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState<EmergencyAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function analyze() {
    setLoading(true);
    setAnalysis(null);
    try {
      const response = await fetch("/api/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, title: "Emergency debug session" }),
      });
      if (!response.ok) throw new Error("Emergency analysis failed.");

      const contentType = response.headers.get("content-type") || "";
      const payload =
        contentType.includes("application/json")
          ? await response.json()
          : JSON.parse(await response.text());
      setAnalysis(payload);
      toast({ title: "Root cause model returned", description: "Emergency debug session analyzed." });
    } catch (error) {
      toast({
        title: "Emergency mode failed",
        description: error instanceof Error ? error.message : "Try again with a longer log.",
        tone: "danger",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <Card className="overflow-hidden">
        <div className="border-b border-vault-red/25 bg-vault-red/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-vault-red">
          emergency debug mode
        </div>
        <CardContent className="space-y-4 p-5">
          <Textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-h-[420px] font-mono text-sm"
            placeholder="Paste stack traces, logs, console errors, failed build output, or terminal chaos..."
          />
          <Button onClick={analyze} disabled={loading || input.trim().length < 12} className="w-full">
            <Siren className="h-4 w-4" />
            {loading ? "Running diagnostics..." : "Run emergency analysis"}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vault-red to-transparent" />
          <CardHeader>
            <CardTitle>diagnostic output</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                <div className="h-3 w-2/3 animate-pulse rounded bg-vault-cyan/30" />
                <div className="h-3 w-full animate-pulse rounded bg-vault-green/20" />
                <div className="h-3 w-5/6 animate-pulse rounded bg-vault-magenta/20" />
              </div>
            ) : analysis ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="danger">
                    <Crosshair className="mr-1 h-3 w-3" />
                    root cause
                  </Badge>
                  <span className="font-mono text-sm text-vault-green">
                    {analysis.confidenceScore}% confidence
                  </span>
                </div>
                <p className="mt-4 text-lg leading-8">{analysis.probableRootCause}</p>
                <Progress value={analysis.confidenceScore} className="mt-4" />
              </motion.div>
            ) : (
              <div className="rounded-lg border border-dashed border-border p-6 text-center text-muted-foreground">
                <AlertTriangle className="mx-auto h-8 w-8 text-vault-amber" />
                <p className="mt-3">Diagnostics will materialize here after analysis.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {analysis ? (
          <>
            <ResultList title="debugging steps" items={analysis.debuggingSteps} />
            <ResultList title="possible fixes" items={analysis.possibleFixes} />
            <ResultList title="related issue suggestions" items={analysis.relatedIssueSuggestions} />
          </>
        ) : null}
      </div>
    </div>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="space-y-3">
          {items.map((item, index) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
              <span className="font-mono text-vault-cyan">{String(index + 1).padStart(2, "0")}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
