import { BarChart3, Bug, Clock3, Lightbulb, LogOut, Plus, Siren } from "lucide-react";
import Link from "next/link";

import { signOut } from "@/actions/auth";
import { Logo } from "@/components/app/logo";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/new", label: "Save", icon: Plus },
  { href: "/emergency", label: "Emergency", icon: Siren },
  { href: "/timeline", label: "Timeline", icon: Clock3 },
  { href: "/insights", label: "Insights", icon: Lightbulb },
];

export function AppShell({
  children,
  userEmail,
}: {
  children: React.ReactNode;
  userEmail?: string | null;
}) {
  return (
    <div className="min-h-screen vault-grid">
      <div className="border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <Button key={item.href} asChild variant="ghost" size="sm">
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="font-mono text-xs text-muted-foreground">operator</p>
              <p className="max-w-44 truncate text-sm">{userEmail || "demo mode"}</p>
            </div>
            <form action={signOut}>
              <Button variant="outline" size="icon" aria-label="Sign out">
                <LogOut className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto px-4 pb-4 lg:hidden">
          {navItems.map((item) => (
            <Button key={item.href} asChild variant="outline" size="sm">
              <Link href={item.href}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      <Bug className="fixed bottom-6 left-6 h-5 w-5 text-vault-green/30" />
    </div>
  );
}
