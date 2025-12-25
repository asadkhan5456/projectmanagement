"use client";

import { KanbanBoard } from "./kanban/KanbanBoard";
import { TodoPanel } from "./todos/TodoPanel";
import { NotesPanel } from "./notes/NotesPanel";

export function Dashboard() {
  return (
    <div className="h-screen flex flex-col bg-background-primary">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-border px-6 py-4">
        <h1 className="text-lg font-semibold text-zinc-100">
          Project Manager
        </h1>
      </header>

      {/* Main Content - Three Column Layout */}
      <main className="flex-1 flex gap-4 p-4 min-h-0">
        {/* Kanban Board - 60% */}
        <div className="flex-[3] min-w-0">
          <KanbanBoard />
        </div>

        {/* Todo Panel - 20% */}
        <div className="flex-[1] min-w-0">
          <TodoPanel />
        </div>

        {/* Notes Panel - 20% */}
        <div className="flex-[1] min-w-0">
          <NotesPanel />
        </div>
      </main>
    </div>
  );
}
