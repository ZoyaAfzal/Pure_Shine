import { motion } from "motion/react";
import { fadeUp, stagger } from "@/lib/motion";
import { SectionLabel } from "@/components/shared/SectionLabel";

const POSTS = [
  {
    category: "Kitchen",
    read: "5 min read",
    title: "10 rules for a pantry that stays organized",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Closet",
    read: "7 min read",
    title: "Build a capsule wardrobe in one weekend",
    img: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Mindset",
    read: "4 min read",
    title: "The decluttering myth nobody talks about",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
];

export function Blog() {
  return (
    <section id="blog" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <SectionLabel>Journal</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-semibold leading-[1.02]">
            Tips & <span className="italic text-brand-600">inspiration.</span>
          </h2>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {POSTS.map((p) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-brand-100">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-brand-700">
                {p.category} · <span className="text-muted-foreground">{p.read}</span>
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-ink">
                {p.title}
              </h3>
              <a
                href="#"
                className="story-link mt-4 inline-block w-fit text-sm font-medium text-brand-700"
              >
                Read More +
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
