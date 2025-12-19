'use client';

import { useEffect, useState, useRef } from 'react';
import { Note } from '@/types';
import { ArrowLeft } from 'lucide-react';

interface NoteEditorProps {
  note: Note;
  onUpdate: (id: string, updates: Partial<Omit<Note, 'id'>>) => void;
  onBack: () => void;
}

export function NoteEditor({ note, onUpdate, onBack }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const titleRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
  }, [note.id, note.title, note.content]);

  const saveChanges = (updates: Partial<Omit<Note, 'id'>>) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      onUpdate(note.id, updates);
    }, 300);
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    saveChanges({ title: value || 'Untitled' });
  };

  const handleContentChange = (value: string) => {
    setContent(value);
    saveChanges({ content: value });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={onBack}
          className="p-1 text-text-secondary hover:text-text-primary rounded"
        >
          <ArrowLeft size={16} />
        </button>
        <input
          ref={titleRef}
          type="text"
          value={title}
          onChange={e => handleTitleChange(e.target.value)}
          placeholder="Note title"
          className="flex-1 bg-transparent text-sm font-medium text-text-primary placeholder:text-text-secondary/50 focus:outline-none"
        />
      </div>

      <textarea
        value={content}
        onChange={e => handleContentChange(e.target.value)}
        placeholder="Start writing..."
        className="flex-1 w-full bg-transparent text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none resize-none leading-relaxed"
      />
    </div>
  );
}
