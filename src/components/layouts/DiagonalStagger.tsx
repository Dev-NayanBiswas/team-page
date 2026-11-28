import type { Member, Team } from "@/data/teams";
import { Portrait } from "../Portrait";

function Stripes({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex flex-col gap-1.5 ${className}`}>
      {[100, 72, 44].map((w) => (
        <span key={w} style={{ width: `${w}%` }} className="block h-1.5 origin-left -skew-x-[28deg] bg-[#e1251b]" />
      ))}
    </div>
  );
}

const SLANT = "[--s:26px] max-sm:[--s:18px]";
const SLANT_CLIP =
  "[clip-path:polygon(var(--s)_0,100%_0,calc(100%_-_var(--s))_100%,0_100%)]";

function Card({ m, i }: { m: Member; i: number }) {
  // Mobile (1 col): alternate every card. Desktop (2 cols): checkerboard.
  const mobileRev = i % 2 === 1;
  const row = Math.floor(i / 2);
  const deskRev = (row + (i % 2)) % 2 === 1;
  const flex = `${mobileRev ? "flex-row-reverse" : ""} ${deskRev ? "md:flex-row-reverse" : "md:flex-row"}`;
  const margin = `${
    mobileRev ? "-mr-[calc(var(--s)_-_6px)]" : "-ml-[calc(var(--s)_-_6px)]"
  } ${
    deskRev
      ? "md:-mr-[calc(var(--s)_-_6px)] md:ml-0"
      : "md:-ml-[calc(var(--s)_-_6px)] md:mr-0"
  }`;
  return (
    <li className={`relative ${SLANT}`}>
      <div className={`flex h-[168px] max-sm:h-[132px] ${flex}`}>
        <div className={`@container relative w-[44%] shrink-0 bg-neutral-200 ${SLANT_CLIP}`}>
          <Portrait
            src={m.image}
            name={m.name}
            className="size-full object-cover object-top grayscale contrast-110"
          />
        </div>
        <div
          className={`relative flex min-w-0 flex-1 flex-col justify-center bg-[#ececec] py-3 pr-[calc(var(--s)_+_8px)] pl-[calc(var(--s)_+_8px)] ${SLANT_CLIP} ${margin}`}
        >
          <p className="font-condensed truncate text-[13px] font-bold tracking-[0.14em] text-[#e1251b] uppercase">
            {m.lead ? "Team Lead" : m.department}
          </p>
          <p className="font-condensed mt-0.5 text-[28px] leading-[1.02] font-extrabold text-black italic max-sm:text-[22px] [text-wrap:balance]">
            {m.name}
          </p>
          <p className="mt-1 line-clamp-2 text-[13px] leading-tight text-neutral-500">{m.designation}</p>
          <p className="truncate text-[12px] text-neutral-400">{m.location}</p>
        </div>
      </div>
      {i % 3 === 0 && (
        <Stripes
          className={`absolute -bottom-3 w-16 max-sm:hidden ${deskRev ? "-right-3" : "-left-3"}`}
        />
      )}
    </li>
  );
}

/** Layout 2 — white poster, B&W parallelogram portraits in a zig‑zag checkerboard. */
export function DiagonalStagger({ team }: { team: Team }) {
  const { members } = team;
  return (
    <div className="bg-white px-5 py-8 text-black sm:px-10 sm:py-12">
      <header className="relative mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-condensed text-sm font-bold tracking-[0.3em] text-neutral-500 uppercase">
            {team.tagline}
          </p>
          <h2 className="font-display mt-2 text-[clamp(2.75rem,8vw,6rem)] leading-[0.9] uppercase">
            {team.label}
            <br />
            Team
            <span className="ml-3 text-[#e1251b]">{String(members.length).padStart(2, "0")}</span>
          </h2>
        </div>
        <Stripes className="w-36 sm:w-56" />
      </header>
      <ul aria-label={`${team.label} team members`} className="grid gap-x-8 gap-y-7 md:grid-cols-2">
        {members.map((m, i) => (
          <Card key={m.id} m={m} i={i} />
        ))}
      </ul>
    </div>
  );
}
