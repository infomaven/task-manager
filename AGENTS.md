# Task Manager – Project Context

## 1. Project overview

- **What it is:** A single-page task manager (add, edit, complete, delete tasks; filter by all/active/completed).
- **What it does:** In-memory task list with optional due dates, inline edit, and confirmation for delete. No backend or persistence.
- **Audience:** General use; no auth or multi-user. Suited for demos, learning, or as a starter for a fuller app.

## 2. Tech stack

| Layer        | Choice              |
|-------------|---------------------|
| Framework   | Next.js 16 (App Router) |
| UI          | React 19            |
| Language    | TypeScript 5 (strict) |
| Styling     | Tailwind CSS 4      |
| E2E tests   | Playwright          |
| Lint        | ESLint (eslint-config-next) |

Fonts: Geist (next/font). No state library (React `useState` only).

## 3. Project structure

```
app/
  layout.tsx          # Root layout, fonts, globals
  page.tsx             # Home route – renders TaskManager
  globals.css          # Tailwind entry
  components/          # UI components (all client with "use client")
    TaskManager.tsx    # Top-level: state, filters, form + list
    TaskForm.tsx       # Add-task input + button
    TaskList.tsx       # List + edit state
    TaskItem.tsx       # Single task row (checkbox, edit, delete)
  lib/                 # (empty; for future shared utils)
tests/
  task-manager.spec.ts # Playwright e2e (add, complete, edit, delete)
```

- **Path alias:** `@/*` → project root (e.g. `@/app/components/TaskManager`).
- **Routes:** App Router only; single route `/` via `app/page.tsx`.

## 4. Commands

| Action   | Command           |
|----------|-------------------|
| Install  | `npm install`     |
| Dev      | `npm run dev`     |
| Build    | `npm run build`   |
| Start    | `npm run start`   |
| Lint     | `npm run lint`    |
| E2E      | `npm run test:e2e` |
| E2E UI   | `npm run test:e2e:ui` |

## 5. Conventions

- **Detailed rules:** See `.cursor/rules/` for TypeScript, Next.js, Playwright, Tailwind, accessibility, components, and path aliases.
- **High level:** TypeScript strict; Next.js App Router; Tailwind-only styling with `dark:` support; Playwright for e2e; semantic HTML and accessible names for `getByRole`-friendly tests.

## 6. Important files

| File | Role |
|------|------|
| `app/page.tsx` | Entry route; renders `<TaskManager />`. |
| `app/layout.tsx` | Root layout, fonts, `<html>`/`<body>`. |
| `app/components/TaskManager.tsx` | Main container: task state, filters, handlers, composes TaskForm + TaskList. |
| `app/components/TaskList.tsx` | Renders list of TaskItem; owns edit state. |
| `app/components/TaskItem.tsx` | Single task: checkbox, edit, delete. |
| `app/components/TaskForm.tsx` | Add-task input and submit. |
| `tests/task-manager.spec.ts` | E2E: load, add, complete, edit, delete. |
| `tsconfig.json` | `"strict": true`, paths `@/*`. |
| `playwright.config.ts` | Playwright base URL and config. |
