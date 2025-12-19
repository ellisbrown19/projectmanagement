'use client';

import { useState, useRef, useEffect } from 'react';
import { cn, formatDateShort, isOverdue } from '@/lib/utils';
import { Calendar, X } from 'lucide-react';

interface InlineDateProps {
  value?: string;
  onChange: (value: string | undefined) => void;
  className?: string;
}

export function InlineDate({ value, onChange, className }: InlineDateProps) {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.showPicker?.();
    }
  }, [isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value || undefined);
    setIsEditing(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(undefined);
  };

  const overdue = value && isOverdue(value);

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="date"
        value={value || ''}
        onChange={handleChange}
        onBlur={() => setIsEditing(false)}
        className={cn(
          'w-full bg-bg-primary border border-accent rounded px-2 py-1 text-sm text-text-primary focus:outline-none',
          className
        )}
      />
    );
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className={cn(
        'group flex items-center gap-1 px-2 py-1 text-sm cursor-pointer rounded hover:bg-bg-tertiary transition-colors',
        overdue ? 'text-tag-red' : value ? 'text-text-primary' : 'text-text-secondary',
        className
      )}
    >
      <Calendar size={14} className="flex-shrink-0" />
      <span className="truncate">{value ? formatDateShort(value) : '—'}</span>
      {value && (
        <button
          onClick={handleClear}
          className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-tag-red transition-opacity"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}
