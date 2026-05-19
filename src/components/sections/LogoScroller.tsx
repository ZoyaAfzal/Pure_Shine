const LOGOS = [
  "NAPO Certified",
  "CPO®",
  "Houzz Pro",
  "Apartment Therapy",
  "Real Simple",
  "Domino",
  "Better Homes",
  "Architectural Digest",
];

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...LOGOS, ...LOGOS];
  return (
    <div className="flex w-max gap-16 px-8 will-change-transform">
      <div className={reverse ? "animate-marquee-reverse flex gap-16" : "animate-marquee flex gap-16"}>
        {items.map((l, i) => (
          <span
            key={i}
            className="shrink-0 font-display text-2xl text-muted-foreground/60 transition-all duration-300 hover:scale-110 hover:text-brand-700"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

export function LogoScroller() {
  return (
    <section className="border-y border-border bg-background py-12">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
          Trusted by homeowners across the city
        </p>
      </div>
      <div className="marquee-pause mt-8 space-y-6 overflow-hidden">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
