import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { articles } from "../data/articles";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setQuery("");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();
  const results =
    trimmed.length > 0
      ? articles.filter(
          (a) =>
            a.title.toLowerCase().includes(trimmed) ||
            a.excerpt.toLowerCase().includes(trimmed) ||
            a.category.toLowerCase().includes(trimmed) ||
            a.tags.some((t) => t.toLowerCase().includes(trimmed))
        )
      : articles;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-paper/95 backdrop-blur-md flex flex-col"
        >
          <div className="flex justify-end p-6">
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-ink-light hover:text-ink transition-colors"
              aria-label="Close search"
            >
              <X className="h-7 w-7" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-24">
            <div className="mx-auto max-w-3xl pt-6">
              <div className="relative">
                <Search
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-6 text-ink-light"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  placeholder="Search collars, harnesses, stoneware, sisal..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent border-b-2 border-ink/20 py-4 pl-10 pr-4 text-2xl sm:text-3xl font-serif text-ink placeholder:text-ink/35 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div className="mt-10 flex flex-col divide-y divide-ink/10">
                {results.length === 0 && (
                  <p className="py-8 text-ink-light text-base">
                    No essays matched &ldquo;{query}&rdquo;. Try searching for leather, harness, stoneware, or wool.
                  </p>
                )}
                {results.map((article) => (
                  <Link
                    key={article.id}
                    to={`/post/${article.slug}`}
                    onClick={onClose}
                    className="group py-6 block focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-ink-light mb-1.5">
                      <span className="text-accent">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors mb-1.5">
                      {article.title}
                    </h3>
                    <p className="text-sm text-ink-light line-clamp-2">{article.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
