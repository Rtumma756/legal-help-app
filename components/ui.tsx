// Shared UI: toasts, disclaimer strips, modal shell.
"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";

/**
 * StepCarousel — one thing at a time, same pattern as the Exam Prep
 * dashboard area carousel (cfa-level-i-prep, commit c2b3db4): Previous /
 * Next buttons, clickable dots, touch swipe (50px threshold) on mobile,
 * arrow keys on desktop. The wrapper ignores arrow keys that bubble up
 * from form controls so typing and selects keep working.
 */
export function StepCarousel({
  label,
  count,
  index,
  onChange,
  children,
}: {
  label: string;
  count: number;
  index: number;
  onChange: (i: number) => void;
  children: ReactNode;
}) {
  const touchXRef = useRef<number | null>(null);
  const next = useCallback(() => onChange(Math.min(index + 1, count - 1)), [index, count, onChange]);
  const prev = useCallback(() => onChange(Math.max(index - 1, 0)), [index, onChange]);

  function onTouchStart(e: React.TouchEvent) {
    touchXRef.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchXRef.current;
    touchXRef.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) next();
    else prev();
  }
  function onKeyDown(e: React.KeyboardEvent) {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  }

  return (
    <div
      className="step-carousel"
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      tabIndex={0}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
      data-testid="step-carousel"
    >
      <div className="step-carousel-body">{children}</div>
      <div className="step-carousel-controls d-flex flex-wrap align-items-center gap-2 mt-3">
        <button type="button" className="btn btn-outline-primary btn-sm" onClick={prev} disabled={index === 0} aria-label="Previous step">
          ← Previous
        </button>
        <span className="small muted mx-auto" aria-live="polite">
          Step {index + 1} of {count}
        </span>
        <div className="step-carousel-dots d-flex gap-1 flex-wrap" role="tablist" aria-label={`${label} — go to step`}>
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to step ${i + 1} of ${count}`}
              className={`step-dot ${i === index ? "active" : ""}`}
              onClick={() => onChange(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={next} disabled={index === count - 1} aria-label="Next step">
          Next →
        </button>
      </div>
      <div className="progress progress-thin mt-2" role="progressbar" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={count} aria-label={`${label} progress`}>
        <div className="progress-bar" style={{ width: `${((index + 1) / count) * 100}%` }} />
      </div>
    </div>
  );
}

/** 9-stage journey strip: numbered dots, current stage filled. A diagram, not a paragraph. */
export function StageRoadmap({ current, total, onSelect }: { current: number; total: number; onSelect?: (i: number) => void }) {
  return (
    <div className="stage-roadmap" role="list" aria-label={`Stage ${current + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="stage-roadmap-item" role="listitem">
          {i > 0 && <span className={`stage-roadmap-line ${i <= current ? "done" : ""}`} aria-hidden="true" />}
          {onSelect ? (
            <button
              type="button"
              className={`stage-roadmap-dot ${i === current ? "current" : i < current ? "done" : ""}`}
              aria-label={`Stage ${i + 1}${i === current ? " (current)" : ""}`}
              aria-current={i === current ? "step" : undefined}
              onClick={() => onSelect(i)}
            >
              {i + 1}
            </button>
          ) : (
            <span className={`stage-roadmap-dot ${i === current ? "current" : i < current ? "done" : ""}`} aria-hidden="true">
              {i + 1}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export interface Toast {
  id: number;
  text: string;
}

export function useToasts(): { toasts: Toast[]; toast: (text: string) => void } {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, toast };
}

export function ToastWrap({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="lha-toast-wrap" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="lha-toast" role="status">
          {t.text}
        </div>
      ))}
    </div>
  );
}

/** Short line on screen, full text one tap away. Facts are never cut — only collapsed.
 * Renders a <div> (never a <p> wrapping a <details>: the HTML parser closes
 * a <p> early on <details>, which breaks React hydration). */
export function ShortText({ text, limit = 180, className = "", prefix }: { text: string; limit?: number; className?: string; prefix?: ReactNode }) {
  if (text.length <= limit) return <p className={className}>{prefix}{text}</p>;
  const cut = text.lastIndexOf(" ", limit);
  const head = text.slice(0, cut > 80 ? cut : limit);
  return (
    <div className={`shorttext ${className}`}>
      <p className="mb-1">{prefix}{head}…</p>
      <details>
        <summary>Read more</summary>
        <p className="mb-0">{text.slice(head.length)}</p>
      </details>
    </div>
  );
}

export const DISCLAIMER =
  "General information only — not legal advice. This app does not create a solicitor–client relationship. Facts were researched 28 Nov 2026; deadlines, limits and fees change — re-check them against Ontario.ca or e-Laws, or ask a lawyer, before relying on them.";

export function Disclaimer() {
  // One line by default; the full text is one tap away ("Learn more").
  // The full disclaimer stays in the DOM so it is never lost.
  return (
    <div className="disclaimer-strip" role="note">
      <strong>Not legal advice.</strong> General information only — direction and organisation, not a lawyer.{" "}
      <details className="d-inline">
        <summary className="d-inline">Learn more</summary>
        <span> {DISCLAIMER}</span>
      </details>
    </div>
  );
}

export function Modal({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className="modal d-block"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{ background: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className={`modal-dialog modal-dialog-scrollable ${wide ? "modal-lg" : ""}`}
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
          </div>
          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function CopyButton({ text, label = "Copy", onCopied }: { text: string; label?: string; onCopied?: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-outline-primary btn-sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        setCopied(true);
        onCopied?.();
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="input-group">
      <span className="input-group-text" id={`${label}-icon`}>
        ⌕
      </span>
      <input
        type="search"
        className="form-control"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
