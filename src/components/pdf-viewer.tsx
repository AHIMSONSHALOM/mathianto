import { useEffect, useState } from "react";

export function PdfFrame({ src, title, className }: { src: string; title: string; className?: string }) {
  return (
    <iframe
      title={title}
      src={`${src}#view=FitH&toolbar=1`}
      className={className ?? "w-full h-[80vh] rounded-2xl border border-border bg-card"}
    />
  );
}

export function PdfModal({
  open,
  onClose,
  src,
  title,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  title: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-up"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-elegant w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-3 border-b border-border gap-3">
          <p className="font-semibold text-sm truncate">{title}</p>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="text-xs px-3 py-1.5 rounded-lg glass hover:text-primary transition-colors"
            >
              Fullscreen
            </a>
            <a
              href={src}
              download
              className="text-xs px-3 py-1.5 rounded-lg gradient-primary text-primary-foreground font-semibold"
            >
              Download
            </a>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg hover:bg-accent text-lg"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
        <iframe title={title} src={`${src}#view=FitH`} className="flex-1 w-full" />
      </div>
    </div>
  );
}

export function ImageModal({
  open,
  onClose,
  src,
  title,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  title: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] bg-foreground/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up"
      onClick={onClose}
    >
      <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3 text-primary-foreground">
          <p className="font-semibold text-sm truncate">{title}</p>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-background/20 hover:bg-background/30 text-lg"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <img
          src={src}
          alt={title}
          className="w-full max-h-[80vh] object-contain rounded-2xl shadow-elegant bg-card"
        />
      </div>
    </div>
  );
}

export function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);
  return { open, openIt: () => setOpen(true), close: () => setOpen(false) };
}
