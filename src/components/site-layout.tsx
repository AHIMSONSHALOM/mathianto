import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/resume", label: "Resume" },
  { to: "/articles", label: "Articles" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
      setShowTop(h.scrollTop > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [path]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col">
      {/* Scroll progress */}
      <div className="fixed top-0 inset-x-0 h-1 z-[60] bg-transparent">
        <div
          className="h-full gradient-primary transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Nav */}
      <header className="fixed top-2 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-2">
          <nav className="glass rounded-2xl px-5 py-3 flex items-center justify-between shadow-card">
            <Link to="/" className="font-display font-bold text-lg">
              <span className="text-gradient">Antony</span>
            </Link>
            <ul className="hidden lg:flex items-center gap-6 text-sm font-medium">
              {NAV.map((l) => {
                const active =
                  l.to === "/" ? path === "/" : path.startsWith(l.to);
                return (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className={`transition-colors ${
                        active
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a
              href="/assets/resume/resume.pdf"
              download
              className="hidden lg:inline-flex gradient-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold shadow-elegant hover:scale-105 transition-transform"
            >
              Resume
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg hover:bg-accent"
              aria-label="Toggle menu"
            >
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground" />
            </button>
          </nav>
          {menuOpen && (
            <div className="lg:hidden glass mt-2 rounded-2xl p-4 flex flex-col gap-1 shadow-card">
              {NAV.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="px-3 py-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <a
                href="/assets/resume/resume.pdf"
                download
                className="mt-2 text-center gradient-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold shadow-elegant"
              >
                Download Resume
              </a>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 pt-24">{children}</main>

      <footer className="border-t border-border mt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Antony Mathivanan R. All rights reserved.</p>
          <p>
            Crafted with <span className="text-primary">♥</span> using React & Tailwind.
          </p>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full gradient-primary text-primary-foreground shadow-elegant flex items-center justify-center transition-all ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        ↑
      </button>
    </div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl animate-fade-up">
          {eyebrow && (
            <p className="text-xs tracking-[0.25em] uppercase text-primary font-semibold mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-muted-foreground leading-relaxed">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
