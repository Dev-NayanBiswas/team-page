# Our Team page

Standalone team page: Next.js (App Router, TypeScript, `src/`), Tailwind v4, Motion, Lucide.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## How it works

- Mock data: `src/data/teams.ts` (name, designation, department, location, image URL per member).
  Developer 20 · Design 7 · Marketing 10 · Sales 5.
- A tab selector picks the team; the layout is chosen by member count (`src/lib/layout.ts`):

  | Members | Layout |
  |---|---|
  | ≤ 7 | Diagonal staggered (`DiagonalStagger`) |
  | 8 – 12 | Grid with center banner (`GridBanner`) |
  | > 12 | Oval grid, 8 shown + "And many more" (`OvalGrid`) |

- URL params: `?team=developer|design|marketing|sales` and `?layout=grid|diagonal|oval` (default `auto`).
- The grid banner adapts its span (2×1, 2×2 or 3×1) so tiles fill the grid for any member count.

Portraits come from randomuser.me (128px) via plain `<img>` with an initials fallback.
Swap in real photos by editing the `image` field.
