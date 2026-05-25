import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";

export const Route = createFileRoute("/skills")({
  component: Skills,
  head: () => ({
    meta: [
      { title: "Skills — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "Skills and tech stack of Antony Mathivanan R: Python, SQL, HTML, CSS, JavaScript, databases, problem solving.",
      },
    ],
  }),
});

const SKILLS = [
  { name: "Python", level: 90 },
  { name: "SQL", level: 88 },
  { name: "Database Management", level: 85 },
  { name: "HTML", level: 92 },
  { name: "CSS", level: 88 },
  { name: "JavaScript", level: 78 },
  { name: "Problem Solving", level: 87 },
];

const STACK = [
  { icon: "🐍", name: "Python" },
  { icon: "🗄", name: "SQL" },
  { icon: "🌐", name: "HTML5" },
  { icon: "🎨", name: "CSS3" },
  { icon: "⚡", name: "JavaScript" },
  { icon: "🧠", name: "Machine Learning" },
  { icon: "📊", name: "Databases" },
  { icon: "🔧", name: "Git & GitHub" },
];

function Skills() {
  return (
    <Section
      eyebrow="Skills"
      title="What I work with"
      subtitle="Languages, tools and concepts I use to ship reliable software."
    >
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {SKILLS.map((s, i) => (
            <div
              key={s.name}
              className="glass rounded-2xl p-5 shadow-card hover:shadow-elegant transition-all animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">{s.name}</span>
                <span className="text-sm text-primary font-semibold">{s.level}%</span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full gradient-primary rounded-full transition-all duration-1000"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-primary font-semibold mb-4">
            Tech stack
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {STACK.map((t) => (
              <div
                key={t.name}
                className="glass rounded-2xl p-5 shadow-card text-center hover:-translate-y-1 hover:shadow-elegant transition-all"
              >
                <div className="text-3xl mb-2">{t.icon}</div>
                <p className="text-sm font-semibold">{t.name}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 glass rounded-2xl p-6 shadow-card">
            <h3 className="font-display text-xl font-semibold mb-2">
              Currently exploring
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Machine learning workflows, advanced SQL patterns, and modern
              full-stack development with React.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
