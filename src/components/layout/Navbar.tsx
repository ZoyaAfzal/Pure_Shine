import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Leaf, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "Home", to: "/" as const },
  { label: "Services", to: "/" as const, hash: "services" },
  { label: "Portfolio", to: "/" as const, hash: "portfolio" },
  { label: "Pricing", to: "/" as const, hash: "pricing" },
  { label: "Contact", to: "/" as const, hash: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-background/85 border-b border-border shadow-[0_1px_0_rgba(0,0,0,0.02)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-brand-800">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600">
            <Leaf className="h-4 w-4 text-white" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-brand-900">
            PureShine
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                hash={l.hash}
                className="story-link text-sm font-medium text-ink/80 hover:text-brand-700"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          hash="book"
          className="hidden md:inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-brand-700 shadow-md hover:shadow-lg active:scale-[0.97]"
        >
          Get In Touch
        </Link>


        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden rounded-full p-2 hover:bg-muted"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    onClick={() => setOpen(false)}
                    to={l.to}
                    hash={l.hash}
                    className="block rounded-lg px-3 py-3 text-base font-medium hover:bg-muted"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <Link
                onClick={() => setOpen(false)}
                to="/"
                hash="book"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-medium text-white"
              >
                Get In Touch
              </Link>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
