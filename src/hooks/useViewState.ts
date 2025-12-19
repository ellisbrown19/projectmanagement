'use client';

import { useCallback } from 'react';
import { ViewState, SortBy, SortOrder, Filters, DEFAULT_VIEW_STATE } from '@/types';
import { useLocalStorage } from './useLocalStorage';

export function useViewState() {
  const [viewState, setViewState] = useLocalStorage<ViewState>('vibe-view-state', DEFAULT_VIEW_STATE);

  const setSortBy = useCallback((sortBy: SortBy) => {
    setViewState(prev => ({ ...prev, sortBy }));
  }, [setViewState]);

  const setSortOrder = useCallback((sortOrder: SortOrder) => {
    setViewState(prev => ({ ...prev, sortOrder }));
  }, [setViewState]);

  const toggleSortOrder = useCallback(() => {
    setViewState(prev => ({
      ...prev,
      sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc',
    }));
  }, [setViewState]);

  const setFilters = useCallback((filters: Filters) => {
    setViewState(prev => ({ ...prev, filters }));
  }, [setViewState]);

  const updateFilters = useCallback((updates: Partial<Filters>) => {
    setViewState(prev => ({
      ...prev,
      filters: { ...prev.filters, ...updates },
    }));
  }, [setViewState]);

  const clearFilters = useCallback(() => {
    setViewState(prev => ({ ...prev, filters: {} }));
  }, [setViewState]);

  const resetViewState = useCallback(() => {
    setViewState(DEFAULT_VIEW_STATE);
  }, [setViewState]);

  return {
    viewState,
    setSortBy,
    setSortOrder,
    toggleSortOrder,
    setFilters,
    updateFilters,
    clearFilters,
    resetViewState,
  };
}
