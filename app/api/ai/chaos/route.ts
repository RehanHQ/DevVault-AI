import { NextResponse } from "next/server";

const comments = [
  "System stability: questionable.",
  "Authentication bugs are emotionally attached to this codebase.",
  "Deployments smell like burnt environment variables.",
  "The logs are whispering about a missing guard clause.",
  "Runtime entropy elevated, but recoverable with caffeine and tests.",
];

export async function GET() {
  const value = 35 + Math.floor(Math.random() * 56);
  return NextResponse.json({
    value,
    comment: comments[Math.floor(Math.random() * comments.length)],
  });
}
