import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import profileImg from "@/assets/profile.png";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Antony Mathivanan R — Python & SQL Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Antony Mathivanan R, MCA student and Python/SQL developer building disease prediction, invoice and assistive tech projects.",
      },
      { property: "og:title", content: "Antony Mathivanan R — Portfolio" },
      {
        property: "og:description",
        content: "MCA Student · Python Developer · SQL Developer",
      },
    ],
  }),
});

const ROLES = [
  "MCA Student",
  "Python Developer",
  "SQL Developer",
  "Problem Solver",
];

const SKILLS = [
  { name: "Python", level: 90 },
  { name: "SQL", level: 85 },
  { name: "HTML", level: 92 },
  { name: "CSS", level: 88 },
  { name: "Problem Solving", level: 87 },
];

const PROJECTS = [
  {
    title: "Multiple Disease Prediction System",
    desc: "Machine learning powered web app that predicts diabetes, heart disease and Parkinson's from clinical inputs.",
    tags: ["Python", "ML", "Streamlit"],
  },
  {
    title: "Invoice Generation System",
    desc: "Automated invoice management built with Python & SQL — generate, store, and export professional invoices in seconds.",
    tags: ["Python", "SQL", "PDF"],
  },
  {
    title: "Third Eye for Indian Currency",
    desc: "Assistive vision system that recognizes Indian currency notes for visually impaired users using image processing.",
    tags: ["Python", "OpenCV", "Accessibility"],
  },
];

const ACHIEVEMENTS = [
  {
    title: "District Level Powerlifting Champion",
    desc: "Recognized at the district level for strength athletics and dedicated training.",
    icon: "🏆",
  },
  {
    title: "School Level Football Championship",
    desc: "Part of the championship-winning school football team — teamwork and grit.",
    icon: "⚽",
  },
];

function Portfolio() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-4">
          <nav className="glass rounded-2xl px-5 py-3 flex items-center justify-between shadow-card">
            <a href="#home" className="font-display font-bold text-lg">
              <span className="text-gradient">Antony</span>
              <span className="text-foreground">.dev</span>
            </a>
            <ul className="hidden md:flex items-center gap-7 text-sm font-medium">
              {["About", "Skills", "Projects", "Achievements", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/resume.pdf"
              download
              className="hidden md:inline-flex gradient-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold shadow-elegant hover:scale-105 transition-transform"
            >
              Resume
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg hover:bg-accent"
              aria-label="Toggle menu"
            >
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground" />
            </button>
          </nav>
          {menuOpen && (
            <div className="md:hidden glass mt-2 rounded-2xl p-4 flex flex-col gap-3 shadow-card">
              {["About", "Skills", "Projects", "Achievements", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-muted-foreground hover:text-primary"
                >
                  {l}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-16 gradient-hero"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center w-full">
          <div className="animate-fade-up order-2 md:order-1">
            <p className="text-sm font-medium tracking-widest uppercase text-primary mb-4">
              Hello, I'm
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Antony <br />
              <span className="text-gradient">Mathivanan R</span>
            </h1>
            <div className="h-10 mt-6 relative">
              {ROLES.map((r, i) => (
                <span
                  key={r}
                  className={`absolute left-0 text-lg sm:text-xl text-muted-foreground transition-all duration-500 ${
                    i === roleIdx
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3"
                  }`}
                >
                  <span className="text-primary font-semibold">▹</span> {r}
                </span>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">
              Building clean, useful software with Python and SQL — from
              healthcare ML to assistive tech and everyday business tools.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/resume.pdf"
                download
                className="gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                Download Resume
              </a>
              <a
                href="https://www.linkedin.com/in/antony-mathivanan-b1a297319"
                target="_blank"
                rel="noreferrer"
                className="glass px-6 py-3 rounded-xl font-semibold text-foreground hover:text-primary hover:-translate-y-0.5 transition-all shadow-card"
              >
                LinkedIn →
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative animate-float">
              <div className="absolute -inset-6 gradient-primary rounded-full blur-3xl opacity-30" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden glass p-2 shadow-elegant">
                <div className="w-full h-full rounded-full overflow-hidden gradient-soft">
                  <img
                    src={profileImg}
                    alt="Portrait of Antony Mathivanan R"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 glass px-4 py-2 rounded-xl text-sm font-semibold shadow-card">
                <span className="text-primary">●</span> Available for work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About" title="A short introduction">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <h3 className="font-display text-xl font-semibold mb-3">Who I am</h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm an MCA student passionate about turning ideas into reliable
              software. I enjoy backend logic, data, and crafting interfaces
              that feel effortless.
            </p>
          </Card>
          <Card>
            <h3 className="font-display text-xl font-semibold mb-3">
              Career objective
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To grow as a Python and SQL developer, contribute to meaningful
              products, and keep sharpening my problem-solving craft alongside
              great engineers.
            </p>
          </Card>
          <Card>
            <h3 className="font-display text-xl font-semibold mb-3">
              Education
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Currently pursuing my Master of Computer Applications (MCA),
              focused on software engineering, databases, and applied machine
              learning.
            </p>
          </Card>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" eyebrow="Skills" title="What I work with">
        <div className="grid sm:grid-cols-2 gap-5">
          {SKILLS.map((s, i) => (
            <div
              key={s.name}
              className="glass rounded-2xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold">{s.name}</span>
                <span className="text-sm text-primary font-semibold">
                  {s.level}%
                </span>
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
      </Section>

      {/* Projects */}
      <Section id="projects" eyebrow="Projects" title="Things I've built">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group glass rounded-2xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-2 transition-all relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity gradient-soft -z-10" />
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-bold mb-5 shadow-elegant">
                {p.title.charAt(0)}
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Resume */}
      <Section id="resume" eyebrow="Resume" title="Want the full story?">
        <div className="glass rounded-3xl p-10 sm:p-14 text-center shadow-card relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full gradient-primary opacity-20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full gradient-primary opacity-20 blur-3xl" />
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3 relative">
            Grab my resume
          </h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-7 relative">
            Education, projects, skills and contact details — all in one tidy
            PDF.
          </p>
          <a
            href="/resume.pdf"
            download
            className="relative inline-flex gradient-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all"
          >
            ⬇ Download Resume
          </a>
        </div>
      </Section>

      {/* Achievements */}
      <Section id="achievements" eyebrow="Achievements" title="Beyond the screen">
        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((a) => (
            <div
              key={a.title}
              className="glass rounded-2xl p-7 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all flex gap-5"
            >
              <div className="text-4xl">{a.icon}</div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-1">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {a.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Let's connect">
        <div className="grid md:grid-cols-3 gap-5">
          <ContactCard
            label="Email"
            value="antonymathivanan@gmail.com"
            href="mailto:antonymathivanan@gmail.com"
            icon="✉"
          />
          <ContactCard
            label="LinkedIn"
            value="antony-mathivanan"
            href="https://www.linkedin.com/in/antony-mathivanan-b1a297319"
            icon="in"
          />
          <ContactCard label="Location" value="India" icon="◉" />
        </div>
      </Section>

      <footer className="border-t border-border mt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Antony Mathivanan R. All rights reserved.</p>
          <p>
            Crafted with <span className="text-primary">♥</span> using HTML, CSS & React.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs tracking-[0.25em] uppercase text-primary font-semibold mb-3">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all">
      {children}
    </div>
  );
}

function ContactCard({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href?: string;
  icon: string;
}) {
  const Inner = (
    <div className="glass rounded-2xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all h-full">
      <div className="w-11 h-11 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center font-bold mb-4 shadow-elegant">
        {icon}
      </div>
      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
        {label}
      </p>
      <p className="font-semibold break-words">{value}</p>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {Inner}
    </a>
  ) : (
    Inner
  );
}
