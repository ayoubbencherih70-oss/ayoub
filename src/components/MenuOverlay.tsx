import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const links = [
    { name: "Journal", path: "/" },
    { name: "Dog Gear", path: "/category/dogs" },
    { name: "Cat Objects", path: "/category/cats" },
    { name: "Lookbook", path: "/lookbook" },
    { name: "About", path: "/about" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-ink/25 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 left-0 z-[100] w-full max-w-sm bg-paper shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-ink/10">
              <span className="font-serif text-lg font-semibold tracking-tight text-ink">
                Hound &amp; Whisker
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-ink-light hover:text-ink transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 justify-center">
              {links.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={onClose}
                    className="font-serif text-3xl text-ink hover:text-accent transition-colors block py-1"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="p-8 border-t border-ink/10">
              <p className="text-xs text-ink-light">
                Independent stories on accessories for cats and dogs.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
