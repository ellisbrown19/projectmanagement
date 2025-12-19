'use client';

import { useCallback } from 'react';
import { Task, ColumnId, Tag, DEFAULT_COLUMNS } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '@/lib/utils';

export function useBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('vibe-board-tasks', []);

  const addTask = useCallback((
    title: string,
    columnId: ColumnId = 'todo',
    description?: string,
    tags: Tag[] = [],
    dueDate?: string
  ) => {
    const newTask: Task = {
      id: generateId(),
      title,
      description,
      tags,
      dueDate,
      columnId,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, [setTasks]);

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, ...updates } : task
    ));
  }, [setTasks]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [setTasks]);

  const moveTask = useCallback((taskId: string, targetColumnId: ColumnId) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, columnId: targetColumnId } : task
    ));
  }, [setTasks]);

  const getTasksByColumn = useCallback((columnId: ColumnId) => {
    return tasks.filter(task => task.columnId === columnId);
  }, [tasks]);

  return {
    tasks,
    columns: DEFAULT_COLUMNS,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByColumn,
  };
}
