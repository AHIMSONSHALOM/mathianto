import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";
import { PdfFrame } from "@/components/pdf-viewer";

export const Route = createFileRoute("/resume")({
  component: Resume,
  head: () => ({
    meta: [
      { title: "Resume — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "View and download the resume of Antony Mathivanan R — Python & SQL developer.",
      },
    ],
  }),
});

const RESUME = "/assets/resume/resume.pdf";

function Resume() {
  return (
    <Section
      eyebrow="Resume"
      title="My resume"
      subtitle="Preview it right here — or open it fullscreen or download a copy."
    >
      <div className="flex flex-wrap gap-3 mb-6">
        <a
          href={RESUME}
          target="_blank"
          rel="noreferrer"
          className="gradient-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all"
        >
          ⛶ Fullscreen
        </a>
        <a
          href={RESUME}
          download
          className="glass px-5 py-2.5 rounded-xl text-sm font-semibold hover:text-primary hover:-translate-y-0.5 transition-all shadow-card"
        >
          ⬇ Download
        </a>
      </div>

      <div className="glass rounded-2xl p-2 sm:p-3 shadow-elegant">
        <PdfFrame
          src={RESUME}
          title="Antony Mathivanan R — Resume"
          className="w-full h-[75vh] sm:h-[85vh] rounded-xl bg-card"
        />
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Trouble viewing on mobile?{" "}
        <a href={RESUME} target="_blank" rel="noreferrer" className="text-primary underline">
          Open in a new tab
        </a>
        .
      </p>
    </Section>
  );
}
