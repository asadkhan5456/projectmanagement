"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { TodoItem, TodoState } from "@/types";
import { generateId } from "@/lib/utils";

const STORAGE_KEY = "pm-todos";

const initialState: TodoState = {
  items: [],
};

export function useTodos() {
  const [state, setState] = useLocalStorage<TodoState>(
    STORAGE_KEY,
    initialState
  );

  const addTodo = useCallback(
    (text: string) => {
      const newTodo: TodoItem = {
        id: generateId(),
        text,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        items: [...prev.items, newTodo],
      }));

      return newTodo;
    },
    [setState]
  );

  const toggleTodo = useCallback(
    (todoId: string) => {
      setState((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === todoId ? { ...item, completed: !item.completed } : item
        ),
      }));
    },
    [setState]
  );

  const deleteTodo = useCallback(
    (todoId: string) => {
      setState((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.id !== todoId),
      }));
    },
    [setState]
  );

  const updateTodo = useCallback(
    (todoId: string, text: string) => {
      setState((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === todoId ? { ...item, text } : item
        ),
      }));
    },
    [setState]
  );

  const clearCompleted = useCallback(() => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => !item.completed),
    }));
  }, [setState]);

  return {
    todos: state.items,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
  };
}
