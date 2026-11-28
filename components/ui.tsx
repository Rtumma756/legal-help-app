// Shared UI: toasts, disclaimer strips, modal shell.
"use client";

import { useCallback, useState, type ReactNode } from "react";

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

export const DISCLAIMER =
  "General information only — not legal advice. This app does not create a solicitor–client relationship. Facts were researched 28 Nov 2026; deadlines, limits and fees change — re-check them against Ontario.ca or e-Laws, or ask a lawyer, before relying on them.";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div className="disclaimer-strip" role="note">
      <strong>Not legal advice.</strong>{" "}
      {compact
        ? "General information only. Facts researched 28 Nov 2026 — re-check before relying on them."
        : DISCLAIMER}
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
