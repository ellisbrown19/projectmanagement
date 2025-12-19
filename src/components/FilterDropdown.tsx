'use client';

import { useState, useRef, useEffect } from 'react';
import { Filters, TaskStatus, TaskPriority, TASK_STATUSES, TASK_PRIORITIES } from '@/types';
import { hasActiveFilters, cn } from '@/lib/utils';
import { Filter, X } from 'lucide-react';

interface FilterDropdownProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onClearFilters: () => void;
}

export function FilterDropdown({ filters, onFiltersChange, onClearFilters }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasFilters = hasActiveFilters(filters);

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

  const toggleStatus = (status: TaskStatus) => {
    const current = filters.status || [];
    const updated = current.includes(status)
      ? current.filter(s => s !== status)
      : [...current, status];
    onFiltersChange({ ...filters, status: updated.length > 0 ? updated : undefined });
  };

  const togglePriority = (priority: TaskPriority) => {
    const current = filters.priority || [];
    const updated = current.includes(priority)
      ? current.filter(p => p !== priority)
      : [...current, priority];
    onFiltersChange({ ...filters, priority: updated.length > 0 ? updated : undefined });
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition-colors',
          hasFilters
            ? 'text-accent bg-accent/10 hover:bg-accent/20'
            : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
        )}
      >
        <Filter size={16} />
        <span>Filter</span>
        {hasFilters && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClearFilters();
            }}
            className="p-0.5 hover:bg-accent/30 rounded"
          >
            <X size={14} />
          </button>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-64 bg-bg-secondary border border-border rounded-lg shadow-lg z-50 p-3">
          {/* Status Filter */}
          <div className="mb-4">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">Status</h4>
            <div className="flex flex-wrap gap-1">
              {TASK_STATUSES.map(status => (
                <button
                  key={status.value}
                  onClick={() => toggleStatus(status.value)}
                  className={cn(
                    'flex items-center gap-1.5 px-2 py-1 text-xs rounded-full border transition-colors',
                    filters.status?.includes(status.value)
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border text-text-secondary hover:border-text-secondary'
                  )}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: status.color }}
                  />
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div className="mb-4">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">Priority</h4>
            <div className="flex flex-wrap gap-1">
              {TASK_PRIORITIES.map(priority => (
                <button
                  key={priority.value}
                  onClick={() => togglePriority(priority.value)}
                  className={cn(
                    'flex items-center gap-1.5 px-2 py-1 text-xs rounded-full border transition-colors',
                    filters.priority?.includes(priority.value)
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border text-text-secondary hover:border-text-secondary'
                  )}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: priority.color }}
                  />
                  {priority.label}
                </button>
              ))}
            </div>
          </div>

          {/* Owner Filter */}
          <div className="mb-4">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">Owner</h4>
            <input
              type="text"
              value={filters.owner || ''}
              onChange={e => onFiltersChange({ ...filters, owner: e.target.value || undefined })}
              placeholder="Filter by owner..."
              className="w-full bg-bg-primary border border-border rounded px-2 py-1 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
            />
          </div>

          {/* Clear Button */}
          {hasFilters && (
            <button
              onClick={onClearFilters}
              className="w-full px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded transition-colors"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
