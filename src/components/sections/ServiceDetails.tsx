import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Link } from "@tanstack/react-router";

const SERVICE_DETAILS = [
  { id: "standard", title: "Standard Cleaning", desc: "Our standard cleaning covers all essential living areas. We focus on dusting, vacuuming, mopping, and surface sanitization to maintain a consistently clean environment for your family." },
  { id: "deep", title: "Deep Cleaning", desc: "Designed for occasional deep refreshes. We tackle build-up, clean behind appliances, scrub grout, and focus on the hard-to-reach areas often missed during regular cleaning." },
  { id: "eco", title: "Eco-Friendly Clean", desc: "We use exclusively green, biodegradable, and non-toxic cleaning agents. Perfect for homes with small children, pets, or anyone with chemical sensitivities." },
  { id: "kitchen-bath", title: "Kitchen & Bath", desc: "Specialized hygiene treatment for high-moisture rooms. We sanitize fixtures, deep clean showers and tubs, and ensure every kitchen surface is food-safe and spotless." },
  { id: "move", title: "Move-In / Move-Out", desc: "A perfect, empty-home service. We clean inside cabinets, baseboards, windows, and every detail to ensure you start your new journey in a pristine environment." },
  { id: "construction", title: "Post-Construction", desc: "Renovations create stubborn dust that settles everywhere. We provide industrial-level cleaning, removing construction debris and micro-dust to make your home livable again." },
];

export function ServiceDetails() {
  return (
    <section id="service-details" className="py-24 sm:py-32 bg-brand-50">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel>In-depth Services</SectionLabel>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {SERVICE_DETAILS.map((s) => (
            <motion.div
              key={s.id}
              id={s.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white rounded-3xl p-10 border border-brand-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-display text-2xl font-semibold text-brand-900 tracking-tight">{s.title}</h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
              <div className="mt-8 pt-6 border-t border-brand-50">
                <Link to="/" hash="book" className="text-brand-700 font-semibold text-sm hover:underline decoration-brand-400 underline-offset-4">
                  Schedule this service
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
