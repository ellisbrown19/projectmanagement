'use client';

import { useCallback } from 'react';
import { Workstream } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '@/lib/utils';

export function useWorkstreams() {
  const [workstreams, setWorkstreams] = useLocalStorage<Workstream[]>('vibe-workstreams', []);

  const addWorkstream = useCallback((projectId: string, name: string, description?: string) => {
    const newWorkstream: Workstream = {
      id: generateId(),
      projectId,
      name,
      description,
      createdAt: new Date().toISOString(),
      isExpanded: true,
    };
    setWorkstreams(prev => [...prev, newWorkstream]);
    return newWorkstream;
  }, [setWorkstreams]);

  const updateWorkstream = useCallback((id: string, updates: Partial<Omit<Workstream, 'id' | 'projectId' | 'createdAt'>>) => {
    setWorkstreams(prev => prev.map(workstream =>
      workstream.id === id ? { ...workstream, ...updates } : workstream
    ));
  }, [setWorkstreams]);

  const deleteWorkstream = useCallback((id: string) => {
    setWorkstreams(prev => prev.filter(workstream => workstream.id !== id));
  }, [setWorkstreams]);

  const deleteByProject = useCallback((projectId: string) => {
    setWorkstreams(prev => prev.filter(workstream => workstream.projectId !== projectId));
  }, [setWorkstreams]);

  const getByProject = useCallback((projectId: string) => {
    return workstreams.filter(workstream => workstream.projectId === projectId);
  }, [workstreams]);

  const toggleExpand = useCallback((id: string) => {
    setWorkstreams(prev => prev.map(workstream =>
      workstream.id === id ? { ...workstream, isExpanded: !workstream.isExpanded } : workstream
    ));
  }, [setWorkstreams]);

  return {
    workstreams,
    addWorkstream,
    updateWorkstream,
    deleteWorkstream,
    deleteByProject,
    getByProject,
    toggleExpand,
  };
}
