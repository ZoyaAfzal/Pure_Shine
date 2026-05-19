import { createFileRoute, useParams, useSearch, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/projects/$slug")({
  validateSearch: (search: Record<string, unknown>) => ({
    img: search.img as string | undefined,
    category: search.category as string | undefined,
  }),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = useParams({ from: "/projects/$slug" });
  const { img, category } = useSearch({ from: "/projects/$slug" });
  const title = slug.replace(/-/g, " ");
  const displayImg = img || "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=2000&q=80";

  return (
    <main className="min-h-screen bg-white text-ink">
      <Navbar />
      
      <motion.article 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-24"
      >
        {/* Editorial Header */}
        <div className="relative h-[60vh] w-full overflow-hidden">
          <img
            src={displayImg}
            alt={title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-12 left-0 w-full px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
              <Link to="/" hash="portfolio" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to Portfolio
              </Link>
              <p className="text-white/90 font-medium mb-2 uppercase tracking-widest text-sm">{category || "Project"}</p>
              <h1 className="font-display text-5xl md:text-7xl font-semibold capitalize text-white">
                {title}
              </h1>
            </div>
          </div>
        </div>
        {/* ... rest of the content remains the same */}


        {/* Content Section */}
        <div className="mx-auto max-w-5xl px-6 py-20 grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16">
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-700 mb-4">Project Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience the transformation as we bring a pristine, professional shine to your living space. 
                This project focused on restoring the original beauty of the home using our signature 
                eco-friendly deep cleaning process.
              </p>
            </section>

            <section className="bg-brand-50/50 p-10 rounded-3xl border border-brand-100">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-700 mb-4">The Challenge</h2>
              <p className="text-muted-foreground leading-relaxed">
                The space faced challenges with stubborn build-up and a lack of consistency 
                in maintenance. Our goal was to revitalize every surface, ensuring 
                not just aesthetic appeal but also a healthier living environment.
              </p>
            </section>
          </div>

          {/* Sidebar Stats */}
          <aside className="lg:col-span-1 space-y-8">
            <div className="p-8 rounded-3xl bg-white border border-brand-100 shadow-sm">
              <h3 className="font-semibold text-ink mb-6 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-600" /> Key Results
              </h3>
              <ul className="space-y-4">
                {["Deep sanitized surfaces", "Restored material lustre", "Eco-safe environment"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-brand-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/" hash="book" className="block w-full py-4 rounded-full bg-brand-600 text-center text-sm font-medium text-white hover:bg-brand-700 transition-colors">
              Request this service
            </Link>
          </aside>
        </div>
      </motion.article>
      
      <Footer />
    </main>
  );
}
