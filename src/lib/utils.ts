import { Task, SortBy, SortOrder, Filters, TaskStatus, TaskPriority } from '@/types';

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays > 0 && diffDays <= 7) return `In ${diffDays} days`;
  if (diffDays < 0 && diffDays >= -7) return `${Math.abs(diffDays)} days ago`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function isOverdue(dateString: string): boolean {
  const date = new Date(dateString);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return date < now;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Sorting helpers
const priorityOrder: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

const statusOrder: Record<TaskStatus, number> = {
  'blocked': 0,
  'in-progress': 1,
  'not-started': 2,
  'complete': 3,
};

export function sortTasks(tasks: Task[], sortBy: SortBy, sortOrder: SortOrder): Task[] {
  const sorted = [...tasks].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'priority':
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) comparison = 0;
        else if (!a.dueDate) comparison = 1;
        else if (!b.dueDate) comparison = -1;
        else comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        break;
      case 'status':
        comparison = statusOrder[a.status] - statusOrder[b.status];
        break;
      case 'openedDate':
        comparison = new Date(a.openedDate).getTime() - new Date(b.openedDate).getTime();
        break;
      case 'default':
      default:
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return sorted;
}

// Filtering helpers
export function filterTasks(tasks: Task[], filters: Filters): Task[] {
  return tasks.filter(task => {
    // Status filter
    if (filters.status && filters.status.length > 0) {
      if (!filters.status.includes(task.status)) return false;
    }

    // Priority filter
    if (filters.priority && filters.priority.length > 0) {
      if (!filters.priority.includes(task.priority)) return false;
    }

    // Due date range filter
    if (filters.dueDateFrom && task.dueDate) {
      if (new Date(task.dueDate) < new Date(filters.dueDateFrom)) return false;
    }
    if (filters.dueDateTo && task.dueDate) {
      if (new Date(task.dueDate) > new Date(filters.dueDateTo)) return false;
    }

    // Owner filter
    if (filters.owner && task.owner) {
      if (!task.owner.toLowerCase().includes(filters.owner.toLowerCase())) return false;
    }

    return true;
  });
}

// Check if any filters are active
export function hasActiveFilters(filters: Filters): boolean {
  return !!(
    (filters.status && filters.status.length > 0) ||
    (filters.priority && filters.priority.length > 0) ||
    filters.dueDateFrom ||
    filters.dueDateTo ||
    filters.owner
  );
}
