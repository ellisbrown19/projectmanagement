'use client';

import { useCallback } from 'react';
import { Project, PROJECT_COLORS } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '@/lib/utils';

export function useProjects() {
  const [projects, setProjects] = useLocalStorage<Project[]>('vibe-projects', []);

  const addProject = useCallback((name: string, description?: string) => {
    const newProject: Project = {
      id: generateId(),
      name,
      description,
      color: PROJECT_COLORS[projects.length % PROJECT_COLORS.length],
      createdAt: new Date().toISOString(),
      isExpanded: true,
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  }, [setProjects, projects.length]);

  const updateProject = useCallback((id: string, updates: Partial<Omit<Project, 'id' | 'createdAt'>>) => {
    setProjects(prev => prev.map(project =>
      project.id === id ? { ...project, ...updates } : project
    ));
  }, [setProjects]);

  const deleteProject = useCallback((id: string) => {
    setProjects(prev => prev.filter(project => project.id !== id));
  }, [setProjects]);

  const toggleExpand = useCallback((id: string) => {
    setProjects(prev => prev.map(project =>
      project.id === id ? { ...project, isExpanded: !project.isExpanded } : project
    ));
  }, [setProjects]);

  const expandAll = useCallback(() => {
    setProjects(prev => prev.map(project => ({ ...project, isExpanded: true })));
  }, [setProjects]);

  const collapseAll = useCallback(() => {
    setProjects(prev => prev.map(project => ({ ...project, isExpanded: false })));
  }, [setProjects]);

  return {
    projects,
    addProject,
    updateProject,
    deleteProject,
    toggleExpand,
    expandAll,
    collapseAll,
  };
}
