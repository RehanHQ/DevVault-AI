import Link from "next/link";

import { AppShell } from "@/components/app/app-shell";
import { DashboardView } from "@/components/app/dashboard-view";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { calculateMetrics, demoEntries } from "@/lib/demo-data";
import { createClient } from "@/lib/supabase/server";
import type { DevVaultEntry } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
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
      .limit(20);
    entries = (data || []) as DevVaultEntry[];
  }

  const displayEntries = entries.length ? entries : demoEntries;
  const metrics = calculateMetrics(displayEntries);

  return (
    <AppShell userEmail={user?.email}>
      <PageHeader
        eyebrow="debugging command center"
        title="Your engineering memory is live."
        description="Track failures, recover fixes, and keep a pulse on project stability."
        action={
          <Button asChild>
            <Link href="/new">Save entry</Link>
          </Button>
        }
      />
      {displayEntries.length ? <DashboardView metrics={metrics} entries={displayEntries} /> : <EmptyState />}
    </AppShell>
  );
}
