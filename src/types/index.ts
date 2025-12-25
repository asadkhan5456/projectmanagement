// Kanban Types
export type ColumnId = "todo" | "in-progress" | "complete";
export type Priority = "low" | "medium" | "high";

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  columnId: ColumnId;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
}

export const PRIORITIES: { id: Priority; label: string; color: string }[] = [
  { id: "low", label: "Low", color: "bg-zinc-500" },
  { id: "medium", label: "Medium", color: "bg-amber-500" },
  { id: "high", label: "High", color: "bg-red-500" },
];

export interface KanbanState {
  cards: KanbanCard[];
}

// Todo Types
export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface TodoState {
  items: TodoItem[];
}

// Notes Types
export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  createdAt: string;
}

export interface NotesState {
  notes: Note[];
  activeNoteId: string | null;
}

// Column config
export const COLUMNS: { id: ColumnId; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "complete", title: "Complete" },
];
