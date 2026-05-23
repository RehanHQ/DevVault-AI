export type Severity = "low" | "medium" | "high" | "critical";

export type EntryType =
  | "bug_report"
  | "fix_note"
  | "stack_trace"
  | "code_snippet"
  | "terminal_command"
  | "deployment_note";

export type DevVaultEntry = {
  id: string;
  user_id: string;
  project_id: string | null;
  title: string;
  project_name: string;
  description: string;
  entry_type: EntryType;
  severity: Severity;
  code_block: string | null;
  fix_summary: string | null;
  tags: string[];
  ai_summary: string | null;
  ai_issue_type: string | null;
  ai_suggestions: string[] | null;
  created_at: string;
  updated_at: string;
};

export type DebugSession = {
  id: string;
  user_id: string;
  title: string;
  raw_input: string;
  probable_root_cause: string | null;
  confidence_score: number | null;
  debugging_steps: string[] | null;
  possible_fixes: string[] | null;
  related_entry_ids: string[] | null;
  created_at: string;
};

export type AiInsight = {
  id: string;
  user_id: string;
  insight_type: string;
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  created_at: string;
};
