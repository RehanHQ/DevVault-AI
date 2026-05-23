import { Suspense } from "react";

import { GithubLogin } from "@/components/app/github-login";
import { Logo } from "@/components/app/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center vault-grid px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <Logo />
          <CardTitle className="pt-6">operator authentication</CardTitle>
          <CardDescription>
            Sign in with GitHub to enter your private debugging vault.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={null}>
            <GithubLogin />
          </Suspense>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Supabase handles sessions, middleware protects vault routes, and RLS isolates each
            developer&apos;s memory.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
