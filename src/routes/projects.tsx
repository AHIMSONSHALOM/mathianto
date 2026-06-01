import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";

export const Route = createFileRoute("/projects")({
  component: Projects,
  head: () => ({
    meta: [
      { title: "Projects — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "Software projects built by Antony Mathivanan R, including the Invoice Generator System.",
      },
    ],
  }),
});

const PROJECTS = [
  {
    id: "invoice-generator",
    title: "Invoice Generator System",
    desc: "A system to create, manage and generate professional invoices with itemised billing and exportable documents.",
    tag: "Full Stack",
    icon: "🧾",
    href: "https://github.com/haripaul28122004/Invoice-Generator-System-.git",
    demo: "https://invoice-generator-system-bray.onrender.com",
  },
  {
    id: "multi-disease-prediction",
    title: "Multiple Disease Prediction",
    desc: "A machine learning-based system that predicts the likelihood of multiple diseases from patient symptoms and clinical data.",
    tag: "Machine Learning",
    icon: "🩺",
    href: "",
    demo: "https://multi-disease-prediction-project.onrender.com",
  },
];

function Projects() {
  return (
    <Section
      eyebrow="Projects"
      title="Things I've built"
      subtitle="A selection of projects with source code on GitHub."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <article
            key={p.id}
            className="group glass rounded-2xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all flex flex-col"
          >
            <div className="h-32 rounded-xl gradient-soft flex items-center justify-center mb-5 relative overflow-hidden">
              <span className="text-5xl opacity-80">{p.icon}</span>
              <span className="absolute top-2 right-2 text-[10px] px-2 py-1 rounded-full gradient-primary text-primary-foreground font-semibold">
                GitHub
              </span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground font-medium w-fit mb-3">
              {p.tag}
            </span>
            <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
              {p.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold shadow-elegant hover:shadow-glow transition-all w-fit"
              >
                Live Demo →
              </a>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-sm font-semibold border border-border hover:bg-accent transition-all w-fit"
                >
                  GitHub
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
