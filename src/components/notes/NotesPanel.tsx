"use client";

import { useState, useEffect } from "react";
import { useNotes } from "@/hooks/useNotes";
import { cn, formatDate } from "@/lib/utils";

export function NotesPanel() {
  const {
    notes,
    activeNote,
    activeNoteId,
    addNote,
    deleteNote,
    setActiveNote,
    updateNoteDebounced,
  } = useNotes();

  const [localContent, setLocalContent] = useState("");
  const [localTitle, setLocalTitle] = useState("");

  // Sync local state with active note
  useEffect(() => {
    if (activeNote) {
      setLocalContent(activeNote.content);
      setLocalTitle(activeNote.title);
    } else {
      setLocalContent("");
      setLocalTitle("");
    }
  }, [activeNoteId, activeNote]);

  const handleContentChange = (value: string) => {
    setLocalContent(value);
    if (activeNoteId) {
      updateNoteDebounced(activeNoteId, { content: value });
    }
  };

  const handleTitleChange = (value: string) => {
    setLocalTitle(value);
    if (activeNoteId) {
      updateNoteDebounced(activeNoteId, { title: value });
    }
  };

  return (
    <div className="h-full flex flex-col bg-background-secondary/50 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-sm font-semibold text-zinc-300">Notes</h2>
        <button
          onClick={addNote}
          className="p-1.5 hover:bg-background-tertiary rounded text-zinc-400 hover:text-zinc-200"
          title="New note"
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

      {/* Notes List */}
      <div className="border-b border-border overflow-x-auto">
        <div className="flex min-w-max">
          {notes.length === 0 ? (
            <div className="px-4 py-3 text-xs text-zinc-500">
              No notes yet
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                role="tab"
                tabIndex={0}
                onClick={() => setActiveNote(note.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setActiveNote(note.id);
                  }
                }}
                className={cn(
                  "group flex items-center gap-2 px-3 py-2 text-left border-b-2 min-w-0 cursor-pointer",
                  activeNoteId === note.id
                    ? "border-accent bg-background-tertiary/50 text-zinc-100"
                    : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-background-tertiary/30"
                )}
              >
                <span className="text-xs truncate max-w-[80px]">
                  {note.title || "Untitled"}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNote(note.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-red-400"
                >
                  <svg
                    className="w-3 h-3"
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
      </div>

      {/* Note Editor */}
      {activeNote ? (
        <div className="flex-1 flex flex-col min-h-0 p-4">
          <input
            type="text"
            value={localTitle}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Note title..."
            className="bg-transparent text-sm font-medium text-zinc-100 placeholder-zinc-500 focus:outline-none mb-2"
          />
          <textarea
            value={localContent}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="Start typing..."
            className="flex-1 bg-transparent text-sm text-zinc-300 placeholder-zinc-600 focus:outline-none resize-none leading-relaxed"
          />
          <div className="mt-2 text-xs text-zinc-600">
            Last updated: {formatDate(activeNote.updatedAt)}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-zinc-600 text-sm">
          <div className="text-center">
            <p className="mb-2">No note selected</p>
            <button
              onClick={addNote}
              className="text-accent hover:text-accent-hover text-xs"
            >
              Create a new note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
