'use client';

import { useNotes } from '@/hooks/useNotes';
import { NoteCard } from './NoteCard';
import { NoteEditor } from './NoteEditor';
import { Plus, FileText } from 'lucide-react';

export function NotesArea() {
  const { notes, activeNoteId, setActiveNoteId, addNote, updateNote, deleteNote, getActiveNote } = useNotes();
  const activeNote = getActiveNote();

  if (activeNote) {
    return (
      <NoteEditor
        note={activeNote}
        onUpdate={updateNote}
        onBack={() => setActiveNoteId(null)}
      />
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-text-primary">Notes</h2>
        <button
          onClick={addNote}
          className="p-1 text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-text-secondary/50">
            <FileText size={24} className="mb-2" />
            <p className="text-sm">No notes yet</p>
            <button
              onClick={addNote}
              className="mt-2 text-sm text-accent hover:text-accent-muted"
            >
              Create one
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                isActive={note.id === activeNoteId}
                onClick={() => setActiveNoteId(note.id)}
                onDelete={deleteNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
