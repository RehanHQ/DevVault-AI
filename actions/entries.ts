"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { analyzeEntry } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";

const entrySchema = z.object({
  title: z.string().min(3),
  project_name: z.string().min(2),
  description: z.string().min(10),
  entry_type: z.enum([
    "bug_report",
    "fix_note",
    "stack_trace",
    "code_snippet",
    "terminal_command",
    "deployment_note",
  ]),
  severity: z.enum(["low", "medium", "high", "critical"]),
  code_block: z.string().optional(),
  fix_summary: z.string().optional(),
});

export type EntryActionState = {
  ok: boolean;
  message: string;
};

export async function createEntry(
  _previousState: EntryActionState,
  formData: FormData,
): Promise<EntryActionState> {
  const parsed = entrySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: "Check the required fields and try again." };
  }

  const supabase = await createClient();
  if (!supabase) {
    return {
      ok: false,
      message: "Supabase is not configured. Add environment variables before saving entries.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "Sign in before saving debugging memories." };
  }

  const analysis = await analyzeEntry({
    title: parsed.data.title,
    description: parsed.data.description,
    codeBlock: parsed.data.code_block,
    fixSummary: parsed.data.fix_summary,
  });

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .upsert(
      { user_id: user.id, name: parsed.data.project_name },
      { onConflict: "user_id,name" },
    )
    .select("id")
    .single();

  if (projectError) {
    return { ok: false, message: projectError.message };
  }

  const { data: entry, error } = await supabase
    .from("entries")
    .insert({
      user_id: user.id,
      project_id: project.id,
      title: parsed.data.title,
      project_name: parsed.data.project_name,
      description: parsed.data.description,
      entry_type: parsed.data.entry_type,
      severity: parsed.data.severity,
      code_block: parsed.data.code_block || null,
      fix_summary: parsed.data.fix_summary || null,
      tags: analysis.tags,
      ai_summary: analysis.summary,
      ai_issue_type: analysis.issueType,
      ai_suggestions: analysis.suggestions,
    })
    .select("id")
    .single();

  if (error) {
    return { ok: false, message: error.message };
  }

  await supabase.from("tags").upsert(
    analysis.tags.map((name) => ({ user_id: user.id, name })),
    { onConflict: "user_id,name" },
  );

  revalidatePath("/dashboard");
  revalidatePath("/timeline");
  revalidatePath("/insights");

  return {
    ok: true,
    message: `Saved to the vault. Entry ${entry.id.slice(0, 8)} is now searchable memory.`,
  };
}
