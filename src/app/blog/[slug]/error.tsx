"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Blog post error caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <Container>
        <span className="font-display text-5xl font-extrabold tracking-tight text-clinic-200">!</span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Error loading blog post
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
          We encountered an issue retrieving the articles details. Please refresh the page or head back to the blog list.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={reset} variant="primary">
            Try Again
          </Button>
          <Button href="/blog" variant="outline">
            Back to Blog
          </Button>
        </div>
      </Container>
    </div>
  );
}
