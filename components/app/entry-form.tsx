"use client";

import { useActionState, useEffect } from "react";
import { Save, Sparkles } from "lucide-react";

import { createEntry, type EntryActionState } from "@/actions/entries";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";

const initialState: EntryActionState = { ok: false, message: "" };

export function EntryForm() {
  const [state, action, pending] = useActionState(createEntry, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (!state.message) return;
    toast({
      title: state.ok ? "Memory captured" : "Save failed",
      description: state.message,
      tone: state.ok ? "default" : "danger",
    });
  }, [state, toast]);

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
      <Card>
        <CardHeader>
          <CardTitle>entry payload</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm text-muted-foreground">Title</span>
              <Input name="title" required placeholder="Auth callback loop on Vercel" />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-muted-foreground">Project name</span>
              <Input name="project_name" required placeholder="DevVault AI" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm text-muted-foreground">Entry type</span>
              <select
                name="entry_type"
                className="h-10 w-full rounded-md border border-input bg-background/60 px-3 text-sm"
                defaultValue="bug_report"
              >
                <option value="bug_report">Bug Report</option>
                <option value="fix_note">Fix Note</option>
                <option value="stack_trace">Stack Trace</option>
                <option value="code_snippet">Code Snippet</option>
                <option value="terminal_command">Terminal Command</option>
                <option value="deployment_note">Deployment Note</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-muted-foreground">Severity</span>
              <select
                name="severity"
                className="h-10 w-full rounded-md border border-input bg-background/60 px-3 text-sm"
                defaultValue="medium"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </label>
          </div>

          <label className="space-y-2 block">
            <span className="text-sm text-muted-foreground">Description</span>
            <Textarea
              name="description"
              required
              placeholder="What broke, where it happened, and how you reproduced it."
            />
          </label>

          <label className="space-y-2 block">
            <span className="text-sm text-muted-foreground">Code, logs, or command</span>
            <Textarea
              name="code_block"
              className="min-h-[180px] font-mono"
              placeholder="Paste stack trace, snippet, terminal command, or config diff..."
            />
          </label>

          <label className="space-y-2 block">
            <span className="text-sm text-muted-foreground">Fix summary</span>
            <Textarea
              name="fix_summary"
              placeholder="What fixed it? Include commands, env changes, or route behavior."
            />
          </label>

          <Button disabled={pending} className="w-full sm:w-auto">
            <Save className="h-4 w-4" />
            {pending ? "Analyzing..." : "Save with AI categorization"}
          </Button>
        </CardContent>
      </Card>

      <Card className="self-start">
        <CardHeader>
          <CardTitle>ai enrichment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <div className="rounded-lg border border-vault-green/20 bg-vault-green/5 p-4">
            <Sparkles className="h-5 w-5 text-vault-green" />
            <p className="mt-3">
              Groq analyzes the entry with llama-3.3-70b-versatile and stores a summary,
              issue class, tags, and next-step debugging suggestions.
            </p>
          </div>
          <p>
            Strong entries include the exact error, environment, command, package version, and
            confirmed fix.
          </p>
        </CardContent>
      </Card>
    </form>
  );
}
