"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { KanbanCard, KanbanState, ColumnId, Priority } from "@/types";
import { generateId } from "@/lib/utils";

const STORAGE_KEY = "pm-kanban";

const initialState: KanbanState = {
  cards: [],
};

export function useKanban() {
  const [state, setState] = useLocalStorage<KanbanState>(
    STORAGE_KEY,
    initialState
  );

  const addCard = useCallback(
    (columnId: ColumnId, title: string, description?: string, priority: Priority = "medium", dueDate?: string) => {
      const newCard: KanbanCard = {
        id: generateId(),
        title,
        description,
        columnId,
        priority,
        dueDate,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        cards: [...prev.cards, newCard],
      }));

      return newCard;
    },
    [setState]
  );

  const updateCard = useCallback(
    (cardId: string, updates: Partial<Omit<KanbanCard, "id" | "createdAt">>) => {
      setState((prev) => ({
        ...prev,
        cards: prev.cards.map((card) =>
          card.id === cardId ? { ...card, ...updates } : card
        ),
      }));
    },
    [setState]
  );

  const deleteCard = useCallback(
    (cardId: string) => {
      setState((prev) => ({
        ...prev,
        cards: prev.cards.filter((card) => card.id !== cardId),
      }));
    },
    [setState]
  );

  const moveCard = useCallback(
    (cardId: string, toColumnId: ColumnId) => {
      setState((prev) => ({
        ...prev,
        cards: prev.cards.map((card) =>
          card.id === cardId ? { ...card, columnId: toColumnId } : card
        ),
      }));
    },
    [setState]
  );

  const reorderCards = useCallback(
    (columnId: ColumnId, cardIds: string[]) => {
      setState((prev) => {
        const columnCards = prev.cards.filter((c) => c.columnId === columnId);
        const otherCards = prev.cards.filter((c) => c.columnId !== columnId);

        // Reorder based on cardIds array
        const reorderedCards = cardIds
          .map((id) => columnCards.find((c) => c.id === id))
          .filter((c): c is KanbanCard => c !== undefined);

        return {
          ...prev,
          cards: [...otherCards, ...reorderedCards],
        };
      });
    },
    [setState]
  );

  const getCardsByColumn = useCallback(
    (columnId: ColumnId): KanbanCard[] => {
      return state.cards.filter((card) => card.columnId === columnId);
    },
    [state.cards]
  );

  const getCardById = useCallback(
    (cardId: string): KanbanCard | undefined => {
      return state.cards.find((card) => card.id === cardId);
    },
    [state.cards]
  );

  return {
    cards: state.cards,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    reorderCards,
    getCardsByColumn,
    getCardById,
  };
}
