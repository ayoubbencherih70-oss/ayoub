import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper py-14 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <Link to="/" className="font-serif text-xl font-semibold tracking-tight text-ink w-fit">
              Hound &amp; Whisker
            </Link>
            <p className="text-sm text-ink-light max-w-xs leading-relaxed">
              Field notes, material benchmarks, and quiet design stories on accessories for dogs and cats.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold tracking-wide text-ink">Sections</h4>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              <Link to="/" className="text-sm text-ink-light hover:text-accent transition-colors w-fit">
                Journal
              </Link>
              <Link to="/category/dogs" className="text-sm text-ink-light hover:text-accent transition-colors w-fit">
                Dog Gear
              </Link>
              <Link to="/category/cats" className="text-sm text-ink-light hover:text-accent transition-colors w-fit">
                Cat Objects
              </Link>
              <Link to="/lookbook" className="text-sm text-ink-light hover:text-accent transition-colors w-fit">
                Lookbook
              </Link>
              <Link to="/about" className="text-sm text-ink-light hover:text-accent transition-colors w-fit">
                About &amp; Testing
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold tracking-wide text-ink">Editorial Desk</h4>
            <div className="flex flex-col gap-2.5 text-sm text-ink-light">
              <a
                href="mailto:clara@houndandwhisker.journal"
                className="hover:text-accent transition-colors w-fit"
              >
                clara@houndandwhisker.journal
              </a>
              <span>Instagram · @houndandwhisker</span>
              <span>Independent field testing · Portland &amp; Bristol</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-8 sm:flex-row text-center sm:text-left">
          <p className="text-xs text-ink-light">
            &copy; {new Date().getFullYear()} Hound &amp; Whisker. All rights reserved.
          </p>
          <p className="text-xs text-ink-light">
           As an amazon associate I earn from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
