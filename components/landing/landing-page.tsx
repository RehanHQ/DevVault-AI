"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Gauge,
  Github,
  ShieldCheck,
  Sparkles,
  Terminal,
  TimerReset,
} from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/app/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: BrainCircuit,
    title: "AI memory indexing",
    copy: "Summaries, issue types, tags, and fix suggestions are created when you save an entry.",
  },
  {
    icon: TimerReset,
    title: "Recurring bug detection",
    copy: "Timeline and insights make repeated auth, deploy, and runtime failures visible fast.",
  },
  {
    icon: Gauge,
    title: "Chaos meter",
    copy: "A useful stress gauge with the right amount of terminal sarcasm.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    copy: "Supabase Auth and RLS keep each operator inside their own vault.",
  },
];

const terminalLines = [
  "$ devvault scan ./prod-incident.log",
  "indexing stack trace... 42 frames mapped",
  "root cause: stale Supabase callback redirect",
  "confidence: 87%",
  "matched memory: auth-loop-fix-042",
  "recommendation: verify SITE_URL and callback route",
];

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <section className="relative vault-grid">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(62,242,163,0.16),transparent_34rem)]" />
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link href="#features">Features</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">
                <Github className="h-4 w-4" />
                Login
              </Link>
            </Button>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-10 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-vault-cyan/30 bg-vault-cyan/10 px-3 py-2 font-mono text-xs text-vault-cyan">
              <Sparkles className="h-4 w-4" />
              Debug memory system online
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Your bugs remember you. Now your fixes will too.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              An AI-powered debugging memory system for developers.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/login">
                  Enter the vault
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/emergency">
                  Emergency debug
                  <Terminal className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-8 rounded-full bg-vault-cyan/10 blur-3xl" />
            <div className="scanline relative overflow-hidden rounded-lg border border-vault-cyan/30 bg-[#07101d]/92 shadow-terminal">
              <div className="flex items-center justify-between border-b border-vault-cyan/20 px-4 py-3">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-vault-red" />
                  <span className="h-3 w-3 rounded-full bg-vault-amber" />
                  <span className="h-3 w-3 rounded-full bg-vault-green" />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  bunker-terminal
                </p>
              </div>
              <div className="space-y-4 p-5 sm:p-7">
                {terminalLines.map((line, index) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + index * 0.14 }}
                    className="terminal-text"
                  >
                    <span className="text-vault-cyan">{String(index + 1).padStart(2, "0")}</span>{" "}
                    {line}
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="border-y border-border/70 bg-background/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-vault-magenta">
              Operations deck
            </p>
            <h2 className="mt-3 text-3xl font-semibold">GitHub meets Obsidian meets a debugging war room.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.07 }}
              >
                <Card className="h-full transition hover:-translate-y-1 hover:border-vault-green/40">
                  <CardContent className="p-5">
                    <feature.icon className="h-7 w-7 text-vault-green" />
                    <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.copy}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
