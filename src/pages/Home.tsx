import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { articles } from "../data/articles";
import { ArticleCard } from "../components/ArticleCard";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { cn } from "../lib/utils";

type FilterOption = "All" | "Dog Gear" | "Cat Objects" | "Materials & Care";

const filterOptions: FilterOption[] = ["All", "Dog Gear", "Cat Objects", "Materials & Care"];

const sizingBenchmarks = [
  {
    item: "Sighthound & Collar Width",
    spec: "25 mm bridle strap",
    guideline: "Fits two flat fingers under the jaw; spreads load across 3 cervical vertebrae.",
    slug: "bridle-leather-collars-and-solid-brass"
  },
  {
    item: "Y-Front Harness Clearance",
    spec: "3–4 cm behind elbow",
    guideline: "Leaves scapula rotation unobstructed while anchoring tension over the sternum.",
    slug: "y-front-harnesses-and-shoulder-mechanics"
  },
  {
    item: "Feline Stoneware Elevation",
    spec: "8.5–10.0 cm rim · 15 cm dish",
    guideline: "Shallow open geometry prevents whisker fatigue and keeps posture neutral.",
    slug: "elevated-stoneware-and-merino-caves"
  },
  {
    item: "Cat Breakaway Hardware",
    spec: "2.2–3.0 kg release force",
    guideline: "Releases reliably under snag tension for outdoor or multi-cat households.",
    slug: "tactile-enrichment-walnut-sisal-hemp"
  }
];

export function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredArticle = articles[0];
  const filteredArticles =
    activeFilter === "All"
      ? articles.slice(1)
      : articles.filter((a) => a.category === activeFilter);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />

      <main className="flex-1">
        {/* Editorial Hero + Lead Story */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 max-w-3xl"
          >
            <p className="text-xs font-medium text-accent mb-3">
              Issue 09 · Autumn Field Notes
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Thoughtful objects for <span className="italic text-accent">cats &amp; dogs</span>.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-light sm:text-lg max-w-2xl">
              Essays, material benchmarks, and studio studies on bridle leather collars, ergonomic harnesses, whisker-safe stoneware, and natural home textiles.
            </p>
          </motion.div>

          <ArticleCard article={featuredArticle} featured index={0} />
        </section>

        {/* Filtered Essays Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 border-b border-ink/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-baseline gap-3">
              <h2 className="font-serif text-2xl font-medium text-ink">
                {activeFilter === "All" ? "Latest Field Notes" : activeFilter}
              </h2>
              <span className="text-xs text-ink-light tabular-nums">
                {filteredArticles.length} {filteredArticles.length === 1 ? "essay" : "essays"}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-surface p-1 w-fit"
            >
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === option}
                  onClick={() => setActiveFilter(option)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent",
                    activeFilter === option
                      ? "bg-paper text-ink shadow-xs"
                      : "text-ink-light hover:text-ink"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {filteredArticles.map((article, idx) => (
              <ArticleCard key={article.id} article={article} index={idx + 1} />
            ))}
          </div>
        </section>

        {/* Fit & Material Reference Index */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="border-t border-ink/10 pt-14">
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-serif text-3xl font-medium text-ink">
                  Fit &amp; Material Reference
                </h2>
                <p className="mt-2 text-sm text-ink-light max-w-xl">
                  Key ergonomic measurements and material standards drawn from our seasonal trials.
                </p>
              </div>
              <Link
                to="/lookbook"
                className="text-sm font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Browse studio lookbook &rarr;
              </Link>
            </div>

            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {sizingBenchmarks.map((row) => (
                <div
                  key={row.item}
                  className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <Link
                      to={`/post/${row.slug}`}
                      className="font-serif text-lg text-ink hover:text-accent transition-colors"
                    >
                      {row.item}
                    </Link>
                  </div>
                  <div className="sm:col-span-3 text-sm font-medium text-ink tabular-nums">
                    {row.spec}
                  </div>
                  <div className="sm:col-span-5 text-sm text-ink-light leading-relaxed">
                    {row.guideline}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reader Dispatch */}
        <section className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-surface px-6 py-10 sm:px-12 sm:py-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                Monthly Workshop Dispatch
              </h2>
              <p className="mt-2 text-sm text-ink-light leading-relaxed">
                Receive new care guides, small-maker saddlery profiles, and seasonal accessory notes once a month.
              </p>
            </div>

            {subscribed ? (
              <p className="text-sm font-medium text-accent">
                You are subscribed to the next monthly dispatch.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-md border border-ink/15 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-light/60 focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-paper hover:bg-accent/90 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
