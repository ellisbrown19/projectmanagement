'use client';

import { Workstream, Task } from '@/types';
import { TaskTable } from './TaskTable';
import { ChevronRight, ChevronDown, MoreHorizontal, Trash2, Edit2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface WorkstreamSectionProps {
  workstream: Workstream;
  tasks: Task[];
  onToggleExpand: () => void;
  onUpdateWorkstream: (updates: Partial<Workstream>) => void;
  onDeleteWorkstream: () => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onDuplicateTask: (id: string) => void;
  onAddTask: (title: string) => void;
  onAddAttachment: (taskId: string, name: string, url: string) => void;
  onRemoveAttachment: (taskId: string, attachmentId: string) => void;
}

export function WorkstreamSection({
  workstream,
  tasks,
  onToggleExpand,
  onUpdateWorkstream,
  onDeleteWorkstream,
  onUpdateTask,
  onDeleteTask,
  onDuplicateTask,
  onAddTask,
  onAddAttachment,
  onRemoveAttachment,
}: WorkstreamSectionProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(workstream.name);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSaveName = () => {
    if (editName.trim() && editName !== workstream.name) {
      onUpdateWorkstream({ name: editName.trim() });
    }
    setIsEditing(false);
  };

  return (
    <div className="mb-3">
      {/* Header */}
      <div className="flex items-center gap-2 py-2 px-1 group">
        <button
          onClick={onToggleExpand}
          className="p-0.5 text-text-secondary hover:text-text-primary rounded"
        >
          {workstream.isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editName}
            onChange={e => setEditName(e.target.value)}
            onBlur={handleSaveName}
            onKeyDown={e => {
              if (e.key === 'Enter') handleSaveName();
              if (e.key === 'Escape') {
                setEditName(workstream.name);
                setIsEditing(false);
              }
            }}
            className="flex-1 bg-bg-primary border border-accent rounded px-2 py-0.5 text-sm font-medium text-text-primary focus:outline-none"
          />
        ) : (
          <button
            onClick={onToggleExpand}
            className="flex-1 text-left text-sm font-medium text-text-primary hover:text-accent"
          >
            {workstream.name}
          </button>
        )}

        <span className="text-xs text-text-secondary">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>

        <div ref={menuRef} className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-text-secondary hover:text-text-primary rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreHorizontal size={16} />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-36 bg-bg-secondary border border-border rounded-lg shadow-lg z-50 py-1">
              <button
                onClick={() => {
                  setIsEditing(true);
                  setShowMenu(false);
                }}
                className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-text-primary hover:bg-bg-tertiary"
              >
                <Edit2 size={14} />
                Rename
              </button>
              <button
                onClick={() => {
                  onDeleteWorkstream();
                  setShowMenu(false);
                }}
                className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-tag-red hover:bg-bg-tertiary"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Task Table */}
      {workstream.isExpanded && (
        <div className="ml-6">
          <TaskTable
            tasks={tasks}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onDuplicateTask={onDuplicateTask}
            onAddTask={onAddTask}
            onAddAttachment={onAddAttachment}
            onRemoveAttachment={onRemoveAttachment}
          />
        </div>
      )}
    </div>
  );
}
