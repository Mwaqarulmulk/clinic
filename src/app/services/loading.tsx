import { Container, Section } from "@/components/ui/Container";

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-clinic-100/60 ${className ?? ""}`}
    />
  );
}

export default function ServicesLoading() {
  return (
    <>
      {/* Hero skeleton */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <SkeletonPulse className="mx-auto h-6 w-28 rounded-full" />
          <SkeletonPulse className="mx-auto mt-5 h-12 w-3/4 sm:h-14" />
          <SkeletonPulse className="mx-auto mt-6 h-5 w-2/3" />
        </Container>
      </Section>

      {/* Two panel skeleton */}
      <Section muted>
        <Container size="wide">
          <div className="grid gap-6 lg:grid-cols-2">
            <SkeletonPulse className="h-72 rounded-[2rem]" />
            <SkeletonPulse className="h-72 rounded-[2rem]" />
          </div>
        </Container>
      </Section>
    </>
  );
}
