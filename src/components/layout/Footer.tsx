import { Facebook, Instagram, Leaf, Twitter } from "lucide-react";

const socials = [
  { Icon: Facebook, label: "Facebook" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-600 text-white">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.1]"
        aria-hidden
      >
        <defs>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20">
                <Leaf className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-3xl font-semibold text-white">PureShine</span>
            </div>
            <p className="mt-5 text-sm text-white/80 leading-relaxed">
              Sparkling clean homes for busy people. Meticulous care built around
              your real life.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-all hover:bg-white hover:text-brand-600"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/20 pt-8 text-sm text-white/70 flex justify-end">
          <p>
            Powered by <a href="https://axistechgroup.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white font-medium text-white underline">AxisTechGroup</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
