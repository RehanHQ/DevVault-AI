import { AppShell } from "@/components/app/app-shell";
import { EmergencyConsole } from "@/components/app/emergency-console";
import { PageHeader } from "@/components/app/page-header";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function EmergencyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };

  return (
    <AppShell userEmail={user?.email}>
      <PageHeader
        eyebrow="cinematic incident bay"
        title="Paste the chaos. Extract a plan."
        description="Emergency debug mode analyzes stack traces, logs, console errors, and build output."
      />
      <EmergencyConsole />
    </AppShell>
  );
}
