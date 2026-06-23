import { Container, Section } from "@/components/ui/Container";

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-clinic-100/60 ${className ?? ""}`}
    />
  );
}

export default function GalleryLoading() {
  return (
    <>
      {/* Hero skeleton */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <SkeletonPulse className="mx-auto h-6 w-32 rounded-full" />
          <SkeletonPulse className="mx-auto mt-5 h-12 w-2/3 sm:h-14" />
          <SkeletonPulse className="mx-auto mt-6 h-5 w-3/4" />
        </Container>
      </Section>

      {/* Gallery grid skeleton */}
      <Section muted>
        <Container size="wide">
          <div className="flex items-center gap-2 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonPulse key={i} className="h-8 w-20 rounded-full" />
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonPulse key={i} className="aspect-[4/3] rounded-2xl" />
            ))}
          </div>
        </Container>
      </Section>

      {/* Clinic tour skeleton */}
      <Section>
        <Container size="wide">
          <SkeletonPulse className="mx-auto h-4 w-24 rounded-full" />
          <SkeletonPulse className="mx-auto mt-3 h-8 w-56" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonPulse key={i} className="aspect-[4/3] rounded-2xl" />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
