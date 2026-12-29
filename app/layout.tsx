import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import DataEnvBanner from "../components/DataEnvBanner";

export const metadata: Metadata = {
  title: "Legal Help App (Beta) — Ontario Civil Litigation Guide",
  description:
    "Beta. Direction and organisation for people in Ontario facing civil litigation — not legal advice. Deadlines, documents, costs, free help, and a lawyer-ready brief. Facts researched 28 Nov 2026.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        {/* A11y (Dec 28, 2026): first focusable element, bypass banner/sidebar. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <DataEnvBanner demoLabel="Direction and organisation only — never legal advice; case data stays in this browser" />
        {children}
      </body>
    </html>
  );
}
