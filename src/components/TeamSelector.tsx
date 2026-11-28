"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import type { Team, TeamId } from "@/data/teams";

/** Accessible tablist: roving tabindex, arrow/Home/End keys, animated pill. */
export function TeamSelector({
  teams,
  value,
  onChange,
}: {
  teams: Team[];
  value: TeamId;
  onChange: (id: TeamId) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = teams.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % teams.length
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + teams.length) % teams.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (next < 0) return;
    e.preventDefault();
    onChange(teams[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Choose a team"
      className="grid w-full max-w-sm grid-cols-2 gap-1 rounded-3xl bg-white p-1.5 shadow-sm ring-1 ring-black/10 sm:inline-grid sm:w-auto sm:max-w-full sm:grid-cols-4 sm:rounded-full"
    >
      {teams.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            type="button"
            aria-selected={active}
            aria-controls="team-panel"
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`relative cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:px-6 ${
              active ? "text-white" : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {active && (
              <motion.span
                layoutId="team-pill"
                className="absolute inset-0 rounded-full bg-neutral-900"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative z-10">
              {t.label}
              <span className={`ml-1.5 text-xs font-medium ${active ? "text-white/60" : "text-neutral-400"}`}>
                {t.members.length}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
