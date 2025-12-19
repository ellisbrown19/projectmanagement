'use client';

import { useState } from 'react';
import { TodoItem as TodoItemType } from '@/types';
import { cn } from '@/lib/utils';
import { Check, Trash2 } from 'lucide-react';

interface TodoItemProps {
  todo: TodoItemType;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSubmit = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim());
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  return (
    <div className="group flex items-center gap-2 py-1.5">
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          'flex-shrink-0 w-4 h-4 rounded border transition-colors',
          todo.completed
            ? 'bg-accent border-accent'
            : 'border-border hover:border-text-secondary'
        )}
      >
        {todo.completed && <Check size={14} className="text-white" />}
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={handleSubmit}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          className="flex-1 bg-transparent text-sm text-text-primary focus:outline-none"
          autoFocus
        />
      ) : (
        <span
          onClick={() => setIsEditing(true)}
          className={cn(
            'flex-1 text-sm cursor-text',
            todo.completed ? 'text-text-secondary line-through' : 'text-text-primary'
          )}
        >
          {todo.text}
        </span>
      )}

      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 p-1 text-text-secondary hover:text-tag-red transition-opacity"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
