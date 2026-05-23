"use client";

import { Github } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { createClient } from "@/lib/supabase/client";

export function GithubLogin() {
  const searchParams = useSearchParams();
  const { toast } = useToast();

  async function login() {
    try {
      const supabase = createClient();
      const next = searchParams.get("next") || "/dashboard";
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });
      if (error) throw error;
    } catch (error) {
      toast({
        title: "GitHub login unavailable",
        description:
          error instanceof Error
            ? error.message
            : "Add Supabase environment variables and configure the GitHub provider.",
        tone: "danger",
      });
    }
  }

  return (
    <Button onClick={login} size="lg" className="w-full">
      <Github className="h-4 w-4" />
      Continue with GitHub
    </Button>
  );
}
