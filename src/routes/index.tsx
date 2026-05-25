import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import profileImg from "@/assets/profile.png";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Antony Mathivanan R — Python & SQL Developer" },
      {
        name: "description",
        content:
          "Hello, I'm Antony Mathivanan R — Python & SQL developer, aspiring AI and software developer. Welcome to my portfolio.",
      },
    ],
  }),
});

const ROLES = [
  "Python Developer",
  "SQL Developer",
  "Aspiring AI Developer",
  "Software Developer",
];

function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-6rem)] flex items-center pb-16 gradient-hero overflow-hidden">
      {/* floating blurs */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full gradient-primary opacity-25 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute bottom-10 right-0 w-96 h-96 rounded-full gradient-primary opacity-20 blur-3xl animate-float"
        style={{ animationDelay: "-3s" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center w-full">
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
            Aspiring AI &amp; software developer building clean, useful products with
            Python and SQL — from disease prediction ML to assistive vision.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/assets/resume/resume.pdf"
              download
              className="gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all"
            >
              Download Resume
            </a>
            <Link
              to="/resume"
              className="glass px-6 py-3 rounded-xl font-semibold text-foreground hover:text-primary hover:-translate-y-0.5 transition-all shadow-card"
            >
              View Resume →
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <SocialIcon
              href="https://www.linkedin.com/in/antony-mathivanan-b1a297319"
              label="LinkedIn"
            >
              in
            </SocialIcon>
            <SocialIcon href="https://github.com/" label="GitHub">
              ⌥
            </SocialIcon>
            <SocialIcon href="mailto:antonymathivanan@gmail.com" label="Email">
              ✉
            </SocialIcon>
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
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      aria-label={label}
      className="w-11 h-11 rounded-xl glass flex items-center justify-center font-bold text-primary hover:gradient-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all shadow-card"
    >
      {children}
    </a>
  );
}
