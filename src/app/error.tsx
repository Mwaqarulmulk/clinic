"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AlertTriangle } from "lucide-react";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <Container
      size="narrow"
      className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center"
    >
      <div className="rounded-2xl bg-red-50 p-4 text-red-600">
        <AlertTriangle size={40} />
      </div>
      <h1 className="mt-6 text-2xl font-semibold sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        An unexpected error occurred. Please try again or contact us if the
        problem persists.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-ink-muted">
          Error ID: {error.digest}
        </p>
      )}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()}>Try Again</Button>
        <Button href="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
    </Container>
  );
}
