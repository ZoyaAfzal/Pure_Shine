import { Star } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";

type T = { name: string; sub: string; quote: string };

const ROW_1: T[] = [
  { name: "Olivia M.", sub: "Brooklyn, NY", quote: "My pantry actually makes sense now. I get an hour back every morning." },
  { name: "Daniel K.", sub: "Move-in client", quote: "We unpacked in two days flat. Felt like moving into a finished home." },
  { name: "Sarah L.", sub: "Working mom of 3", quote: "Zero judgment, all results. The kids even keep the systems up." },
  { name: "Michael T.", sub: "Remote founder", quote: "My office went from chaotic to calm. My focus followed." },
];

const ROW_2: T[] = [
  { name: "Emily R.", sub: "Designer", quote: "They get aesthetics AND function. Rare combo, beautifully done." },
  { name: "James W.", sub: "Empty nester", quote: "Twenty years of stuff sorted in a week. Lighter in every way." },
  { name: "Priya S.", sub: "New homeowner", quote: "Closets that finally fit our life. We didn't know it could feel this good." },
  { name: "Tom B.", sub: "Small business owner", quote: "Storage room → revenue room. Highly recommend." },
];

function Card({ t }: { t: T }) {
  const initials = t.name.split(" ").map((s) => s[0]).join("");
  return (
    <article className="w-[340px] shrink-0 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-md">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-brand-600 text-brand-600" />
        ))}
      </div>
      <p className="mt-4 text-sm italic leading-relaxed text-foreground/80">
        "{t.quote}"
      </p>
      <div className="mt-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-sm font-medium text-brand-800">
          {initials}
        </span>
        <div>
          <div className="text-sm font-semibold text-ink">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.sub}</div>
        </div>
      </div>
    </article>
  );
}

function Marquee({ data, reverse = false }: { data: T[]; reverse?: boolean }) {
  const items = [...data, ...data];
  return (
    <div className="overflow-hidden marquee-pause">
      <div
        className={`flex w-max gap-5 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: reverse ? "38s" : "40s" }}
      >
        {items.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-mist">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <SectionLabel>Testimonials</SectionLabel>
        <h2 className="mt-4 font-display text-4xl sm:text-6xl font-semibold leading-[1.02]">
          What our <span className="italic text-brand-600">clients say.</span>
        </h2>
      </div>
      <div className="mt-12 space-y-5">
        <Marquee data={ROW_1} />
        <Marquee data={ROW_2} reverse />
      </div>
    </section>
  );
}
