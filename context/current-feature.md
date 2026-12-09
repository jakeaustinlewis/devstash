# Current Feature

<!-- Feature name and short description -->

## Status

<!-- Not Started | In Progress | Completed -->

## Goals

<!-- Goals and requirements -->

## Notes

<!-- Any extra notes -->

## History

<!-- Keep this updated. Earliest to latest -->

- **Initial setup** (2026-11-10): Next.js 16 + React 19 + Tailwind v4 scaffold (Create Next App), added CLAUDE.md and context docs, pushed to GitHub (`jakeaustinlewis/devstash`).
- **Dashboard UI Phase 1** (2026-12-06): Initialized shadcn/ui (Button, Input, Kbd), added /dashboard layout with top bar (search + New item, display only) and Sidebar/Main placeholders, dark mode by default with lime-accent theme, moved mock data to src/lib/mock-data.ts.
- **Dashboard UI Phase 2** (2026-12-07): Collapsible sidebar (shadcn Sidebar, icon mode, Cmd+B) with item types linking to /items/[type], favorite and recent collections, user avatar area; slide-out drawer on mobile with a top bar toggle. Added item type color tokens and icon map (src/lib/item-types.ts), rewrote use-mobile hook with useSyncExternalStore, and disabled Next.js agent upgrade reminders (`experimental.agentUpgrade: false`).
- **Dashboard UI Phase 3** (2026-12-08): Dashboard main content with 4 stats cards (items, collections, favorite items, favorite collections), recent collections grid (type-colored top border), pinned item cards (type-colored left border, content preview, tags) and a list of the 10 most recent items. Added shadcn Card and Badge, mock-data selectors in src/lib/dashboard.ts (shared with the sidebar), and an ItemTypeIcon component. Dates are absolute because the page is prerendered.
