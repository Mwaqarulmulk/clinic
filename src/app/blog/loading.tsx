import { Container, Section } from "@/components/ui/Container";

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-clinic-100/60 ${className ?? ""}`}
    />
  );
}

export default function BlogLoading() {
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

      {/* Featured post skeleton */}
      <Section className="!pt-4">
        <Container size="wide">
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-clinic-100/60 lg:grid-cols-2">
            <SkeletonPulse className="aspect-[16/10] lg:aspect-auto" />
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <SkeletonPulse className="h-5 w-20 rounded-full" />
                <SkeletonPulse className="h-4 w-16" />
              </div>
              <SkeletonPulse className="mt-4 h-8 w-3/4" />
              <SkeletonPulse className="mt-3 h-5 w-full" />
              <SkeletonPulse className="mt-2 h-5 w-2/3" />
            </div>
          </div>
        </Container>
      </Section>

      {/* All posts skeleton */}
      <Section className="!pt-4">
        <Container size="wide">
          <SkeletonPulse className="h-4 w-24 rounded-full" />
          <SkeletonPulse className="mt-3 h-8 w-48" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-clinic-100/60"
              >
                <SkeletonPulse className="aspect-[16/10] w-full" />
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <SkeletonPulse className="h-5 w-16 rounded-full" />
                    <SkeletonPulse className="h-4 w-12" />
                  </div>
                  <SkeletonPulse className="mt-3 h-6 w-3/4" />
                  <SkeletonPulse className="mt-2 h-4 w-full" />
                  <SkeletonPulse className="mt-1 h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
