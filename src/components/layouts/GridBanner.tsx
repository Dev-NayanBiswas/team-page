import type { Team } from "@/data/teams";
import { gridPlan } from "@/lib/layout";
import { Portrait } from "../Portrait";

const SPAN = {
  "2x1": "md:col-span-2 md:row-span-1",
  "2x2": "md:col-span-2 md:row-span-2",
  "3x1": "md:col-span-3 md:row-span-1 md:aspect-[3/1]",
} as const;

const GREEN = "bg-[#1f7a4a]";
const ORANGE = "bg-[#e08a3a]";

/** Layout 1 — square tiles alternating green/orange around a big blue banner. */
export function GridBanner({ team }: { team: Team }) {
  const { members } = team;
  const n = members.length;
  const { cols, rows, before } = gridPlan(n);
  const oddMobile = n % 2 === 1;

  const tile = (m: (typeof members)[number], i: number) => {
    // Checkerboard on desktop (3 cols) and on mobile (2 cols).
    const desktop = i % 2 === 0 ? GREEN : ORANGE;
    const mobile = (i + Math.floor(i / 2)) % 2 === 0 ? GREEN : ORANGE;
    const tint = `${mobile} ${desktop.replace("bg-", "md:bg-")}`;
    const wide = oddMobile && i === n - 1;
    return (
      <li
        key={m.id}
        className={`@container relative isolate overflow-hidden ${tint} ${
          wide ? "max-md:col-span-2 max-md:aspect-[2/1]" : ""
        } aspect-square`}
      >
        <span
          aria-hidden
          className="font-display pointer-events-none absolute inset-x-0 top-[-4cqw] -z-10 flex justify-center text-[78cqw] leading-none text-white/25 select-none"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <Portrait
          src={m.image}
          name={m.name}
          className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-cover object-top [mask-image:radial-gradient(ellipse_46%_54%_at_50%_44%,#000_62%,transparent_100%)] aspect-square"
        />
        <div className="absolute inset-x-0 bottom-0 bg-black/55 px-[6cqw] py-[3.5cqw] backdrop-blur-[2px]">
          <p
            className={`font-condensed truncate text-[8.5cqw] leading-none font-extrabold tracking-wide text-white uppercase ${
              wide ? "max-md:text-[5cqw]" : "max-md:text-[7cqw]"
            }`}
          >
            {m.name}
          </p>
          <p
            className={`font-condensed mt-[1.2cqw] truncate text-[5.4cqw] font-semibold tracking-[0.08em] text-white/80 uppercase ${
              wide ? "max-md:text-[3.2cqw]" : "max-md:text-[4.6cqw]"
            }`}
          >
            {m.designation}
          </p>
        </div>
      </li>
    );
  };

  const banner = (
    <li
      key="banner"
      className={`[container-type:size] relative isolate overflow-hidden bg-[#1769ff] text-white max-md:order-first max-md:col-span-2 max-md:aspect-[4/3] ${SPAN[`${cols}x${rows}` as keyof typeof SPAN]}`}
    >
      <div aria-hidden className="absolute -top-[18%] -right-[8%] -z-10 size-[80cqmin] rounded-full bg-white/10" />
      <div aria-hidden className="absolute -bottom-[22%] -left-[10%] -z-10 size-[60cqmin] rounded-full bg-black/10" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3cqmin] p-[6cqmin] text-center">
        <span className="font-script text-[13cqmin] leading-none text-[#ffd84d]">Meet our</span>
        <h2 className="font-display text-[18cqmin] leading-[0.95] tracking-tight uppercase">
          {team.label}
          <br />
          Team
        </h2>
        <p className="mt-[1cqmin] max-w-[90%] border-2 border-white px-[3cqmin] py-[1.4cqmin] text-[3.6cqmin] leading-snug font-semibold tracking-[0.16em] uppercase">
          {n} {n === 1 ? "person" : "people"} · {team.tagline.replace(/\.$/, "")}
        </p>
      </div>
    </li>
  );

  const items = [
    ...members.slice(0, before).map(tile),
    banner,
    ...members.slice(before).map((m, k) => tile(m, before + k)),
  ];

  return (
    <ul
      aria-label={`${team.label} team members`}
      className="grid grid-cols-2 gap-1.5 bg-white p-1.5 md:grid-cols-3"
    >
      {items}
    </ul>
  );
}
