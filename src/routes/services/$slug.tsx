import { createFileRoute, useParams, useSearch, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/services/$slug")({
  validateSearch: (search: Record<string, unknown>) => ({
    title: search.title as string | undefined,
    desc: search.desc as string | undefined,
  }),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = useParams({ from: "/services/$slug" });
  const { title, desc } = useSearch({ from: "/services/$slug" });
  const displayTitle = title || slug.replace(/-/g, " ");

  return (
    <main className="min-h-screen bg-white text-ink">
      <Navbar />
      
      <motion.article 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-24"
      >
        <div className="relative h-[50vh] w-full bg-brand-50 flex items-center justify-center">
          <div className="max-w-7xl w-full px-6 text-center">
            <Link to="/" hash="services" className="inline-flex items-center gap-2 text-brand-700 hover:text-brand-900 mb-6 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Services
            </Link>
            <h1 className="font-display text-5xl md:text-6xl font-semibold capitalize text-brand-900">
              {displayTitle}
            </h1>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-6 py-20">
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-4">Description</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {desc || "Detailed description of our professional cleaning service will be available here."}
            </p>
          </section>

          <section className="mt-16 bg-brand-50/50 p-10 rounded-3xl border border-brand-100">
            <h3 className="font-semibold text-ink mb-6 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-600" /> What's Included
            </h3>
            <ul className="space-y-4">
              {["Full surface sanitization", "Eco-friendly products used", "Professional quality guarantee"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" /> {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-16 text-center">
            <Link to="/" hash="book" className="inline-block py-4 px-10 rounded-full bg-brand-600 text-white font-medium hover:bg-brand-700 transition-colors">
              Request this service
            </Link>
          </div>
        </div>
      </motion.article>
      
      <Footer />
    </main>
  );
}
