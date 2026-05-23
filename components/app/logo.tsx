import { Braces } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-vault-green/40 bg-vault-green/10 text-vault-green shadow-glow">
        <Braces className="h-5 w-5" />
      </span>
      <span className="font-mono text-sm font-semibold uppercase tracking-[0.22em]">
        DevVault AI
      </span>
    </Link>
  );
}
