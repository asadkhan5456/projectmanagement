"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { KanbanCard as KanbanCardType, ColumnId } from "@/types";
import { KanbanCard } from "./KanbanCard";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface KanbanColumnProps {
  id: ColumnId;
  title: string;
  cards: KanbanCardType[];
  onAddCard: (columnId: ColumnId, title: string, description?: string) => void;
  onEditCard: (card: KanbanCardType) => void;
  onDeleteCard: (cardId: string) => void;
}

const statusColors: Record<ColumnId, string> = {
  todo: "bg-status-todo",
  "in-progress": "bg-status-progress",
  complete: "bg-status-complete",
};

export function KanbanColumn({
  id,
  title,
  cards,
  onAddCard,
  onEditCard,
  onDeleteCard,
}: KanbanColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");

  const { setNodeRef, isOver } = useDroppable({
    id,
    data: {
      type: "column",
      columnId: id,
    },
  });

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      onAddCard(id, newCardTitle.trim());
      setNewCardTitle("");
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddCard();
    } else if (e.key === "Escape") {
      setNewCardTitle("");
      setIsAdding(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col min-h-0 bg-background-secondary/50 rounded-lg p-3",
        isOver && "ring-2 ring-accent/50"
      )}
    >
      {/* Column Header */}
      <div className="flex items-center gap-2 mb-3 px-1">
        <div className={cn("w-2 h-2 rounded-full", statusColors[id])} />
        <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
          {title}
        </h2>
        <span className="text-xs text-zinc-500 ml-auto">{cards.length}</span>
      </div>

      {/* Cards Container */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <SortableContext
          items={cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {cards.map((card) => (
              <KanbanCard
                key={card.id}
                card={card}
                onEdit={onEditCard}
                onDelete={onDeleteCard}
              />
            ))}
          </div>
        </SortableContext>

        {/* Empty State */}
        {cards.length === 0 && !isAdding && (
          <div className="border-2 border-dashed border-zinc-800 rounded-lg py-6 text-center text-zinc-600 text-xs">
            No cards yet
          </div>
        )}
      </div>

      {/* Add Card Section */}
      <div className="mt-3 pt-3 border-t border-border">
        {isAdding ? (
          <div className="space-y-2">
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Card title..."
              autoFocus
              className="w-full bg-background-tertiary border border-border rounded px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-accent"
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddCard}
                className="flex-1 bg-accent hover:bg-accent-hover text-white text-xs font-medium py-1.5 px-3 rounded"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setNewCardTitle("");
                  setIsAdding(false);
                }}
                className="flex-1 bg-background-tertiary hover:bg-zinc-700 text-zinc-300 text-xs font-medium py-1.5 px-3 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full text-left text-xs text-zinc-500 hover:text-zinc-300 py-2 px-2 rounded hover:bg-background-tertiary flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add card
          </button>
        )}
      </div>
    </div>
  );
}
