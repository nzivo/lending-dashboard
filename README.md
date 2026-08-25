# Senti Salary Advance — Admin Portal

Internal admin/back-office web app for **Senti**, a micro-credit product in Kenya that lets employees draw salary advances against their pay. This repo is the staff-facing dashboard used to manage partner companies, employees, loans, disbursement channels, and reconciliation — it is not the end-user borrowing app.

> Current state: the UI is fully built out with **mock/hardcoded data** and a simulated login. There is no backend, database, or auth integration wired up yet (see [Project status](#project-status)).

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4
- **UI components:** [shadcn/ui](https://ui.shadcn.com) (`new-york` style) built on Radix UI primitives, icons via `lucide-react`
- **Forms/validation:** `react-hook-form` + `zod`
- **Charts:** `recharts`
- **Package manager:** `pnpm`

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The login screen accepts any input (auth is simulated) and there is also a "Skip to Dashboard (Dev Only)" link for quick access during development.

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build
pnpm lint    # eslint
```

## Project structure

```
app/
  page.tsx                       Login screen (public-facing marketing panel + login form)
  layout.tsx                     Root layout (fonts, metadata, Vercel Analytics)
  dashboard/
    layout.tsx                   Dashboard shell: collapsible sidebar nav + top bar
    page.tsx                     Overview: KPIs, revenue chart, recent loans table
    portfolio/page.tsx           Loan portfolio: outstanding balance, risk breakdown, by-company table
    companies/page.tsx           List/manage partner companies
    onboarding/page.tsx          Company onboarding flow
    loan-rates/page.tsx          Per-company loan rate/limit configuration
    employees/page.tsx           Employee records across companies
    loans/page.tsx               Loan applications/disbursements
    offboarding/page.tsx         Employee/company offboarding
    reconciliation/page.tsx      Repayment/disbursement reconciliation
    channels/ussd/page.tsx       USSD flow configuration
    channels/whatsapp/page.tsx   WhatsApp flow configuration
    settings/page.tsx            Admin profile, notifications, security, system preferences

components/
  login-form.tsx                 Login form (client component)
  theme-provider.tsx              next-themes wrapper (light/dark support)
  ui/                             shadcn/ui primitives (button, card, dialog, table, sidebar, etc.)

hooks/            use-mobile, use-toast
lib/utils.ts      cn() class-merging helper
styles/globals.css, app/globals.css   Tailwind + design tokens
public/           icons, placeholder images
```

## Navigation map

The dashboard sidebar (`app/dashboard/layout.tsx`) is the source of truth for available sections:

- Dashboard (overview)
- Portfolio
- Companies → All Companies, Onboarding, Loan Rates
- Employees
- Loans
- Channel Flows → USSD Flows, WhatsApp Flows
- Reconciliation
- Offboarding
- Settings

## Project status

- ✅ All dashboard pages render with realistic **mock data** hardcoded in each page file.
- ✅ Design system, theming (light/dark via `next-themes`), and full shadcn/ui component set are in place.
- ⚠️ **No backend integration** — there is no API layer, database, or persisted state. Data resets on reload and edits made in the UI are not saved.
- ⚠️ **No real authentication** — `components/login-form.tsx` simulates a network call and redirects to `/dashboard` regardless of credentials.
- ✅ Every sidebar link now resolves to a page, including `Portfolio` and `Settings` (both mock-data only, like the rest of the app).

## Notes

- `app/layout.tsx` sets `suppressHydrationWarning` on `<html>`/`<body>` to silence false-positive hydration warnings caused by browser extensions injecting attributes (e.g. `bis_skin_checked`) into the DOM — this is not an application bug.
- Path alias `@/*` maps to the project root (see `tsconfig.json` / `components.json`).
