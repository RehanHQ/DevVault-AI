import { AppShell } from "@/components/app/app-shell";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { TimelineView } from "@/components/app/timeline-view";
import { demoEntries } from "@/lib/demo-data";
import { createClient } from "@/lib/supabase/server";
import type { DevVaultEntry } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function TimelinePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };

  let entries: DevVaultEntry[] = [];
  if (supabase && user) {
    const { data } = await supabase
      .from("entries")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    entries = (data || []) as DevVaultEntry[];
  }

  const displayEntries = entries.length ? entries : demoEntries;

  return (
    <AppShell userEmail={user?.email}>
      <PageHeader
        eyebrow="debugging history"
        title="A chronological map of failures and fixes."
        description="Filter by severity, expand each memory, and trace how your systems keep breaking."
      />
      {displayEntries.length ? <TimelineView entries={displayEntries} /> : <EmptyState />}
    </AppShell>
  );
}
