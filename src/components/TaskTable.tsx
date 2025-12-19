'use client';

import { Task } from '@/types';
import { TaskRow } from './TaskRow';
import { Plus } from 'lucide-react';
import { useState } from 'react';

interface TaskTableProps {
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onDuplicateTask: (id: string) => void;
  onAddTask: (title: string) => void;
  onAddAttachment: (taskId: string, name: string, url: string) => void;
  onRemoveAttachment: (taskId: string, attachmentId: string) => void;
}

export function TaskTable({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onDuplicateTask,
  onAddTask,
  onAddAttachment,
  onRemoveAttachment,
}: TaskTableProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle.trim());
      setNewTaskTitle('');
    }
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-bg-secondary">
      {/* Header */}
      <div className="flex items-center border-b border-border bg-bg-tertiary/50 text-xs font-medium text-text-secondary uppercase tracking-wider">
        <div className="flex-1 min-w-[200px] px-2 py-2">Title</div>
        <div className="w-[130px] px-2 py-2">Status</div>
        <div className="w-[100px] px-2 py-2">Priority</div>
        <div className="w-[120px] px-2 py-2">Owner</div>
        <div className="w-[100px] px-2 py-2">Opened</div>
        <div className="w-[110px] px-2 py-2">Due</div>
        <div className="w-[80px] px-2 py-2">Links</div>
        <div className="w-[60px]"></div>
      </div>

      {/* Rows */}
      {tasks.map(task => (
        <TaskRow
          key={task.id}
          task={task}
          onUpdate={onUpdateTask}
          onDelete={onDeleteTask}
          onDuplicate={onDuplicateTask}
          onAddAttachment={onAddAttachment}
          onRemoveAttachment={onRemoveAttachment}
        />
      ))}

      {/* Add Task Row */}
      <div className="flex items-center border-t border-border">
        <div className="flex-1 flex items-center gap-2 px-2 py-1">
          <Plus size={14} className="text-text-secondary" />
          <input
            type="text"
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddTask()}
            placeholder="Add a task..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none"
          />
        </div>
        {newTaskTitle.trim() && (
          <button
            onClick={handleAddTask}
            className="mr-2 px-3 py-1 text-xs bg-accent text-white rounded hover:bg-accent-muted"
          >
            Add
          </button>
        )}
      </div>

      {/* Empty State */}
      {tasks.length === 0 && (
        <div className="px-4 py-6 text-center text-text-secondary text-sm">
          No tasks yet. Add one above.
        </div>
      )}
    </div>
  );
}
