import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Section } from "@/components/site-layout";
import { ImageModal, PdfModal } from "@/components/pdf-viewer";

export const Route = createFileRoute("/certificates")({
  component: Certificates,
  head: () => ({
    meta: [
      { title: "Certificates — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "Certificates and achievements of Antony Mathivanan R — NPTEL, workshops, events.",
      },
    ],
  }),
});

type Cert = {
  id: string;
  title: string;
  issuer: string;
  category: "NPTEL" | "Technical" | "Workshop" | "Event";
  type: "image" | "pdf";
  src: string;
};

const CERTS: Cert[] = [
  {
    id: "nptel-soft-skill",
    title: "Soft Skill Development",
    issuer: "NPTEL · IIT Kharagpur",
    category: "NPTEL",
    type: "image",
    src: "/assets/certificates/nptel-soft-skill.jpeg",
  },
  {
    id: "sjc-pitchfest",
    title: "SJC PitchFest 2026 — Third Eye of Indian Currency",
    issuer: "St. Joseph's College (Autonomous)",
    category: "Event",
    type: "image",
    src: "/assets/certificates/sjc-pitchfest-2026.jpeg",
  },
];

const CATEGORIES = ["All", "NPTEL", "Technical", "Workshop", "Event"] as const;

function Certificates() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeImg, setActiveImg] = useState<Cert | null>(null);
  const [activePdf, setActivePdf] = useState<Cert | null>(null);

  const filtered = useMemo(
    () => (cat === "All" ? CERTS : CERTS.filter((c) => c.category === cat)),
    [cat],
  );

  const open = (c: Cert) => (c.type === "image" ? setActiveImg(c) : setActivePdf(c));

  return (
    <Section
      eyebrow="Certificates"
      title="Recognitions & courses"
      subtitle="Tap any certificate to preview it directly in the browser."
    >
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              cat === c
                ? "gradient-primary text-primary-foreground shadow-elegant"
                : "glass text-muted-foreground hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground">No certificates in this category yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => open(c)}
              className="group text-left glass rounded-2xl p-3 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-secondary relative">
                {c.type === "image" ? (
                  <img
                    src={c.src}
                    alt={c.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl gradient-soft">
                    📄
                  </div>
                )}
                <span className="absolute top-2 right-2 text-[10px] px-2 py-1 rounded-full gradient-primary text-primary-foreground font-semibold">
                  {c.category}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-display font-semibold group-hover:text-primary transition-colors line-clamp-2">
                  {c.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{c.issuer}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <ImageModal
        open={activeImg !== null}
        onClose={() => setActiveImg(null)}
        src={activeImg?.src ?? ""}
        title={activeImg?.title ?? ""}
      />
      <PdfModal
        open={activePdf !== null}
        onClose={() => setActivePdf(null)}
        src={activePdf?.src ?? ""}
        title={activePdf?.title ?? ""}
      />
    </Section>
  );
}
