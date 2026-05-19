import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionLabel } from "@/components/shared/SectionLabel";

type Item = {
  id: number;
  category: string;
  title: string;
  img: string;
  slug: string; // Add slug for navigation
};

const ITEMS: Item[] = [
  { id: 1, category: "Residential", title: "Luxury Villa Shine", img: "https://images.pexels.com/photos/34992771/pexels-photo-34992771.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/luxury-villa" },
  { id: 2, category: "Residential", title: "Master walk-in edit", img: "https://images.pexels.com/photos/8146203/pexels-photo-8146203.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/master-walk-in" },
  { id: 3, category: "Bathroom", title: "Spa vanity overhaul", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80", slug: "/projects/spa-vanity" },
  { id: 4, category: "Office", title: "Focus-first workspace", img: "https://images.pexels.com/photos/10922370/pexels-photo-10922370.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/focus-workspace" },
  { id: 5, category: "Kitchen", title: "Pantry decant + label", img: "https://images.pexels.com/photos/7028069/pexels-photo-7028069.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/pantry-decant" },
  { id: 6, category: "Residential", title: "Capsule wardrobe", img: "https://images.pexels.com/photos/17386986/pexels-photo-17386986.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/capsule-wardrobe" },
  { id: 7, category: "Bathroom", title: "Family linen system", img: "https://images.pexels.com/photos/5883736/pexels-photo-5883736.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/linen-system" },
  { id: 8, category: "Office", title: "Paper-free filing", img: "https://images.pexels.com/photos/6249395/pexels-photo-6249395.jpeg?auto=format&fit=crop&w=900&q=80", slug: "/projects/paper-free" },
];

const FILTERS = ["All", "Residential", "Kitchen", "Bathroom", "Office"];

export function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filtered = ITEMS.filter((i) => filter === "All" || i.category === filter);

  return (
    <section id="portfolio" className="bg-brand-50/20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-semibold leading-[1.02]">
              See real projects.{" "}
              <span className="italic text-brand-700">And real results!</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                  filter === f
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-brand-100 bg-white text-ink hover:border-brand-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((it) => (
              <motion.div
                key={it.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="w-full max-w-[400px] flex-[1_1_400px]"
              >
                <a
                  href={`${it.slug}?img=${encodeURIComponent(it.img)}&category=${encodeURIComponent(it.category)}`}
                  className="group relative block overflow-hidden rounded-3xl bg-white p-2 shadow-sm border border-brand-50 hover:shadow-xl transition-shadow"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                    <img
                      src={it.img}
                      alt={it.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-6">
                    <p className="text-[11px] font-bold tracking-widest uppercase text-brand-600">
                      {it.category}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-ink">
                      {it.title}
                    </p>
                  </div>
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
