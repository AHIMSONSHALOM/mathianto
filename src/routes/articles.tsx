import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Section } from "@/components/site-layout";
import { PdfModal } from "@/components/pdf-viewer";
import articlesHero from "@/assets/articles-hero.jpg";

export const Route = createFileRoute("/articles")({
  component: Articles,
  head: () => ({
    meta: [
      { title: "Articles — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "Articles and research papers by Antony Mathivanan R — read them directly inside the site.",
      },
    ],
  }),
});

const ARTICLES = [
  {
    id: "third-eye",
    title: "Third Eye of Indian Currency",
    desc: "PitchFest 2026 paper on an assistive vision system that recognises Indian currency for visually impaired users.",
    tag: "Accessibility",
    src: "/assets/articles/third-eye-currency-pitchfest.pdf",
  },
  {
    id: "tamil-translation",
    title: "English ↔ Tamil Translation Effectiveness",
    desc: "A comparative study on translation quality between English and Tamil across modern tools.",
    tag: "NLP",
    src: "/assets/articles/english-tamil-translation.pdf",
  },
];

function Articles() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<(typeof ARTICLES)[number] | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES;
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q) ||
        a.tag.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Section
      eyebrow="Articles"
      title="Things I've written"
      subtitle="Read each article inline — no downloads required."
    >
      <div className="relative mb-10 rounded-3xl overflow-hidden glass shadow-elegant animate-fade-up">
        <img
          src={articlesHero}
          alt="Open book with floating pages"
          width={1600}
          height={900}
          className="w-full h-48 sm:h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-7">
          <p className="text-xs tracking-[0.25em] uppercase text-primary font-semibold mb-1">
            Reading room
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Ideas, research & writeups
          </h2>
        </div>
      </div>

      <div className="mb-8 max-w-md">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles…"
          className="w-full px-4 py-3 rounded-xl glass shadow-card focus:outline-none focus:ring-2 focus:ring-primary text-sm"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground">No articles match "{query}".</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => (
            <article
              key={a.id}
              className="group glass rounded-2xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="h-32 rounded-xl gradient-soft flex items-center justify-center mb-5 relative overflow-hidden">
                <span className="text-5xl opacity-80">📄</span>
                <span className="absolute top-2 right-2 text-[10px] px-2 py-1 rounded-full gradient-primary text-primary-foreground font-semibold">
                  PDF
                </span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground font-medium w-fit mb-3">
                {a.tag}
              </span>
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {a.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                {a.desc}
              </p>
              <button
                onClick={() => setActive(a)}
                className="gradient-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold shadow-elegant hover:shadow-glow transition-all w-fit"
              >
                Read Article →
              </button>
            </article>
          ))}
        </div>
      )}

      <PdfModal
        open={active !== null}
        onClose={() => setActive(null)}
        src={active?.src ?? ""}
        title={active?.title ?? ""}
      />
    </Section>
  );
}
