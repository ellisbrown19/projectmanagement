'use client';

import { useCallback } from 'react';
import { Task, Attachment } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '@/lib/utils';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('vibe-tasks', []);

  const addTask = useCallback((workstreamId: string, title: string) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: generateId(),
      workstreamId,
      title,
      status: 'not-started',
      priority: 'medium',
      openedDate: now,
      attachments: [],
      createdAt: now,
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, [setTasks]);

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'workstreamId' | 'createdAt'>>) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, ...updates } : task
    ));
  }, [setTasks]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [setTasks]);

  const deleteByWorkstream = useCallback((workstreamId: string) => {
    setTasks(prev => prev.filter(task => task.workstreamId !== workstreamId));
  }, [setTasks]);

  const getByWorkstream = useCallback((workstreamId: string) => {
    return tasks.filter(task => task.workstreamId === workstreamId);
  }, [tasks]);

  const addAttachment = useCallback((taskId: string, name: string, url: string) => {
    const attachment: Attachment = {
      id: generateId(),
      name,
      url,
    };
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, attachments: [...task.attachments, attachment] }
        : task
    ));
    return attachment;
  }, [setTasks]);

  const removeAttachment = useCallback((taskId: string, attachmentId: string) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, attachments: task.attachments.filter(a => a.id !== attachmentId) }
        : task
    ));
  }, [setTasks]);

  const duplicateTask = useCallback((id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return null;

    const now = new Date().toISOString();
    const newTask: Task = {
      ...task,
      id: generateId(),
      title: `${task.title} (copy)`,
      openedDate: now,
      createdAt: now,
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, [tasks, setTasks]);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    deleteByWorkstream,
    getByWorkstream,
    addAttachment,
    removeAttachment,
    duplicateTask,
  };
}
