import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <Container size="narrow" className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-bold text-gradient-clinic sm:text-9xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">
        This page took a coffee break
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
        get you back to a brighter place.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/">
          <Home size={18} />
          Back to Home
        </Button>
        <Button href="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
    </Container>
  );
}
