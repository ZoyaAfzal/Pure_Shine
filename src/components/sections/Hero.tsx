import { motion } from "motion/react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";

const HEADLINE_1 = ["The", "sparkle"];
const HEADLINE_2 = ["your", "home"];

const wordVariant = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.2 + i * 0.08,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-12">
      <div className="mx-4 sm:mx-6 overflow-hidden rounded-3xl bg-mist relative min-h-[88vh] flex flex-col">
        {/* dot pattern */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
          aria-hidden
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="currentColor" className="text-brand-200" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-6 pt-12 pb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <SectionLabel>
              <Sparkles className="h-3 w-3 mr-1" />
              Professional Home Cleaning
            </SectionLabel>
          </motion.div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-7xl md:text-8xl">
            <span className="block">
              {HEADLINE_1.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom mr-3">
                  <motion.span
                    className="inline-block"
                    custom={i}
                    variants={wordVariant}
                    initial="hidden"
                    animate="visible"
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="block">
              {HEADLINE_2.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom mr-3">
                  <motion.span
                    className="inline-block"
                    custom={i + 2}
                    variants={wordVariant}
                    initial="hidden"
                    animate="visible"
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
              <span className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block italic text-brand-600 font-display"
                  custom={4}
                  variants={wordVariant}
                  initial="hidden"
                  animate="visible"
                >
                  deserves.
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            We transform your living space into a spotless sanctuary with 
            meticulous care and eco-friendly solutions. Enjoy the joy of 
            a truly clean home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.85, type: "spring", stiffness: 220, damping: 18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.04] active:scale-[0.97]"
            >
              Book Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-brand-600 bg-transparent px-6 py-3 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50"
            >
              Our Services
            </a>
          </motion.div>

          {/* Floating images */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -8 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-4 top-1/2 hidden md:block"
          >
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://images.pexels.com/photos/9462146/pexels-photo-9462146.jpeg?auto=format&fit=crop&w=480&q=80"
                alt="Detailed cleaning"
                className="h-56 w-44 rounded-2xl border-4 border-white object-cover shadow-xl transition-transform duration-500 hover:!rotate-0 hover:scale-105"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 6 }}
            animate={{ opacity: 1, x: 0, rotate: 6 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-4 top-1/3 hidden md:block"
          >
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://images.pexels.com/photos/9462746/pexels-photo-9462746.jpeg?auto=format&fit=crop&w=480&q=80"
                alt="Clean living room"
                className="h-56 w-44 rounded-2xl border-4 border-white object-cover shadow-xl transition-transform duration-500 hover:!rotate-0 hover:scale-105"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-auto flex flex-col items-center pt-12 text-muted-foreground"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="mt-2 h-5 w-5" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}




