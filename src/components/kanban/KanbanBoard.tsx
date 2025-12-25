"use client";

import { useState, useCallback, useMemo } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { KanbanColumn } from "./KanbanColumn";
import { KanbanCard } from "./KanbanCard";
import { CardModal } from "./CardModal";
import { useKanban } from "@/hooks/useKanban";
import { COLUMNS, KanbanCard as KanbanCardType, ColumnId, Priority, PRIORITIES } from "@/types";
import { cn } from "@/lib/utils";

type FilterPriority = Priority | "all";

export function KanbanBoard() {
  const {
    cards,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    getCardsByColumn,
    getCardById,
  } = useKanban();

  const [activeCard, setActiveCard] = useState<KanbanCardType | null>(null);
  const [editingCard, setEditingCard] = useState<KanbanCardType | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<FilterPriority>("all");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Filter cards by priority
  const getFilteredCardsByColumn = useCallback(
    (columnId: ColumnId): KanbanCardType[] => {
      const columnCards = getCardsByColumn(columnId);
      if (priorityFilter === "all") return columnCards;
      return columnCards.filter((card) => card.priority === priorityFilter);
    },
    [getCardsByColumn, priorityFilter]
  );

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const { active } = event;
      const card = getCardById(active.id as string);
      setActiveCard(card ?? null);
    },
    [getCardById]
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;

      const activeId = active.id as string;

      // Get the column we're over
      const overData = over.data.current;
      let targetColumnId: ColumnId | undefined;

      if (overData?.type === "column") {
        targetColumnId = overData.columnId;
      } else if (overData?.type === "card") {
        targetColumnId = overData.card.columnId;
      }

      if (!targetColumnId) return;

      const activeCard = getCardById(activeId);
      if (!activeCard) return;

      // If dragging to a different column, move the card
      if (activeCard.columnId !== targetColumnId) {
        moveCard(activeId, targetColumnId);
      }
    },
    [getCardById, moveCard]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveCard(null);

      const { active, over } = event;
      if (!over) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      if (activeId === overId) return;

      const activeCard = getCardById(activeId);
      if (!activeCard) return;
    },
    [getCardById]
  );

  const handleEditCard = useCallback((card: KanbanCardType) => {
    setEditingCard(card);
  }, []);

  const handleSaveCard = useCallback(
    (updates: { title: string; description: string; priority: Priority; dueDate?: string }) => {
      if (editingCard) {
        updateCard(editingCard.id, updates);
        setEditingCard(null);
      }
    },
    [editingCard, updateCard]
  );

  // Count cards by priority for filter badges
  const priorityCounts = useMemo(() => {
    const counts: Record<Priority | "all", number> = {
      all: cards.length,
      low: 0,
      medium: 0,
      high: 0,
    };
    cards.forEach((card) => {
      counts[card.priority || "medium"]++;
    });
    return counts;
  }, [cards]);

  return (
    <div className="h-full flex flex-col">
      {/* Priority Filter */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-zinc-500">Filter:</span>
        <button
          onClick={() => setPriorityFilter("all")}
          className={cn(
            "px-2.5 py-1 rounded text-xs",
            priorityFilter === "all"
              ? "bg-accent text-white"
              : "bg-background-secondary text-zinc-400 hover:text-zinc-200"
          )}
        >
          All ({priorityCounts.all})
        </button>
        {PRIORITIES.map((p) => (
          <button
            key={p.id}
            onClick={() => setPriorityFilter(p.id)}
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded text-xs",
              priorityFilter === p.id
                ? "bg-accent text-white"
                : "bg-background-secondary text-zinc-400 hover:text-zinc-200"
            )}
          >
            <div className={cn("w-1.5 h-1.5 rounded-full", p.color)} />
            {p.label} ({priorityCounts[p.id]})
          </button>
        ))}
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 grid grid-cols-3 gap-4 min-h-0">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              id={column.id}
              title={column.title}
              cards={getFilteredCardsByColumn(column.id)}
              onAddCard={addCard}
              onEditCard={handleEditCard}
              onDeleteCard={deleteCard}
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? (
            <KanbanCard card={activeCard} isDragOverlay />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Edit Card Modal */}
      {editingCard && (
        <CardModal
          card={editingCard}
          onSave={handleSaveCard}
          onClose={() => setEditingCard(null)}
        />
      )}
    </div>
  );
}
