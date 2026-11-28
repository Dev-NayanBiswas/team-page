"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { teams, type TeamId } from "@/data/teams";
import {
  LAYOUT_LABELS,
  pickLayout,
  type LayoutMode,
} from "@/lib/layout";
import { TeamSelector } from "./TeamSelector";
import { GridBanner } from "./layouts/GridBanner";
import { DiagonalStagger } from "./layouts/DiagonalStagger";
import { OvalGrid } from "./layouts/OvalGrid";

const MODES = Object.keys(LAYOUT_LABELS) as LayoutMode[];

export function TeamExplorer({
  initialTeam,
  initialMode,
}: {
  initialTeam: TeamId;
  initialMode: LayoutMode;
}) {
  const [teamId, setTeamId] = useState<TeamId>(initialTeam);
  const [mode, setMode] = useState<LayoutMode>(initialMode);

  const team = teams.find((t) => t.id === teamId) ?? teams[0];
  const layout = mode === "auto" ? pickLayout(team.members.length) : mode;

  const syncUrl = useCallback((t: TeamId, m: LayoutMode) => {
    const url = new URL(window.location.href);
    url.searchParams.set("team", t);
    if (m === "auto") url.searchParams.delete("layout");
    else url.searchParams.set("layout", m);
    window.history.replaceState(null, "", url);
  }, []);

  const pickTeam = (id: TeamId) => {
    setTeamId(id);
    syncUrl(id, mode);
  };
  const pickMode = (m: LayoutMode) => {
    setMode(m);
    syncUrl(teamId, m);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col items-center gap-4">
        <TeamSelector teams={teams} value={teamId} onChange={pickTeam} />
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-neutral-500">
          <span>
            {team.members.length} members →{" "}
            <strong className="font-semibold text-neutral-700">{LAYOUT_LABELS[layout]}</strong> layout
            {mode !== "auto" && " (preview)"}
          </span>
          <label className="flex items-center gap-1.5">
            <span>Preview layout</span>
            <select
              value={mode}
              onChange={(e) => pickMode(e.target.value as LayoutMode)}
              className="rounded-md border border-black/15 bg-white px-2 py-1 text-neutral-800 focus-visible:outline-2 focus-visible:outline-neutral-900"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {LAYOUT_LABELS[m]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div
        id="team-panel"
        role="tabpanel"
        aria-labelledby={`tab-${team.id}`}
        aria-live="polite"
        className="mt-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={`${team.id}-${layout}`}
            data-layout={layout}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/10"
          >
            {layout === "grid" && <GridBanner team={team} />}
            {layout === "diagonal" && <DiagonalStagger team={team} />}
            {layout === "oval" && <OvalGrid team={team} />}
          </motion.section>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
