import { ArchiveX } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function EmptyState({
  title = "The vault is waiting for its first memory.",
  description = "Save a bug, command, fix note, or deployment failure to unlock richer AI insights.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center py-12 text-center">
        <ArchiveX className="h-10 w-10 text-vault-cyan" />
        <h2 className="mt-4 text-xl font-semibold">{title}</h2>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground">{description}</p>
        <Button asChild className="mt-6">
          <Link href="/new">Save first entry</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
