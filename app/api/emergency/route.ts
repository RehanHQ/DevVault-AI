import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeEmergency, streamEmergencyAnalysis } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";

const requestSchema = z.object({
  input: z.string().min(12),
  title: z.string().optional(),
});

export async function POST(request: Request) {
  const parsed = requestSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Paste a longer stack trace, log, or console error." }, { status: 400 });
  }

  const stream = streamEmergencyAnalysis(parsed.data.input);
  if (stream) {
    return stream.toTextStreamResponse();
  }

  const analysis = await analyzeEmergency(parsed.data.input);
  await persistDebugSession(parsed.data.input, parsed.data.title, analysis);
  return NextResponse.json(analysis);
}

async function persistDebugSession(
  rawInput: string,
  title: string | undefined,
  analysis: Awaited<ReturnType<typeof analyzeEmergency>>,
) {
  const supabase = await createClient();
  if (!supabase) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("debug_sessions").insert({
    user_id: user.id,
    title: title || "Emergency debug session",
    raw_input: rawInput,
    probable_root_cause: analysis.probableRootCause,
    confidence_score: analysis.confidenceScore,
    debugging_steps: analysis.debuggingSteps,
    possible_fixes: analysis.possibleFixes,
    related_entry_ids: [],
  });
}
