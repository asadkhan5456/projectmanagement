"use client";

import { useCallback, useEffect, useRef } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { Note, NotesState } from "@/types";
import { generateId } from "@/lib/utils";

const STORAGE_KEY = "pm-notes";

const initialState: NotesState = {
  notes: [],
  activeNoteId: null,
};

export function useNotes() {
  const [state, setState] = useLocalStorage<NotesState>(
    STORAGE_KEY,
    initialState
  );

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const addNote = useCallback(() => {
    const newNote: Note = {
      id: generateId(),
      title: "Untitled",
      content: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setState((prev) => ({
      notes: [...prev.notes, newNote],
      activeNoteId: newNote.id,
    }));

    return newNote;
  }, [setState]);

  const deleteNote = useCallback(
    (noteId: string) => {
      setState((prev) => {
        const newNotes = prev.notes.filter((note) => note.id !== noteId);
        const newActiveId =
          prev.activeNoteId === noteId
            ? newNotes[0]?.id ?? null
            : prev.activeNoteId;

        return {
          notes: newNotes,
          activeNoteId: newActiveId,
        };
      });
    },
    [setState]
  );

  const setActiveNote = useCallback(
    (noteId: string | null) => {
      setState((prev) => ({
        ...prev,
        activeNoteId: noteId,
      }));
    },
    [setState]
  );

  const updateNote = useCallback(
    (noteId: string, updates: Partial<Omit<Note, "id" | "createdAt">>) => {
      setState((prev) => ({
        ...prev,
        notes: prev.notes.map((note) =>
          note.id === noteId
            ? { ...note, ...updates, updatedAt: new Date().toISOString() }
            : note
        ),
      }));
    },
    [setState]
  );

  // Debounced update for auto-save while typing
  const updateNoteDebounced = useCallback(
    (noteId: string, updates: Partial<Omit<Note, "id" | "createdAt">>) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        updateNote(noteId, updates);
      }, 300);
    },
    [updateNote]
  );

  // Clean up debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const activeNote = state.notes.find(
    (note) => note.id === state.activeNoteId
  ) ?? null;

  return {
    notes: state.notes,
    activeNote,
    activeNoteId: state.activeNoteId,
    addNote,
    deleteNote,
    setActiveNote,
    updateNote,
    updateNoteDebounced,
  };
}
