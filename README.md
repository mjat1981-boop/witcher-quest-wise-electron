# Witcher Quest Wise — Electron Desktop

A desktop build of **Witcher Quest Wise**, a spoiler-aware quest guide and walkthrough
companion for *The Witcher 3*. This repo wraps the Vite + React web app in
[Electron](https://www.electronjs.org/) so it runs as a standalone native window on Windows.

## What it is

- **Web app:** Vite + React + TypeScript + Tailwind (shadcn/ui components), with quest,
  dialogue, bestiary, and tips data. Progress saves locally on your machine.
- **Desktop shell:** A minimal Electron main process (`electron/main.cjs`) that loads the
  built app in a 1280×800 window (`contextIsolation: true`, `nodeIntegration: false`).
- Packaged for Windows via `electron-builder`.

## Tech stack

| Layer | Tooling |
|-------|---------|
| UI | React 18, TypeScript, Tailwind CSS, shadcn/ui |
| Build | Vite |
| Desktop | Electron + electron-builder |
| Tests | Vitest, Playwright |

## Getting started

```bash
# install dependencies
npm install      # or: bun install

# run the web app in the browser (dev server on http://localhost:8080)
npm run dev

# run the app inside an Electron window (live reload)
npm run electron:dev

# build the web assets only
npm run build

# build a packaged Windows desktop app (dist-electron/)
npm run electron:build
```

## Project layout

```
electron/        Electron main process (window creation, app lifecycle)
src/             React app source (components, data, pages)
public/          Static assets (icons, etc.)
```

## Scripts

| Script | Purpose |
|--------|---------|
| `dev` | Vite dev server |
| `electron:dev` | Vite + Electron with live reload |
| `build` | Build web assets |
| `electron:build` | Build + package Windows desktop app |
| `lint` | ESLint |
| `test` | Vitest run |
