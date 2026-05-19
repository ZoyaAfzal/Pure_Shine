import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { fadeUp, slideInLeft, stagger } from "@/lib/motion";
import { SectionLabel } from "@/components/shared/SectionLabel";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:gap-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Our story</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.05]"
          >
            Company story & <span className="italic text-brand-600">mission.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-base text-muted-foreground leading-relaxed">
            PureShine began with a simple belief: a clean home is a sanctuary that
            gives back time, energy, and peace of mind. We provide meticulous
            cleaning services that go beyond the surface, ensuring every corner
            of your home truly breathes.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 text-base text-muted-foreground leading-relaxed">
            From deep seasonal cleans to regular maintenance, our team is dedicated
            to providing a spotless environment using eco-friendly products that
            are safe for your entire family.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="#book"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-brand-700 px-6 py-3 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
          >
            About Us
          </motion.a>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <motion.div
              variants={slideInLeft}
              className="rounded-2xl bg-brand-600 p-6 text-white"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Vetted Professionals
              </h3>
              <p className="mt-2 text-sm text-white/90 leading-relaxed">
                Background-checked and trained in our rigorous cleaning standards.
              </p>
            </motion.div>
            <motion.div
              variants={slideInLeft}
              className="rounded-2xl bg-brand-50 p-6"
            >
              <h3 className="font-display text-xl font-semibold text-brand-900">
                Eco-Friendly
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                100% non-toxic products to ensure a healthy home for everyone.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative">
          <motion.img
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            src="https://images.pexels.com/photos/6195275/pexels-photo-6195275.jpeg?auto=format&fit=crop&w=900&q=80"
            alt="Cleaner at work"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
          />
          <motion.img
            initial={{ opacity: 0, x: -40, y: -20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            src="https://images.unsplash.com/photo-1550963295-019d8a8a61c5?auto=format&fit=crop&w=600&q=80"
            alt="Cleaning supplies"
            className="absolute -bottom-8 -left-6 hidden h-44 w-56 rounded-2xl border-4 border-background object-cover shadow-xl sm:block"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            className="absolute -top-4 -right-4 flex items-center gap-3 rounded-2xl bg-background p-4 shadow-xl"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100">
              <Sparkles className="h-4 w-4 text-brand-700" />
            </span>
            <div>
              <div className="font-display text-lg font-semibold leading-none">500+</div>
              <div className="text-xs text-muted-foreground mt-0.5">happy clients</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
