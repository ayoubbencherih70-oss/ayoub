import { useParams, Navigate, Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { articles } from "../data/articles";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { AuthorInfo } from "../components/AuthorInfo";
import { QuoteEmbed } from "../components/QuoteEmbed";
import { ImageEmbed } from "../components/ImageEmbed";
import { FadeImage } from "../components/FadeImage";

export function Post() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  if (!article) {
    return <Navigate to="/" replace />;
  }

  const relatedArticles = articles
    .filter((a) => a.id !== article.id)
    .slice(0, 2);

  let firstParagraphRendered = false;

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />

      {/* Subtle Reading Progress Bar */}
      <motion.div
        className="fixed top-16 left-0 right-0 z-40 h-0.5 origin-left bg-accent"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <main className="flex-1">
        {/* Editorial Hero */}
        <div className="relative h-[62vh] min-h-[440px] w-full overflow-hidden bg-ink">
          <FadeImage
            src={article.coverImage}
            alt={article.coverAlt}
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />

          <div className="absolute bottom-0 left-0 w-full p-6 sm:p-12 md:p-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-4xl"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-paper/85">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.readTime}</span>
              </div>

              <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-paper sm:text-5xl lg:text-6xl">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Article Body */}
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-ink-light hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to journal</span>
            </Link>
          </div>

          <p className="font-serif text-xl sm:text-2xl italic text-ink leading-snug mb-10 pb-10 border-b border-ink/10">
            {article.excerpt}
          </p>

          <div className="space-y-7 text-base sm:text-[17px] leading-[1.75] text-ink-light">
            {article.sections.map((section, idx) => {
              if (section.type === "paragraph") {
                const isLead = !firstParagraphRendered;
                firstParagraphRendered = true;
                return (
                  <p
                    key={idx}
                    className={
                      isLead
                        ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-ink"
                        : undefined
                    }
                  >
                    {section.text}
                  </p>
                );
              }

              if (section.type === "heading") {
                return (
                  <h2
                    key={idx}
                    className="font-serif text-2xl sm:text-3xl font-medium text-ink pt-8 pb-1"
                  >
                    {section.text}
                  </h2>
                );
              }

              if (section.type === "quote") {
                return (
                  <QuoteEmbed
                    key={idx}
                    quote={section.quote}
                    author={section.author}
                    source={section.source}
                  />
                );
              }

              if (section.type === "image") {
                return (
                  <ImageEmbed
                    key={idx}
                    src={section.src}
                    alt={section.alt}
                    caption={section.caption}
                    size={section.size || "wide"}
                  />
                );
              }

              if (section.type === "specs") {
                return (
                  <div
                    key={idx}
                    className="my-12 rounded-sm bg-surface p-6 sm:p-8"
                  >
                    <h3 className="font-serif text-xl font-medium text-ink mb-5">
                      {section.title}
                    </h3>
                    <dl className="divide-y divide-ink/10">
                      {section.rows.map((row) => (
                        <div
                          key={row.attribute}
                          className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                        >
                          <dt className="sm:col-span-3 text-xs font-semibold text-ink">
                            {row.attribute}
                          </dt>
                          <dd className="sm:col-span-4 text-sm font-medium text-accent tabular-nums">
                            {row.detail}
                          </dd>
                          <dd className="sm:col-span-5 text-sm text-ink-light">
                            {row.note}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                );
              }

              return null;
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-2 text-xs text-ink-light border-t border-ink/10 pt-6">
            <span className="font-medium text-ink">Filed under:</span>
            {article.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{tag}</span>
              </span>
            ))}
          </div>

          <AuthorInfo author={article.author} />
        </article>

        {/* Continue Reading */}
        <section className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="border-t border-ink/10 pt-12">
            <h2 className="font-serif text-2xl font-medium text-ink mb-8">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/post/${rel.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-surface mb-4">
                    <FadeImage
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-xs font-medium text-accent mb-1.5">
                    {rel.category} · {rel.readTime}
                  </p>
                  <h3 className="font-serif text-xl text-ink group-hover:text-accent transition-colors">
                    {rel.title}
                  </h3>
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
