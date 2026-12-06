import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { defaultAuthor } from "../data/articles";
import { FadeImage } from "../components/FadeImage";

const testingStandards = [
  {
    index: "01.",
    title: "Six-Month Field Wear",
    description:
      "Every collar, harness, and field coat spends at least two seasons outdoors across salt beaches, wet brush, and city pavement before we publish a note."
  },
  {
    index: "02.",
    title: "Hardware & Load Inspection",
    description:
      "We measure leather thickness with brass calipers, inspect trigger snap springs for grit seizure, and verify cat breakaway release thresholds."
  },
  {
    index: "03.",
    title: "Natural Material Provenance",
    description:
      "Preference goes to vegetable-tanned hides, unbleached merino wool, raw sisal, oiled hardwoods, and lead-free vitrified stoneware."
  }
];

export function About() {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !note.trim()) return;
    setSent(true);
    setName("");
    setNote("");
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start"
          >
            <div className="lg:col-span-5">
              <div className="aspect-square overflow-hidden rounded-sm bg-surface lg:sticky lg:top-24">
                <FadeImage
                  src={defaultAuthor.avatar}
                  alt="Editor Clara Vance measuring leather collar hardware beside a tabby cat at her oak workbench"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <p className="text-xs font-medium text-accent mb-3">About the Journal</p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-ink mb-6 tracking-tight">
                Craft, comfort, and companion objects.
              </h1>

              <div className="space-y-5 text-base leading-relaxed text-ink-light">
                <p className="font-serif text-xl sm:text-2xl italic text-ink leading-snug mb-6">
                  {defaultAuthor.bio}
                </p>
                <p>
                  Hound &amp; Whisker began in a small Bristol studio after one too many snapped plastic leash clips and frayed nylon cat wands. Alongside my whippet, Milo, and tortoiseshell cat, Fig, I started documenting the saddlers, ceramicists, and textile mills making quiet, repairable gear for animals.
                </p>
                <p>
                  We accept zero sponsored placements. Every buckle, ceramic glaze, and merino cave featured in these pages is measured, washed, and lived with before a single word is filed.
                </p>
              </div>

              {/* Editorial Methodology */}
              <div className="mt-14 border-t border-ink/10 pt-10">
                <h2 className="font-serif text-2xl font-medium text-ink mb-6">
                  How We Test Accessories
                </h2>
                <div className="divide-y divide-ink/10">
                  {testingStandards.map((item) => (
                    <div key={item.index} className="py-5 first:pt-0">
                      <h3 className="font-serif text-lg text-ink mb-1.5">
                        <span className="text-accent mr-2 tabular-nums">{item.index}</span>
                        {item.title}
                      </h3>
                      <p className="text-sm text-ink-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggest an Object / Inquiry Form */}
              <div className="mt-14 rounded-sm bg-surface p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-ink mb-2">
                  Suggest a Maker or Object
                </h2>
                <p className="text-sm text-ink-light mb-6">
                  Know a small saddlery workshop, potter, or weaver crafting pet goods? Send a studio note directly to {defaultAuthor.email}.
                </p>

                {sent ? (
                  <p className="text-sm font-medium text-accent">
                    Thank you. Your workshop suggestion has been logged for our next quarterly review.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="maker-name" className="block text-xs font-medium text-ink mb-1.5">
                        Your Name or Workshop
                      </label>
                      <input
                        id="maker-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Rowan Saddlery"
                        className="w-full rounded-md border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-light/60 focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="maker-note" className="block text-xs font-medium text-ink mb-1.5">
                        Object &amp; Material Notes
                      </label>
                      <textarea
                        id="maker-note"
                        rows={3}
                        required
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Tell us about the collar, harness, bed, or bowl..."
                        className="w-full rounded-md border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-light/60 focus:border-accent focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-paper hover:bg-accent/90 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      Send Note
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
