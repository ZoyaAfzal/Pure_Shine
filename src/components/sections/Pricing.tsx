import { motion } from "motion/react";
import { Check } from "lucide-react";
import { slideInLeft, slideInRight, staggerFast } from "@/lib/motion";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Link } from "@tanstack/react-router";

const PLANS = [
  {
    name: "Flexible Monthly Plan",
    price: "$1,200",
    suffix: "/month",
    timeline: "3–4 weeks per area",
    features: [
      "Dedicated organizing hours each month",
      "Priority scheduling and fast response",
      "Support for multiple areas (home, storage, office)",
      "Direct work with a professional organizer",
      "Ongoing adjustments to keep your home organized",
    ],
    highlight: true, // New property for yellow theme
    cta: "Book Now",
    variant: slideInLeft,
  },
  {
    name: "One-Time Decluttering",
    price: "$2,500",
    suffix: "/service",
    timeline: "3–4 weeks",
    features: [
      "Full decluttering of a selected space",
      "Clear sorting, organizing, and system setup",
      "Ideal for closets, kitchens, or bathrooms",
      "Personalized storage solutions",
      "Visible results in a short time",
    ],
    highlight: false,
    cta: "Book Now",
    variant: slideInRight,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-semibold leading-[1.02]">
            Our flexible <span className="italic text-brand-600">pricing.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PLANS.map((p) => (
            <motion.article
              key={p.name}
              variants={p.variant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className={`relative overflow-hidden rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-lg transition-shadow ${
                p.highlight ? "bg-brand-600 text-white" : "bg-white border border-brand-100 text-ink"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className={`font-display text-2xl font-semibold ${p.highlight ? "text-white" : "text-ink"}`}>
                    {p.name}
                  </h3>
                  <p className={`mt-1 text-xs tracking-widest uppercase ${p.highlight ? "text-white/70" : "text-muted-foreground"}`}>
                    Timeline · {p.timeline}
                  </p>
                </div>
                <div className="text-right">
                  <div className={`font-display text-4xl font-semibold ${p.highlight ? "text-white" : "text-brand-700"}`}>
                    {p.price}
                  </div>
                  <div className={`text-xs ${p.highlight ? "text-white/70" : "text-muted-foreground"}`}>
                    {p.suffix}
                  </div>
                </div>
              </div>

              <motion.ul
                variants={staggerFast}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-8 space-y-3"
              >
                {p.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      visible: { opacity: 1, x: 0 },
                    }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className={`mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full ${
                        p.highlight ? "bg-white/20" : "bg-brand-50"
                      }`}
                    >
                      <Check className={`h-3 w-3 ${p.highlight ? "text-white" : "text-brand-700"}`} />
                    </span>
                    <span className={`text-sm ${p.highlight ? "text-white/90" : "text-foreground/80"}`}>
                      {f}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              <Link
                to="/"
                hash="book"
                className={`mt-10 inline-flex w-full sm:w-auto items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all hover:scale-[1.03] active:scale-[0.97] ${
                  p.highlight
                    ? "bg-white text-brand-700 hover:bg-brand-50"
                    : "bg-brand-600 text-white hover:bg-brand-700"
                }`}
              >
                {p.cta}
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
