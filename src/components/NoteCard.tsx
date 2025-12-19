'use client';

import { Note } from '@/types';
import { cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  isActive: boolean;
  onClick: () => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, isActive, onClick, onDelete }: NoteCardProps) {
  const preview = note.content.slice(0, 60) || 'Empty note';

  return (
    <div
      onClick={onClick}
      className={cn(
        'group p-2.5 rounded-lg cursor-pointer transition-colors border',
        isActive
          ? 'bg-bg-tertiary border-accent/30'
          : 'bg-bg-secondary border-transparent hover:border-border'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className="text-sm font-medium text-text-primary truncate">
            {note.title}
          </h4>
          <p className="text-xs text-text-secondary truncate mt-0.5">
            {preview}
          </p>
        </div>
        <button
          onClick={e => {
            e.stopPropagation();
            onDelete(note.id);
          }}
          className="opacity-0 group-hover:opacity-100 p-1 text-text-secondary hover:text-tag-red transition-opacity"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
