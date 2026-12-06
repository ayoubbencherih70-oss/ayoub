import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Lightbox } from "../components/Lightbox";
import { FadeImage } from "../components/FadeImage";
import { lookbookItems } from "../data/lookbook";
import { cn } from "../lib/utils";

type SpeciesFilter = "all" | "dogs" | "cats";

const filterLabels: { id: SpeciesFilter; label: string }[] = [
  { id: "all", label: "All Objects" },
  { id: "dogs", label: "For Dogs" },
  { id: "cats", label: "For Cats" }
];

export function Lookbook() {
  const [filter, setFilter] = useState<SpeciesFilter>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? lookbookItems
      : lookbookItems.filter((item) => item.species === filter || item.species === "both");

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 border-b border-ink/10 pb-10 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="text-xs font-medium text-accent mb-3">Studio Archive</p>
              <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Companion Object Lookbook
              </h1>
              <p className="mt-4 text-base text-ink-light max-w-2xl leading-relaxed">
                Selected photographic studies of bridle leatherwork, waxed-canvas harnesses, felted merino caves, and raw sisal enrichment. Click any plate to inspect full resolution.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter lookbook by companion"
              className="flex items-center gap-1 rounded-lg bg-surface p-1 w-fit shrink-0"
            >
              {filterLabels.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={cn(
                    "px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent",
                    filter === tab.id
                      ? "bg-paper text-ink shadow-xs"
                      : "text-ink-light hover:text-ink"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface cursor-zoom-in mb-4 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <FadeImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </button>

                <div className="flex items-center justify-between gap-2 text-xs text-ink-light mb-1.5">
                  <span className="text-accent font-medium">{item.material}</span>
                </div>

                <h2 className="font-serif text-xl text-ink mb-1">{item.title}</h2>

                <p className="text-xs text-ink-light tabular-nums mb-3">
                  {item.dimensions}
                </p>

                <p className="text-sm text-ink-light leading-relaxed mb-4">
                  {item.caption}
                </p>

                <div className="mt-auto pt-3 border-t border-ink/10 flex items-center justify-between text-xs">
                  <Link
                    to={`/post/${item.articleSlug}`}
                    className="font-medium text-accent hover:underline underline-offset-4"
                  >
                    Read field notes &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="text-ink-light hover:text-ink transition-colors"
                  >
                    Inspect plate
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
<Lightbox
          isOpen={selectedIndex !== null}
          onClose={() => setSelectedIndex(null)}
          src={selectedIndex !== null ? visibleItems[selectedIndex].src : ""}
          alt={selectedIndex !== null ? visibleItems[selectedIndex].alt : ""}
          caption={selectedIndex !== null ? visibleItems[selectedIndex].caption : ""}
          affiliateUrl={selectedIndex !== null ? visibleItems[selectedIndex].affiliateUrl : undefined}
        />
      </div>
  );
}
