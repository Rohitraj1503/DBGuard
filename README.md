# DBGuard Frontend

A React 19 + Vite frontend for DBGuard, a PostgreSQL performance intelligence platform.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Current scope

- Landing page
- Dashboard overview
- Query Analyzer UI
- Index Advisor UI
- Optimization Lab UI
- Locks & Transactions, Table Health, Connection Monitor and Reports navigation shells

The current interface uses sample/demo metrics. It does not connect to PostgreSQL or execute SQL yet. Backend integration will be added in a later phase.

## Stack

- React 19 + Vite
- Tailwind CSS 4 (Vite plugin)
- Recharts
- Lucide React
