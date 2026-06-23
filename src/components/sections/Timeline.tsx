import { Reveal } from "@/components/ui/Reveal";

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative mx-auto max-w-3xl">
      {/* vertical line */}
      <span
        className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-clinic-300 via-clinic-300 to-transparent sm:left-1/2"
        aria-hidden
      />
      {items.map((item, i) => {
        const left = i % 2 === 0;
        return (
          <li
            key={item.year}
            className="relative mb-10 last:mb-0 sm:grid sm:grid-cols-2 sm:gap-8"
          >
            {/* dot */}
            <span
              className="absolute left-4 top-1.5 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-clinic-500 ring-4 ring-cream sm:left-1/2"
              aria-hidden
            />
            <Reveal
              delay={i * 60}
              className={`pl-10 sm:pl-0 ${
                left ? "sm:col-start-1 sm:text-right sm:pr-8" : "sm:col-start-2 sm:pl-8"
              }`}
            >
              <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-clinic-100/60">
                <span className="inline-block rounded-full bg-clinic-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-clinic-700">
                  {item.year}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {item.text}
                </p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
