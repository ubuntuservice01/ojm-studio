# Dashboard v0.2

Visual references (patterns only; no third-party template source copied):
- https://github.com/satnaing/shadcn-admin — MIT; latest commit checked: 2026-12-04.
- https://github.com/shadcndashboard/shadcndashboard — MIT; latest commit checked: 2026-11-14.

Uses existing shadcn Card/Button and Recharts dependency. The 7/14/30 day filters are anchored to 2026-12-16, the fixed synthetic snapshot, not today's date. Cards, area, pie and bar charts use the same demo records. No external services, production data, new dependencies or database changes. The legend toggles chart series; status buttons highlight the corresponding slice. Module shortcuts navigate to the original demo views (not a filtered production record list).

Run `bun run test` and `bun run build` before deployment.
