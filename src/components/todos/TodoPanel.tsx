"use client";

import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";
import { cn } from "@/lib/utils";

export function TodoPanel() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();
  const [newTodoText, setNewTodoText] = useState("");

  const handleAddTodo = () => {
    if (newTodoText.trim()) {
      addTodo(newTodoText.trim());
      setNewTodoText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="h-full flex flex-col bg-background-secondary/50 rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-zinc-300">Quick Todos</h2>
        <span className="text-xs text-zinc-500">
          {pendingCount} pending
        </span>
      </div>

      {/* Add Todo Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a todo..."
          className="flex-1 bg-background-tertiary border border-border rounded px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-accent"
        />
        <button
          onClick={handleAddTodo}
          disabled={!newTodoText.trim()}
          className="bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium py-2 px-3 rounded"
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
        </button>
      </div>

      {/* Todo List */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-1">
        {todos.length === 0 ? (
          <div className="text-center py-8 text-zinc-600 text-sm">
            No todos yet. Add one above.
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={cn(
                "group flex items-center gap-3 py-2 px-2 rounded hover:bg-background-tertiary",
                todo.completed && "opacity-60"
              )}
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={cn(
                  "w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center",
                  todo.completed
                    ? "bg-status-complete border-status-complete"
                    : "border-zinc-600 hover:border-zinc-400"
                )}
              >
                {todo.completed && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
              <span
                className={cn(
                  "flex-1 text-sm text-zinc-200",
                  todo.completed && "line-through text-zinc-500"
                )}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-zinc-700 rounded text-zinc-400 hover:text-red-400"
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
          ))
        )}
      </div>

      {/* Footer with Clear Completed */}
      {completedCount > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          <button
            onClick={clearCompleted}
            className="text-xs text-zinc-500 hover:text-zinc-300"
          >
            Clear {completedCount} completed
          </button>
        </div>
      )}
    </div>
  );
}
