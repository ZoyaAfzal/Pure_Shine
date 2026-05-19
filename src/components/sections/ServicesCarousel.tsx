import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Plus, X } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";

const CARDS = [
  {
    tag: "Closet & Pantry",
    title: "Closet & Pantry Solutions",
    desc: "Tailored zoning, decanted essentials, and labels that finally make sense.",
    img: "https://images.pexels.com/photos/3315286/pexels-photo-3315286.jpeg?auto=format&fit=crop&w=1600&q=80",
    features: ["Custom zoning", "Decanting & labeling", "Seasonal rotation system", "Maintenance guide"],
  },
  {
    tag: "Kitchen",
    title: "Kitchen Organization",
    desc: "Cabinets and drawers transformed into intuitive cooking spaces.",
    img: "https://images.pexels.com/photos/8186477/pexels-photo-8186477.jpeg?auto=format&fit=crop&w=1600&q=80",
    features: ["Drawer dividers", "Pantry overhaul", "Counter zoning", "Appliance edit"],
  },
  {
    tag: "Bathroom",
    title: "Bathroom Organization",
    desc: "Spa-like storage for toiletries, linens, and daily routines.",
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
    features: ["Vanity overhaul", "Linen system", "Daily essentials tray", "Restock checklist"],
  },
  {
    tag: "Recycling",
    title: "Recycling Organization",
    desc: "Three-stream sorting that fits your home and your habits.",
    img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1600&q=80",
    features: ["Sort station", "Composting setup", "Pickup calendar", "Family routines"],
  },
  {
    tag: "Storage",
    title: "Storage & Systems Solutions",
    desc: "Garage, basement and entryway systems built for real life.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    features: ["Vertical storage", "Bin labeling", "Entry drop zone", "Seasonal swap"],
  },
];

export function ServicesCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // Translate cards horizontally: from 0% to -(N-1)/N * 100%
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(CARDS.length - 1) * (100 / CARDS.length)}%`]);
  const progressW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative" style={{ height: `${CARDS.length * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-ink text-white">
        <div className="absolute top-0 left-0 right-0 z-20 h-1 bg-white/10">
          <motion.div style={{ width: progressW }} className="h-full bg-brand-400" />
        </div>

        <div className="absolute top-6 left-0 right-0 z-20 px-8 flex items-center justify-between">
          <SectionLabel>Deep dive</SectionLabel>
          <span className="text-xs tracking-widest uppercase text-white/60">
            Scroll to explore
          </span>
        </div>

        <motion.div
          style={{ x, width: `${CARDS.length * 100}%` }}
          className="flex h-full"
        >
          {CARDS.map((c, i) => (
            <Panel key={c.title} card={c} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Panel({ card, index }: { card: (typeof CARDS)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative flex h-full items-end"
      style={{ width: `${100 / CARDS.length}%` }}
    >
      <div className="absolute inset-2 sm:inset-4 overflow-hidden rounded-3xl">
        <img src={card.img} alt={card.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-10 pb-16 sm:pb-20">
        <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs tracking-widest uppercase backdrop-blur">
          {String(index + 1).padStart(2, "0")} · {card.tag}
        </span>
        <h3 className="mt-4 font-display text-4xl sm:text-6xl font-semibold leading-[1.02] max-w-3xl">
          {card.title}
        </h3>
        <p className="mt-4 max-w-xl text-base sm:text-lg text-white/80">{card.desc}</p>

        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle details"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white transition-transform hover:scale-110 active:scale-95"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span key="+" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <Plus className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <span className="text-sm text-white/70">{open ? "Close" : "What's included"}</span>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-6 grid gap-3 overflow-hidden sm:grid-cols-2"
            >
              {card.features.map((f) => (
                <li
                  key={f}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/85 backdrop-blur"
                >
                  · {f}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
