"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { KanbanCard as KanbanCardType, PRIORITIES } from "@/types";
import { cn } from "@/lib/utils";

const priorityColors: Record<string, string> = {
  low: "bg-zinc-500",
  medium: "bg-amber-500",
  high: "bg-red-500",
};

function formatDueDate(dateStr: string): { text: string; isOverdue: boolean; isSoon: boolean } {
  const date = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(date);
  dueDate.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const text = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return {
    text,
    isOverdue: diffDays < 0,
    isSoon: diffDays >= 0 && diffDays <= 2,
  };
}

interface KanbanCardProps {
  card: KanbanCardType;
  onEdit?: (card: KanbanCardType) => void;
  onDelete?: (cardId: string) => void;
  isDragOverlay?: boolean;
}

export function KanbanCard({
  card,
  onEdit,
  onDelete,
  isDragOverlay,
}: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: "card",
      card,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "bg-background-secondary border border-border rounded-lg p-3",
        "cursor-grab active:cursor-grabbing",
        "hover:border-zinc-600 group",
        isDragging && "opacity-50",
        isDragOverlay && "shadow-xl rotate-2 scale-105"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium text-zinc-100 flex-1">
          {card.title}
        </h3>
        {!isDragOverlay && (
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(card);
              }}
              className="p-1 hover:bg-background-tertiary rounded text-zinc-400 hover:text-zinc-200"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(card.id);
              }}
              className="p-1 hover:bg-background-tertiary rounded text-zinc-400 hover:text-red-400"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
      {card.description && (
        <p className="text-xs text-zinc-400 mt-2 line-clamp-2">
          {card.description}
        </p>
      )}

      {/* Priority and Due Date Footer */}
      <div className="flex items-center gap-2 mt-3 pt-2 border-t border-border/50">
        {/* Priority Dot */}
        <div className="flex items-center gap-1.5">
          <div className={cn("w-2 h-2 rounded-full", priorityColors[card.priority || "medium"])} />
          <span className="text-[10px] text-zinc-500 capitalize">{card.priority || "medium"}</span>
        </div>

        {/* Due Date */}
        {card.dueDate && (() => {
          const { text, isOverdue, isSoon } = formatDueDate(card.dueDate);
          return (
            <div
              className={cn(
                "flex items-center gap-1 text-[10px] ml-auto",
                isOverdue ? "text-red-400" : isSoon ? "text-amber-400" : "text-zinc-500"
              )}
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {text}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
