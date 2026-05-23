"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Filter } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { DevVaultEntry, Severity } from "@/types/database";

const severities: Array<Severity | "all"> = ["all", "low", "medium", "high", "critical"];

export function TimelineView({ entries }: { entries: DevVaultEntry[] }) {
  const [severity, setSeverity] = useState<Severity | "all">("all");
  const [openId, setOpenId] = useState(entries[0]?.id || "");

  const filtered = useMemo(
    () => entries.filter((entry) => severity === "all" || entry.severity === severity),
    [entries, severity],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <Card className="h-fit">
        <CardContent className="p-4">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <Filter className="h-4 w-4" />
            Filters
          </div>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {severities.map((item) => (
              <button
                key={item}
                onClick={() => setSeverity(item)}
                className={`rounded-md border px-3 py-2 text-left text-sm capitalize transition ${
                  severity === item
                    ? "border-vault-green bg-vault-green/10 text-vault-green"
                    : "border-border bg-background/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="relative space-y-4 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-vault-cyan/30">
        {filtered.map((entry, index) => {
          const open = openId === entry.id;
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              className="relative pl-10"
            >
              <span className="absolute left-[11px] top-5 h-3 w-3 rounded-full bg-vault-cyan shadow-glow" />
              <button
                onClick={() => setOpenId(open ? "" : entry.id)}
                className="w-full rounded-lg border border-border bg-card/80 p-5 text-left shadow-terminal transition hover:border-vault-green/40"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-lg font-semibold">{entry.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.project_name} / {formatDate(entry.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={entry.severity === "critical" ? "danger" : "amber"}>
                      {entry.severity}
                    </Badge>
                    <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
                  </div>
                </div>
                {open ? (
                  <div className="mt-5 space-y-4 border-t border-border/70 pt-5">
                    <p className="text-sm leading-6 text-muted-foreground">
                      {entry.ai_summary || entry.description}
                    </p>
                    {entry.code_block ? (
                      <pre className="max-h-56 overflow-auto rounded-lg border border-border bg-black/30 p-4 font-mono text-xs text-vault-green">
                        {entry.code_block}
                      </pre>
                    ) : null}
                    {entry.fix_summary ? (
                      <p className="rounded-lg border border-vault-green/20 bg-vault-green/5 p-4 text-sm">
                        {entry.fix_summary}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      {entry.tags?.map((tag) => (
                        <Badge key={tag} variant="outline">#{tag}</Badge>
                      ))}
                    </div>
                  </div>
                ) : null}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
