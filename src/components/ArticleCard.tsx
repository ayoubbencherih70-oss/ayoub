import { Link } from "react-router-dom";
import { motion } from "motion/react";
import type { Article } from "../data/articles";
import { cn } from "../lib/utils";
import { FadeImage } from "./FadeImage";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  index: number;
}

export function ArticleCard({ article, featured = false, index }: ArticleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group flex flex-col gap-6",
        featured ? "lg:flex-row lg:items-stretch lg:gap-12" : ""
      )}
    >
      <Link
        to={`/post/${article.slug}`}
        className={cn(
          "block overflow-hidden rounded-sm bg-surface focus-visible:outline-2 focus-visible:outline-accent",
          featured ? "aspect-[16/9] lg:aspect-auto lg:w-3/5 lg:min-h-[420px]" : "aspect-[4/3] w-full"
        )}
      >
        <FadeImage
          src={article.coverImage}
          alt={article.coverAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          loading={featured ? "eager" : "lazy"}
        />
      </Link>

      <div
        className={cn(
          "flex flex-col justify-center",
          featured ? "lg:w-2/5 py-2" : ""
        )}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-light">
          <span className="text-accent">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.readTime}</span>
        </div>

        <Link
          to={`/post/${article.slug}`}
          className="group-hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <h2
            className={cn(
              "font-serif leading-tight text-ink group-hover:text-accent transition-colors duration-150",
              featured ? "text-3xl sm:text-4xl lg:text-5xl mb-4" : "text-2xl mb-3"
            )}
          >
            {article.title}
          </h2>
        </Link>

        <p
          className={cn(
            "text-ink-light leading-relaxed",
            featured ? "text-base sm:text-lg mb-6" : "text-sm mb-5 line-clamp-3"
          )}
        >
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4">
          <div className="flex items-center gap-3">
            <FadeImage
              src={article.author.avatar}
              alt={article.author.name}
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="text-xs font-medium text-ink">{article.author.name}</span>
          </div>
          <Link
            to={`/post/${article.slug}`}
            className="text-xs font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Read essay
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
