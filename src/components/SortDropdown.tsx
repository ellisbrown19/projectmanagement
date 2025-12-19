'use client';

import { useState, useRef, useEffect } from 'react';
import { SortBy, SortOrder } from '@/types';
import { cn } from '@/lib/utils';
import { ArrowUpDown, ArrowUp, ArrowDown, Check } from 'lucide-react';

interface SortDropdownProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSortByChange: (sortBy: SortBy) => void;
  onSortOrderToggle: () => void;
}

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'priority', label: 'Priority' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'status', label: 'Status' },
  { value: 'openedDate', label: 'Opened Date' },
];

export function SortDropdown({ sortBy, sortOrder, onSortByChange, onSortOrderToggle }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const currentLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label || 'Default';

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-colors"
      >
        <ArrowUpDown size={16} />
        <span>Sort: {currentLabel}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-bg-secondary border border-border rounded-lg shadow-lg z-50 py-1">
          {SORT_OPTIONS.map(option => (
            <button
              key={option.value}
              onClick={() => {
                onSortByChange(option.value);
                setIsOpen(false);
              }}
              className={cn(
                'flex items-center justify-between w-full px-3 py-1.5 text-sm text-left hover:bg-bg-tertiary transition-colors',
                option.value === sortBy ? 'text-accent' : 'text-text-primary'
              )}
            >
              <span>{option.label}</span>
              {option.value === sortBy && <Check size={14} />}
            </button>
          ))}

          <div className="border-t border-border my-1" />

          <button
            onClick={() => {
              onSortOrderToggle();
              setIsOpen(false);
            }}
            className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-text-primary hover:bg-bg-tertiary transition-colors"
          >
            {sortOrder === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
            <span>{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
