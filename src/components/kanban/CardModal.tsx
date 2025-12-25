"use client";

import { useState, useEffect } from "react";
import { KanbanCard, Priority, PRIORITIES } from "@/types";
import { cn } from "@/lib/utils";

interface CardModalProps {
  card: KanbanCard;
  onSave: (updates: { title: string; description: string; priority: Priority; dueDate?: string }) => void;
  onClose: () => void;
}

export function CardModal({ card, onSave, onClose }: CardModalProps) {
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description || "");
  const [priority, setPriority] = useState<Priority>(card.priority || "medium");
  const [dueDate, setDueDate] = useState(card.dueDate || "");

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSave({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || undefined,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-background-secondary border border-border rounded-lg w-full max-w-md mx-4 p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-medium text-zinc-100 mb-4">Edit Card</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              className="w-full bg-background-tertiary border border-border rounded px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Add a description..."
              className="w-full bg-background-tertiary border border-border rounded px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-accent resize-none"
            />
          </div>

          {/* Priority Selection */}
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Priority</label>
            <div className="flex gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded text-sm",
                    priority === p.id
                      ? "bg-background-tertiary border-2 border-accent text-zinc-100"
                      : "bg-background-tertiary border border-border text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  <div className={cn("w-2 h-2 rounded-full", p.color)} />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Due Date</label>
            <div className="flex gap-2">
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="flex-1 bg-background-tertiary border border-border rounded px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-accent"
              />
              {dueDate && (
                <button
                  type="button"
                  onClick={() => setDueDate("")}
                  className="px-3 py-2 bg-background-tertiary border border-border rounded text-zinc-400 hover:text-zinc-200 text-sm"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-accent hover:bg-accent-hover text-white text-sm font-medium py-2 px-4 rounded"
            >
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-background-tertiary hover:bg-zinc-700 text-zinc-300 text-sm font-medium py-2 px-4 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
