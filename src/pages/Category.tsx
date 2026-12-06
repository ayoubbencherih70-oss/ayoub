import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { articles } from "../data/articles";
import { lookbookItems } from "../data/lookbook";
import { ArticleCard } from "../components/ArticleCard";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FadeImage } from "../components/FadeImage";

interface CategoryProps {
  species: "dogs" | "cats";
}

const categoryMeta = {
  dogs: {
    kicker: "Canine Field Notes",
    title: "Dog Gear & Saddlery",
    description:
      "Vegetable-tanned collars, sternum-clearing Y-front harnesses, braided cotton leads, and breathable waxed-cotton outerwear tested on damp trails."
  },
  cats: {
    kicker: "Feline Domestic Objects",
    title: "Cat Objects & Enrichment",
    description:
      "Whisker-safe elevated stoneware, breathable merino felt sanctuaries, and zero-plastic walnut and sisal play tools crafted for indoor life."
  }
};

export function Category({ species }: CategoryProps) {
  const meta = categoryMeta[species];
  const matchingArticles = articles.filter(
    (a) => a.species === species || a.species === "both"
  );
  const matchingLookbook = lookbookItems.filter(
    (item) => item.species === species || item.species === "both"
  );

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16">
          <motion.div
            key={species}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl border-b border-ink/10 pb-10"
          >
            <p className="text-xs font-medium text-accent mb-3">{meta.kicker}</p>
            <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {meta.title}
            </h1>
            <p className="mt-4 text-base text-ink-light leading-relaxed sm:text-lg">
              {meta.description}
            </p>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {matchingArticles.map((article, idx) => (
              <ArticleCard key={article.id} article={article} index={idx} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="border-t border-ink/10 pt-12">
            <div className="mb-8 flex items-baseline justify-between">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Studio Plates
              </h2>
              <Link
                to="/lookbook"
                className="text-sm font-medium text-accent hover:underline underline-offset-4"
              >
                View full lookbook &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {matchingLookbook.map((item) => (
                <Link
                  key={item.id}
                  to={`/post/${item.articleSlug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-surface mb-3">
                    <FadeImage
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="font-serif text-lg text-ink group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-light">{item.material}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
