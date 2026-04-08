'use client';

import { useState, useEffect, useCallback } from 'react';
import { Note } from '@/types';
import { NOTE_COLORS } from '@/utils/themes';

const STORAGE_KEY = 'wall-calendar-notes';

function loadNotes(): Note[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveNotesToStorage(notes: Note[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setNotes(loadNotes());
    setIsHydrated(true);
  }, []);

  const addNote = useCallback((dateKey: string, text: string) => {
    if (!text.trim()) return;
    const newNote: Note = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      dateKey,
      text: text.trim(),
      createdAt: new Date().toISOString(),
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
    };
    setNotes((prev) => {
      const updated = [newNote, ...prev];
      saveNotesToStorage(updated);
      return updated;
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      saveNotesToStorage(updated);
      return updated;
    });
  }, []);

  const getNotesForDate = useCallback((dateKey: string): Note[] => {
    return notes.filter((n) => n.dateKey === dateKey);
  }, [notes]);

  const getNotesForMonth = useCallback((year: number, month: number): Note[] => {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    return notes.filter((n) => n.dateKey.startsWith(prefix) || n.dateKey === `month:${prefix}`);
  }, [notes]);

  const hasNotesForDate = useCallback((dateKey: string): boolean => {
    return notes.some((n) => n.dateKey === dateKey);
  }, [notes]);

  return {
    notes,
    isHydrated,
    addNote,
    deleteNote,
    getNotesForDate,
    getNotesForMonth,
    hasNotesForDate,
  };
}
