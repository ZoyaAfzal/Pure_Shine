import { motion } from "motion/react";
import {
  Sparkles,
  Zap,
  Leaf,
  Bath,
  Wind,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { SectionLabel } from "@/components/shared/SectionLabel";

const SERVICES = [
  { icon: Sparkles, id: "standard", title: "Standard Cleaning", desc: "Regular maintenance to keep your home consistently fresh and tidy." },
  { icon: Zap, id: "deep", title: "Deep Cleaning", desc: "A comprehensive, top-to-bottom scrub for every nook and cranny." },
  { icon: Leaf, id: "eco", title: "Eco-Friendly Clean", desc: "100% non-toxic, sustainable products safe for family and pets.", featured: true },
  { icon: Bath, id: "kitchen-bath", title: "Kitchen & Bath", desc: "Targeted sanitization for your most used and sensitive areas." },
  { icon: Wind, id: "move", title: "Move-In / Move-Out", desc: "Ensure a spotless transition into or out of your living space." },
  { icon: ShieldCheck, id: "construction", title: "Post-Construction", desc: "Specialized dust and debris removal after renovations." },
];

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-brand-50/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {[
            { v: 4.9, suf: "/5", label: "Average customer rating" },
            { v: 1200, suf: "+", label: "Homes cleaned this year" },
            { v: 100, suf: "%", label: "Satisfaction guaranteed" },
          ].map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="font-display text-5xl sm:text-6xl font-semibold text-brand-800">
                <AnimatedCounter to={s.v} suffix={s.suf} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 max-w-2xl">
          <SectionLabel>Our Expertise</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.05]">
            Meticulous care, <span className="italic text-brand-700">crafted around your life.</span>
          </h2>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            const featured = s.featured;
            return (
              <motion.article
                key={s.title}
                variants={fadeUp}
                className={`group relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${
                  featured
                    ? "border-brand-300 bg-brand-700 text-white"
                    : "border-brand-100 bg-white hover:border-brand-200 hover:shadow-lg"
                }`}
              >
                <div
                  className={`mb-6 grid h-14 w-14 place-items-center rounded-2xl ${
                    featured ? "bg-white/20" : "bg-brand-50"
                  }`}
                >
                  <Icon className={`h-6 w-6 ${featured ? "text-white" : "text-brand-700"}`} />
                </div>
                <h3 className={`font-display text-2xl font-semibold ${featured ? "text-white" : "text-ink"}`}>
                  {s.title}
                </h3>
                <p className={`mt-3 text-sm leading-relaxed flex-1 ${featured ? "text-white/80" : "text-muted-foreground"}`}>
                  {s.desc}
                </p>
                <div className="mt-8">
                  <a
                    href={`/services/${s.id}?title=${encodeURIComponent(s.title)}&desc=${encodeURIComponent(s.desc)}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium transition-transform duration-300 ${
                      featured ? "text-white" : "text-brand-700"
                    }`}
                  >
                    Read more <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
