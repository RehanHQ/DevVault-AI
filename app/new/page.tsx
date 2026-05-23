import { AppShell } from "@/components/app/app-shell";
import { EntryForm } from "@/components/app/entry-form";
import { PageHeader } from "@/components/app/page-header";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function NewEntryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };

  return (
    <AppShell userEmail={user?.email}>
      <PageHeader
        eyebrow="vault intake"
        title="Save a debugging memory."
        description="Capture the failure and the fix while the operational context is still fresh."
      />
      <EntryForm />
    </AppShell>
  );
}
