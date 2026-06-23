"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AlertTriangle } from "lucide-react";
import { useEffect } from "react";

export default function AestheticError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Aesthetic services error:", error);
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
        Couldn&apos;t load aesthetic services
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        We had trouble loading our aesthetic services. Please try again.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()}>Try Again</Button>
        <Button href="/services" variant="outline">
          All Services
        </Button>
      </div>
    </Container>
  );
}
