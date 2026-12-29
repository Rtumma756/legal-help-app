// Legal Help App — Ontario civil litigation helper.
// Direction and organisation only — never legal advice.
// (Moved from app/page.tsx to app/app/page.tsx on 6 Dec 2026 so the root
// URL can be the landing page; this file is the app itself, unchanged
// apart from the import paths.)
"use client";

import { useEffect, useRef, useState } from "react";
import { useAppStage, useMatters, useTheme, type Theme } from "../../lib/store";
import { daysBetween, todayISO } from "../../lib/deadlines";
import type { Matter, StageId } from "../../lib/types";
import { ToastWrap, useToasts } from "../../components/ui";
import StartTab from "../../components/StartTab";
import MyCase from "../../components/MyCase";
import ProcessTab from "../../components/ProcessTab";
import CasesTab from "../../components/CasesTab";
import CostsTab from "../../components/CostsTab";
import HelpTab from "../../components/HelpTab";
import SourcesTab from "../../components/SourcesTab";
import FormsTab from "../../components/FormsTab";
import HearingPrep from "../../components/HearingPrep";
import ChangesTab from "../../components/ChangesTab";
import Genie from "../../components/Genie";

type Tab = "start" | "case" | "process" | "cases" | "costs" | "help" | "sources" | "forms" | "hearing" | "changes";

const TABS: Array<{ id: Tab; label: string; icon: string }> = [
  { id: "start", label: "Start here", icon: "⌂" },
  { id: "case", label: "My Case", icon: "▤" },
  { id: "process", label: "The Process", icon: "☰" },
  { id: "cases", label: "Case Types", icon: "§" },
  { id: "costs", label: "Costs", icon: "$" },
  { id: "help", label: "Free Help", icon: "✆" },
  { id: "sources", label: "Sources", icon: "⎘" },
  { id: "forms", label: "Court Forms", icon: "✎" },
  { id: "hearing", label: "Hearing Prep", icon: "⚖" },
  { id: "changes", label: "What's Changed", icon: "↻" },
];

const THEME_LABEL: Record<Theme, string> = { auto: "Auto", light: "Light", dark: "Dark" };

// Hash deep links (Dec 22, 2026 fix round): each section is bookmarkable
// as /app#<tab-id> (e.g. /app#costs). Friendly label aliases are also
// accepted on load; the canonical hash written back is the tab id.
// An unknown/empty hash falls back safely to "start".
const TAB_ALIASES: Record<string, Tab> = {
  "start-here": "start",
  "my-case": "case",
  "case-types": "cases",
  "free-help": "help",
  "court-forms": "forms",
  "hearing-prep": "hearing",
  "whats-changed": "changes",
  "what's-changed": "changes",
};

function tabFromHash(hash: string): Tab | null {
  let raw = hash.replace(/^#/, "").trim().toLowerCase();
  try {
    raw = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (TABS.some((t) => t.id === raw)) return raw as Tab;
  return TAB_ALIASES[raw] ?? null;
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("start");
  const [matters, updateMatters] = useMatters();
  const [appStage, setAppStage] = useAppStage();
  const [theme, setTheme] = useTheme();
  const { toasts, toast } = useToasts();
  // Jumping to the Forms tab from a stage or a case event re-filters it to
  // that stage (FormsTab watches this seed). Null = no jump requested.
  const [formsStage, setFormsStage] = useState<StageId | null>(null);
  const tabRef = useRef<Tab>(tab);
  tabRef.current = tab;

  // Section change from a click/jump: update state + push a history entry
  // so Back/Forward move between sections instead of leaving the app.
  // pushState does not fire hashchange, so this cannot loop.
  function selectTab(next: Tab) {
    if (next !== tabRef.current) {
      setTab(next);
      window.scrollTo({ top: 0 });
    }
    if (window.location.hash !== `#${next}`) {
      window.history.pushState(null, "", `#${next}`);
    }
  }

  // Initial load honours the hash (deep link/bookmark); Back/Forward
  // (popstate + hashchange) restores the previous/next section.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const initial = tabFromHash(window.location.hash) ?? "start";
    setTab(initial);
    if (window.location.hash !== `#${initial}`) {
      // Canonicalise empty/invalid/alias hash without a history entry.
      window.history.replaceState(null, "", `#${initial}`);
    }
    function onHashChange() {
      const next = tabFromHash(window.location.hash) ?? "start";
      if (next !== tabRef.current) {
        setTab(next);
        window.scrollTo({ top: 0 });
      }
    }
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
    };
  }, []);

  function goToForms(stage: StageId) {
    setFormsStage(stage);
    selectTab("forms");
  }

  const openDeadlines = matters.flatMap((m) => m.deadlines.filter((d) => !d.done));
  const urgent = openDeadlines.filter((d) => daysBetween(todayISO(), d.date) <= 7).length;

  function handleCreateMatter(m: Matter) {
    updateMatters((prev) => [m, ...prev]);
    selectTab("case");
  }

  function cycleTheme() {
    const next: Theme = theme === "auto" ? "light" : theme === "light" ? "dark" : "auto";
    setTheme(next);
    toast(`Theme: ${THEME_LABEL[next]}.`);
  }

  return (
    <div className="lha-shell">
      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <aside className="col-lg-2 lha-sidebar p-3 d-flex flex-column" aria-label="Main navigation">
            <div className="mb-3">
              <div className="fs-5 fw-bold text-white">Legal Help App <span className="badge bg-warning text-dark align-middle">Beta</span></div>
              <div className="small">Ontario civil litigation — a guide, not a lawyer</div>
            </div>
            <nav className="nav flex-column flex-lg-column flex-row flex-wrap" aria-label="Sections">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`nav-link text-start ${tab === t.id ? "active" : ""}`}
                  onClick={() => selectTab(t.id)}
                  aria-current={tab === t.id ? "page" : undefined}
                >
                  <span aria-hidden="true">{t.icon}</span> {t.label}
                  {t.id === "case" && urgent > 0 && (
                    <span className="badge bg-danger ms-1">{urgent} due ≤7d</span>
                  )}
                </button>
              ))}
            </nav>
            <div className="mt-auto pt-3 small d-none d-lg-block">
              <p className="mb-0">General information only — not legal advice.</p>
            </div>
          </aside>

          {/* Main */}
          <main id="main-content" tabIndex={-1} className="col-lg-10 px-3 px-md-4 py-3">
            <div className="lha-topbar d-flex flex-wrap gap-2 align-items-center mb-3 no-print">
              <h1 className="h4 mb-0">{TABS.find((t) => t.id === tab)?.label}</h1>
              <span className="badge bg-warning text-dark">Beta</span>
              <span className="badge bg-secondary">Ontario · Civil · {appStage ? "Stage set" : ""}</span>
              {openDeadlines.length > 0 && (
                <span className={`badge ${urgent > 0 ? "bg-danger" : "bg-warning text-dark"}`}>
                  {openDeadlines.length} open deadline{openDeadlines.length === 1 ? "" : "s"}
                  {urgent > 0 ? ` · ${urgent} due within 7 days` : ""}
                </span>
              )}
              <span className="ms-auto" />
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={cycleTheme} aria-label="Change theme">
                ◐ Theme: {THEME_LABEL[theme]}
              </button>
            </div>

            {/* key={tab}: the fade-in in globals.css replays on each tab
                switch, so screen changes feel like a transition, not a snap. */}
            <div key={tab} className="tab-fade">
              {tab === "start" && (
                <StartTab appStage={appStage} setAppStage={setAppStage} onCreateMatter={handleCreateMatter} toast={toast} onGoToForms={goToForms} />
              )}
              {tab === "case" && <MyCase matters={matters} updateMatters={updateMatters} toast={toast} onGoToForms={goToForms} />}
              {tab === "process" && <ProcessTab appStage={appStage} setAppStage={setAppStage} onGoToForms={goToForms} />}
              {tab === "cases" && <CasesTab />}
              {tab === "costs" && <CostsTab />}
              {tab === "help" && <HelpTab />}
              {tab === "sources" && <SourcesTab />}
              {tab === "forms" && <FormsTab stage={appStage} filterSeed={formsStage} />}
              {tab === "hearing" && <HearingPrep matters={matters} updateMatters={updateMatters} toast={toast} />}
              {tab === "changes" && <ChangesTab />}
            </div>

            <footer className="mt-4 pt-3 border-top small muted">
              <div className="mb-0">
                <strong>Not legal advice.</strong> General information only — direction and organisation, not a
                lawyer. Facts researched 28 Nov 2026.{" "}
                <details className="d-inline">
                  <summary className="d-inline">Learn more</summary>
                  <span>
                    {" "}This app does not create a solicitor–client relationship. Deadlines, limits and fees
                    change — re-check them against Ontario.ca or e-Laws, or ask a lawyer, before relying on them.
                    Court fees index to inflation from 1 Jan 2027. Your data stays in this browser. If you have
                    been served with a claim, act quickly — in Ontario you generally have 20 days to file a
                    defence. If you are in crisis, call 911. For free legal help, start with the Free Help tab:
                    Pro Bono Ontario 1-855-255-7256.
                  </span>
                </details>
              </div>
            </footer>
          </main>
        </div>
      </div>
      <ToastWrap toasts={toasts} />
      <Genie />
    </div>
  );
}
