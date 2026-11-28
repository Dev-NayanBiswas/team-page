"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pointer } from "lucide-react";
import { brand, type Member, type Team } from "@/data/teams";
import { OVAL_VISIBLE } from "@/lib/layout";
import { Portrait } from "../Portrait";

function Person({ m, delay }: { m: Member; delay?: number }) {
  return (
    <motion.li
      initial={delay === undefined ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay ?? 0, duration: 0.35 }}
      className="@container flex flex-col items-center text-center text-white"
    >
      <div className="aspect-[4/5] w-[78%] overflow-hidden rounded-[50%] border-[5px] border-white bg-white/20 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]">
        <Portrait
          src={m.image}
          name={m.name}
          className="size-full object-cover object-top grayscale contrast-110"
        />
      </div>
      <p className="mt-3 border border-white px-3 py-0.5 text-[11px] font-semibold tracking-[0.16em] uppercase">
        {m.department}
      </p>
      <p className="font-condensed mt-2 text-[22px] leading-none font-extrabold tracking-wide uppercase">
        {m.name}
      </p>
      <p className="mt-1 text-[13px] text-white/90">{m.designation}</p>
    </motion.li>
  );
}

const gridCls = "grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4";

/** Layout 3 — orange line‑up poster with oval portraits and an expandable tail. */
export function OvalGrid({ team }: { team: Team }) {
  const [open, setOpen] = useState(false);
  const regionId = useId();
  const visible = team.members.slice(0, OVAL_VISIBLE);
  const rest = team.members.slice(OVAL_VISIBLE);

  return (
    <div className="bg-[#f05a22] px-5 py-8 text-white sm:px-10 sm:py-10">
      <header className="grid items-center gap-4 border-b border-white/80 pb-6 sm:grid-cols-[auto_1fr_auto] sm:gap-0 sm:divide-x sm:divide-white/80">
        <div className="flex items-baseline gap-2 sm:pr-8">
          <span className="font-display text-3xl tracking-tight lowercase">{brand.name}</span>
          <span className="text-[11px] tracking-[0.2em] uppercase opacity-90">{brand.tagline}</span>
        </div>
        <h2 className="font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-none uppercase sm:px-8 sm:text-center">
          {team.label} line-up
        </h2>
        <p className="font-condensed text-xl font-bold tracking-[0.12em] uppercase sm:pl-8">
          {brand.date}
        </p>
      </header>

      <ul aria-label={`${team.label} team members`} className={`${gridCls} mt-10`}>
        {visible.map((m) => (
          <Person key={m.id} m={m} />
        ))}
      </ul>

      {rest.length > 0 && (
        <>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={regionId}
                key="more"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ul aria-label={`More ${team.label} team members`} className={`${gridCls} pt-9`}>
                  {rest.map((m, i) => (
                    <Person key={m.id} m={m} delay={0.08 + Math.min(i, 8) * 0.04} />
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={open ? regionId : undefined}
              onClick={() => setOpen((v) => !v)}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-7 py-3 font-bold text-[#f05a22] shadow-lg transition hover:scale-[1.03] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {open ? "Show less" : `And many more (+${rest.length})`}
              <motion.span
                aria-hidden
                animate={open ? { rotate: 180 } : { y: [0, -3, 0] }}
                transition={open ? { duration: 0.3 } : { repeat: Infinity, duration: 1.6 }}
                className="inline-flex"
              >
                <Pointer className="size-5" />
              </motion.span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
