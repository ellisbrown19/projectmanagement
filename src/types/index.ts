// Project
export interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  createdAt: string;
  isExpanded: boolean;
}

// Workstream
export interface Workstream {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  createdAt: string;
  isExpanded: boolean;
}

// Task Status & Priority
export type TaskStatus = 'not-started' | 'in-progress' | 'blocked' | 'complete';
export type TaskPriority = 'high' | 'medium' | 'low';

export const TASK_STATUSES: { value: TaskStatus; label: string; color: string }[] = [
  { value: 'not-started', label: 'Not Started', color: '#71717a' },
  { value: 'in-progress', label: 'In Progress', color: '#3b82f6' },
  { value: 'blocked', label: 'Blocked', color: '#ef4444' },
  { value: 'complete', label: 'Complete', color: '#22c55e' },
];

export const TASK_PRIORITIES: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'high', label: 'High', color: '#ef4444' },
  { value: 'medium', label: 'Medium', color: '#eab308' },
  { value: 'low', label: 'Low', color: '#71717a' },
];

// Attachment (link)
export interface Attachment {
  id: string;
  name: string;
  url: string;
}

// Task
export interface Task {
  id: string;
  workstreamId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  owner?: string;
  openedDate: string;
  dueDate?: string;
  attachments: Attachment[];
  createdAt: string;
}

// View State
export type SortBy = 'default' | 'priority' | 'dueDate' | 'status' | 'openedDate';
export type SortOrder = 'asc' | 'desc';

export interface Filters {
  status?: TaskStatus[];
  priority?: TaskPriority[];
  dueDateFrom?: string;
  dueDateTo?: string;
  owner?: string;
}

export interface ViewState {
  sortBy: SortBy;
  sortOrder: SortOrder;
  filters: Filters;
}

// Project colors
export const PROJECT_COLORS = [
  '#6366f1', // indigo
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#f43f5e', // rose
  '#f97316', // orange
  '#eab308', // yellow
  '#22c55e', // green
  '#14b8a6', // teal
  '#06b6d4', // cyan
  '#3b82f6', // blue
];

// Default values
export const DEFAULT_VIEW_STATE: ViewState = {
  sortBy: 'default',
  sortOrder: 'asc',
  filters: {},
};
