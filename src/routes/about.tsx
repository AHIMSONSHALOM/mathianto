import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "About Antony Mathivanan R — passionate Python and SQL developer focused on AI, databases, and modern software.",
      },
    ],
  }),
});

const FACTS = [
  { k: "Role", v: "Python & SQL Developer" },
  { k: "Education", v: "MCA Student" },
  { k: "Focus", v: "AI, Databases, Software" },
  { k: "Location", v: "Tamil Nadu, India" },
];

function About() {
  return (
    <Section eyebrow="About" title="A short introduction" >
      <div className="grid md:grid-cols-5 gap-6">
        <div className="md:col-span-3 glass rounded-2xl p-8 shadow-card animate-fade-up">
          <p className="text-muted-foreground leading-relaxed text-lg">
            I am <span className="font-semibold text-foreground">Antony Mathivanan R</span>,
            a passionate Python and SQL developer with a strong interest in software
            development, databases, and AI technologies. I enjoy building modern
            applications, learning new technologies, and improving my problem-solving
            skills.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            I focus on creating efficient, user-friendly, and innovative digital
            solutions while continuously growing as a developer — from healthcare
            machine learning to assistive vision and everyday business tools.
          </p>
        </div>
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {FACTS.map((f) => (
            <div
              key={f.k}
              className="glass rounded-2xl p-5 shadow-card hover:-translate-y-1 hover:shadow-elegant transition-all"
            >
              <p className="text-xs uppercase tracking-widest text-primary font-semibold">
                {f.k}
              </p>
              <p className="mt-2 font-display font-semibold">{f.v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <Pillar title="What I build" desc="ML web apps, invoice tools, accessibility-focused vision systems and clean dashboards." />
        <Pillar title="How I work" desc="Clarity over cleverness. Small commits. Strong fundamentals. Always shipping." />
        <Pillar title="What's next" desc="Deepening AI and SQL expertise — and contributing to meaningful product teams." />
      </div>
    </Section>
  );
}

function Pillar({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-2xl p-6 shadow-card hover:-translate-y-1 hover:shadow-elegant transition-all">
      <h3 className="font-display text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{desc}</p>
    </div>
  );
}
