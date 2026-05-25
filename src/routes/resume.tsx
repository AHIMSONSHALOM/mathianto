import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";

export const Route = createFileRoute("/resume")({
  component: Resume,
  head: () => ({
    meta: [
      { title: "Resume — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "Resume of Antony Mathivanan R — MCA student, Python & SQL developer.",
      },
    ],
  }),
});

const RESUME = "/assets/resume/resume.pdf";

const PROFILE = {
  name: "Antony Mathivanan R",
  role: "MCA Student · Python Developer · SQL Developer",
  location: "Tamil Nadu, India",
  email: "antonymathivanan@example.com",
  linkedin: "linkedin.com/in/antony-mathivanan",
  summary:
    "Curious developer focused on building practical AI, data, and automation tools. I enjoy turning messy problems into clean, reliable software — from disease-prediction models to currency-recognition systems for the visually impaired.",
};

const EDUCATION = [
  {
    school: "Master of Computer Applications (MCA)",
    place: "St. Joseph's College",
    period: "2024 — 2026",
    detail: "Specializing in AI, data systems, and full-stack development.",
  },
  {
    school: "B.Sc. Computer Science",
    place: "Undergraduate",
    period: "2021 — 2024",
    detail: "Foundations in programming, databases, and software engineering.",
  },
];

const EXPERIENCE = [
  {
    title: "AI/ML Project Developer",
    org: "Academic & Personal",
    period: "2024 — Present",
    points: [
      "Built a Multiple Disease Prediction System using ML classifiers and Streamlit.",
      "Designed a Third-Eye Indian Currency recognition tool for the visually impaired.",
      "Developed an Invoice Generation System with SQL-backed reporting.",
    ],
  },
  {
    title: "Python & SQL Developer",
    org: "Self-Directed",
    period: "2023 — Present",
    points: [
      "Automation scripts for data cleanup, scraping, and reporting workflows.",
      "Designed normalized SQL schemas and tuned analytical queries.",
    ],
  },
];

const SKILLS = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript", "Java"] },
  { group: "AI / ML", items: ["scikit-learn", "Pandas", "NumPy", "Streamlit"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "SQLite"] },
  { group: "Tools", items: ["Git", "VS Code", "Figma", "Postman"] },
];

const ACHIEVEMENTS = [
  "District-Level Powerlifting Champion",
  "School-Level Football Championship Winner",
  "NPTEL Certified — Soft Skills",
  "Pitchfest 2026 — Third Eye for Indian Currency",
];

function Resume() {
  return (
    <Section
      eyebrow="Resume"
      title="A snapshot of my journey"
      subtitle="A clean, readable summary — no clunky PDF viewer. Download the full PDF anytime."
    >
      <div className="flex flex-wrap gap-3 mb-10">
        <a
          href={RESUME}
          download
          className="gradient-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all"
        >
          ⬇ Download PDF
        </a>
        <a
          href={RESUME}
          target="_blank"
          rel="noreferrer"
          className="glass px-5 py-2.5 rounded-xl text-sm font-semibold hover:text-primary hover:-translate-y-0.5 transition-all shadow-card"
        >
          ↗ Open in new tab
        </a>
      </div>

      {/* Header card */}
      <div className="glass rounded-3xl p-8 sm:p-10 shadow-elegant relative overflow-hidden mb-8 animate-fade-up">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full gradient-primary opacity-20 blur-3xl" />
        <div className="relative">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="text-gradient">{PROFILE.name}</span>
          </h2>
          <p className="mt-2 text-muted-foreground font-medium">{PROFILE.role}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span>📍 {PROFILE.location}</span>
            <span>✉ {PROFILE.email}</span>
            <span>in/ {PROFILE.linkedin}</span>
          </div>
          <p className="mt-6 leading-relaxed max-w-3xl text-foreground/80">
            {PROFILE.summary}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Experience + Education */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Experience">
            <div className="space-y-6">
              {EXPERIENCE.map((e) => (
                <div key={e.title} className="relative pl-5 border-l-2 border-primary/30">
                  <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full gradient-primary shadow-glow" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold">{e.title}</h4>
                    <span className="text-xs text-muted-foreground">{e.period}</span>
                  </div>
                  <p className="text-sm text-primary font-medium mb-2">{e.org}</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Education">
            <div className="space-y-5">
              {EDUCATION.map((ed) => (
                <div key={ed.school} className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="font-semibold">{ed.school}</h4>
                    <p className="text-sm text-primary">{ed.place}</p>
                    <p className="text-sm text-muted-foreground mt-1">{ed.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{ed.period}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: Skills + Achievements */}
        <div className="space-y-6">
          <Card title="Skills">
            <div className="space-y-4">
              {SKILLS.map((s) => (
                <div key={s.group}>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                    {s.group}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <span
                        key={i}
                        className="text-xs font-medium px-3 py-1 rounded-full glass hover:text-primary hover:-translate-y-0.5 transition-all cursor-default"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Achievements">
            <ul className="space-y-3">
              {ACHIEVEMENTS.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm">
                  <span className="mt-1 w-2 h-2 rounded-full gradient-primary shrink-0" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-6 sm:p-7 shadow-card hover:shadow-elegant transition-shadow animate-fade-up">
      <h3 className="font-display text-lg font-bold mb-5 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded-full gradient-primary" />
        {title}
      </h3>
      {children}
    </div>
  );
}
