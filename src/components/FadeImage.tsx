import { useState, useEffect, useRef } from "react";
import { cn } from "../lib/utils";

export function FadeImage({ className, src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || "Editorial illustration"}
        className={cn(
          "flex flex-col items-center justify-center bg-surface text-ink-light p-6 text-center",
          className
        )}
      >
        <svg
          className="h-8 w-8 text-ink/30 mb-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <circle cx="8.5" cy="10" r="1.5" />
          <path d="M21 16l-5-5-4 4-2.5-2.5L3 18" />
        </svg>
        {alt && <span className="text-xs max-w-xs leading-relaxed text-ink-light">{alt}</span>}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={cn(
        "transition-all duration-500 ease-out",
        isLoaded ? "opacity-100 blur-0" : "opacity-0 blur-sm",
        className
      )}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
