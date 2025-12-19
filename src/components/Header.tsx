'use client';

import { SortBy, SortOrder, Filters } from '@/types';
import { SortDropdown } from './SortDropdown';
import { FilterDropdown } from './FilterDropdown';
import { Layers, Plus } from 'lucide-react';

interface HeaderProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  filters: Filters;
  onSortByChange: (sortBy: SortBy) => void;
  onSortOrderToggle: () => void;
  onFiltersChange: (filters: Filters) => void;
  onClearFilters: () => void;
  onAddProject: () => void;
}

export function Header({
  sortBy,
  sortOrder,
  filters,
  onSortByChange,
  onSortOrderToggle,
  onFiltersChange,
  onClearFilters,
  onAddProject,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-bg-primary">
      <div className="flex items-center gap-3">
        <div className="text-accent">
          <Layers size={24} />
        </div>
        <h1 className="text-lg font-semibold text-text-primary">Vibe Board</h1>
      </div>

      <div className="flex items-center gap-2">
        <SortDropdown
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortByChange={onSortByChange}
          onSortOrderToggle={onSortOrderToggle}
        />

        <FilterDropdown
          filters={filters}
          onFiltersChange={onFiltersChange}
          onClearFilters={onClearFilters}
        />

        <button
          onClick={onAddProject}
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-accent text-white rounded-lg hover:bg-accent-muted transition-colors"
        >
          <Plus size={16} />
          <span>Project</span>
        </button>
      </div>
    </header>
  );
}
