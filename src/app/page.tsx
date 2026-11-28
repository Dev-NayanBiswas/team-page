import { TeamExplorer } from "@/components/TeamExplorer";
import { teamById, teams } from "@/data/teams";
import { parseLayoutMode } from "@/lib/layout";

type Search = Promise<{ team?: string | string[]; layout?: string | string[] }>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const team = teamById(first(sp.team)) ?? teams[0];
  const mode = parseLayoutMode(first(sp.layout));

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8 text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">The people</p>
        <h1 className="font-display mt-2 text-5xl tracking-tight text-neutral-900 uppercase sm:text-6xl">
          Our Team
        </h1>
        <p className="mx-auto mt-3 max-w-md text-neutral-600">
          Pick a team to meet the people behind the work.
        </p>
      </header>
      <TeamExplorer key={`${team.id}-${mode}`} initialTeam={team.id} initialMode={mode} />
    </main>
  );
}
