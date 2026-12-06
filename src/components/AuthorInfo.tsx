import type { Author } from "../data/articles";
import { FadeImage } from "./FadeImage";

interface AuthorInfoProps {
  author: Author;
}

export function AuthorInfo({ author }: AuthorInfoProps) {
  return (
    <div className="mt-20 border-t border-ink/10 pt-10">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
        <FadeImage
          src={author.avatar}
          alt={author.name}
          className="h-24 w-24 rounded-full object-cover shrink-0"
        />
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <span className="text-xs font-medium text-accent mb-1">{author.role}</span>
          <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
            {author.name}
          </h3>
          <p className="mt-2.5 max-w-lg text-sm text-ink-light leading-relaxed">
            {author.bio}
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs font-medium text-ink-light">
            <a href={`mailto:${author.email}`} className="hover:text-accent transition-colors">
              {author.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{author.instagram}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
