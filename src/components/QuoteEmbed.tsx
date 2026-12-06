import { motion } from "motion/react";

interface QuoteEmbedProps {
  quote: string;
  author?: string;
  source?: string;
}

export function QuoteEmbed({ quote, author, source }: QuoteEmbedProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="my-14 mx-auto max-w-2xl border-y border-ink/15 py-8 text-center"
    >
      <p className="font-serif text-2xl italic leading-relaxed text-ink md:text-3xl">
        &ldquo;{quote}&rdquo;
      </p>
      {(author || source) && (
        <footer className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-ink-light">
          {author && <span>{author}</span>}
          {author && source && <span aria-hidden="true">·</span>}
          {source && <cite className="not-italic text-ink-light/80">{source}</cite>}
        </footer>
      )}
    </motion.blockquote>
  );
}
