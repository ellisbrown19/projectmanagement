'use client';

import { useCallback, useState } from 'react';
import { Note } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '@/lib/utils';

export function useNotes() {
  const [notes, setNotes] = useLocalStorage<Note[]>('vibe-board-notes', []);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  const addNote = useCallback(() => {
    const newNote: Note = {
      id: generateId(),
      title: 'Untitled',
      content: '',
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
    return newNote;
  }, [setNotes]);

  const updateNote = useCallback((id: string, updates: Partial<Omit<Note, 'id'>>) => {
    setNotes(prev => prev.map(note =>
      note.id === id
        ? { ...note, ...updates, updatedAt: new Date().toISOString() }
        : note
    ));
  }, [setNotes]);

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
    if (activeNoteId === id) {
      setActiveNoteId(null);
    }
  }, [setNotes, activeNoteId]);

  const getActiveNote = useCallback(() => {
    return notes.find(note => note.id === activeNoteId) || null;
  }, [notes, activeNoteId]);

  return {
    notes,
    activeNoteId,
    setActiveNoteId,
    addNote,
    updateNote,
    deleteNote,
    getActiveNote,
  };
}
