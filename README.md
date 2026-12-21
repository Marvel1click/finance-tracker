# Luma Ledger

Luma Ledger is a browser-only personal budgeting demonstration. It combines a weekly money overview, spending plan, illustrative investment allocation and simple what-if planning without connecting to real financial accounts.

## Demo boundaries

- All names, balances, transactions, holdings, changes and goals are fictional.
- Nothing on the site is financial or investment advice.
- What is real: adding transactions and goals, filtering, and the totals, which are calculated from the listed transactions.
- Only what a visitor adds is saved, in their own browser (`localStorage`). Sample dates are worked out from today. "Reset demo data" in the footer removes the additions.
- The project has no authentication, bank connection, payment processing or backend.

## Stack

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS
- Recharts
- Static export for Render hosting

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit
```

## Routes

- `/`: weekly overview and demo transaction workflow
- `/budget`: spending-plan categories and drill-down
- `/portfolio`: fictional holdings and movement filters
- `/analytics`: goal creation and a deliberately simple what-if calculator

## Accessibility

The interface includes semantic navigation, visible focus styles, keyboard-accessible dialogs with focus containment, labelled inputs, responsive layouts and reduced-motion support.

## Deployment

The canonical demo is deployed from `main` on Render at [finance-tracker-4ih4.onrender.com](https://finance-tracker-4ih4.onrender.com). The Next.js configuration exports static files to `out/`; Render serves that output for every route.

---

[Built by Digital Marvels](https://www.digitalmarvels.tech)
