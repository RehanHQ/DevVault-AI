import { AppShell } from "@/components/app/app-shell";
import { InsightsView } from "@/components/app/insights-view";
import { PageHeader } from "@/components/app/page-header";
import { demoEntries } from "@/lib/demo-data";
import { createClient } from "@/lib/supabase/server";
import type { DevVaultEntry } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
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
      .order("created_at", { ascending: false })
      .limit(100);
    entries = (data || []) as DevVaultEntry[];
  }

  return (
    <AppShell userEmail={user?.email}>
      <PageHeader
        eyebrow="ai insight panel"
        title="Patterns hiding inside your bug history."
        description="Recurring issue analysis, time loss estimates, learning recommendations, and repeated mistake detection."
      />
      <InsightsView entries={entries.length ? entries : demoEntries} />
    </AppShell>
  );
}
