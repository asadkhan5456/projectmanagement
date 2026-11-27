# Project Manager

A small personal planning board that runs in the browser: a Kanban board, a to-do list and notes side by side on one screen.

## Features

- **Kanban board** with three columns (To do, In progress, Complete). Drag cards between columns; each card has a title, description, priority (low, medium, high) and an optional due date.
- **To-do list** for quick tasks you can tick off.
- **Notes** panel for free text.
- Everything is saved in your browser's `localStorage`. There is no backend and no account; clearing site data clears the board.

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS and dnd-kit for drag and drop.

## Run it locally

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build a production version:

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/          Next.js entry (layout, page, global styles)
  components/   Dashboard, kanban/, todos/, notes/
  hooks/        useKanban, useTodos, useNotes, useLocalStorage
  types/        Shared TypeScript types
```
