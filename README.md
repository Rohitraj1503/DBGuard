# DBGuard — Database Performance Intelligence

DBGuard is a PostgreSQL-focused database performance dashboard. This repository currently contains the frontend prototype, built with React 19 and Vite.

## Frontend modules

- **Landing page** — product overview and entry point.
- **Dashboard** — health score, query performance, alerts and resource utilization.
- **Query Analyzer** — editable SQL workspace, sample query presets, execution-plan view, result preview and query statistics.
- **Index Advisor** — index recommendations, existing index inventory and unused-index review.
- **Locks & Transactions** — transaction/session table, wait events and safe demo-only inspection actions.
- **Table Health** — table size, estimated rows, dead tuples, bloat status, search, filters and detail inspector.
- **Connection Monitor** — connection pool utilization, state distribution and session list.
- **Optimization Lab** — before/after comparison, performance chart and optimization history.
- **Reports** — report type/date filters, report summaries and export interface.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Technology

- React 19
- Vite 6
- Tailwind CSS 4 (Vite plugin)
- Recharts
- Lucide React

## Current implementation status

All eight dashboard modules and the public landing page are implemented as a responsive frontend prototype. The interface uses clearly identified sample/demo data. No live PostgreSQL connection is configured yet; SQL execution, catalog inspection, session control, and report generation will require the backend integration phase.

## Safety note

Demo actions do not execute SQL against a real database, create indexes, terminate sessions, or modify table data. Review and authorize any future production database operation through a backend with appropriate permissions and safeguards.
