'use client';

import { Project, Workstream, Task } from '@/types';
import { WorkstreamSection } from './WorkstreamSection';
import { ChevronRight, ChevronDown, Plus, MoreHorizontal, Trash2, Edit2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface ProjectSectionProps {
  project: Project;
  workstreams: Workstream[];
  tasks: Task[];
  onToggleExpand: () => void;
  onUpdateProject: (updates: Partial<Project>) => void;
  onDeleteProject: () => void;
  onAddWorkstream: (name: string) => void;
  onToggleWorkstreamExpand: (workstreamId: string) => void;
  onUpdateWorkstream: (id: string, updates: Partial<Workstream>) => void;
  onDeleteWorkstream: (id: string) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onDuplicateTask: (id: string) => void;
  onAddTask: (workstreamId: string, title: string) => void;
  onAddAttachment: (taskId: string, name: string, url: string) => void;
  onRemoveAttachment: (taskId: string, attachmentId: string) => void;
}

export function ProjectSection({
  project,
  workstreams,
  tasks,
  onToggleExpand,
  onUpdateProject,
  onDeleteProject,
  onAddWorkstream,
  onToggleWorkstreamExpand,
  onUpdateWorkstream,
  onDeleteWorkstream,
  onUpdateTask,
  onDeleteTask,
  onDuplicateTask,
  onAddTask,
  onAddAttachment,
  onRemoveAttachment,
}: ProjectSectionProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(project.name);
  const [isAddingWorkstream, setIsAddingWorkstream] = useState(false);
  const [newWorkstreamName, setNewWorkstreamName] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const workstreamInputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    if (isAddingWorkstream && workstreamInputRef.current) {
      workstreamInputRef.current.focus();
    }
  }, [isAddingWorkstream]);

  const handleSaveName = () => {
    if (editName.trim() && editName !== project.name) {
      onUpdateProject({ name: editName.trim() });
    }
    setIsEditing(false);
  };

  const handleAddWorkstream = () => {
    if (newWorkstreamName.trim()) {
      onAddWorkstream(newWorkstreamName.trim());
      setNewWorkstreamName('');
      setIsAddingWorkstream(false);
    }
  };

  const totalTasks = tasks.length;

  return (
    <div className="mb-4 bg-bg-secondary border border-border rounded-lg overflow-hidden">
      {/* Project Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border group">
        <button
          onClick={onToggleExpand}
          className="p-0.5 text-text-secondary hover:text-text-primary rounded"
        >
          {project.isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </button>

        <div
          className="w-3 h-3 rounded-full flex-shrink-0"
          style={{ backgroundColor: project.color }}
        />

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
                setEditName(project.name);
                setIsEditing(false);
              }
            }}
            className="flex-1 bg-bg-primary border border-accent rounded px-2 py-1 text-base font-semibold text-text-primary focus:outline-none"
          />
        ) : (
          <button
            onClick={onToggleExpand}
            className="flex-1 text-left text-base font-semibold text-text-primary hover:text-accent"
          >
            {project.name}
          </button>
        )}

        <span className="text-sm text-text-secondary">
          {workstreams.length} {workstreams.length === 1 ? 'workstream' : 'workstreams'} · {totalTasks} {totalTasks === 1 ? 'task' : 'tasks'}
        </span>

        <button
          onClick={() => setIsAddingWorkstream(true)}
          className="flex items-center gap-1 px-2 py-1 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Plus size={14} />
          Workstream
        </button>

        <div ref={menuRef} className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-text-secondary hover:text-text-primary rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreHorizontal size={18} />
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
                  onDeleteProject();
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

      {/* Expanded Content */}
      {project.isExpanded && (
        <div className="p-4">
          {/* Workstreams */}
          {workstreams.map(workstream => (
            <WorkstreamSection
              key={workstream.id}
              workstream={workstream}
              tasks={tasks.filter(t => t.workstreamId === workstream.id)}
              onToggleExpand={() => onToggleWorkstreamExpand(workstream.id)}
              onUpdateWorkstream={(updates) => onUpdateWorkstream(workstream.id, updates)}
              onDeleteWorkstream={() => onDeleteWorkstream(workstream.id)}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
              onDuplicateTask={onDuplicateTask}
              onAddTask={(title) => onAddTask(workstream.id, title)}
              onAddAttachment={onAddAttachment}
              onRemoveAttachment={onRemoveAttachment}
            />
          ))}

          {/* Add Workstream */}
          {isAddingWorkstream ? (
            <div className="flex items-center gap-2 py-2 px-1 ml-6">
              <input
                ref={workstreamInputRef}
                type="text"
                value={newWorkstreamName}
                onChange={e => setNewWorkstreamName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAddWorkstream();
                  if (e.key === 'Escape') {
                    setNewWorkstreamName('');
                    setIsAddingWorkstream(false);
                  }
                }}
                onBlur={() => {
                  if (!newWorkstreamName.trim()) {
                    setIsAddingWorkstream(false);
                  }
                }}
                placeholder="Workstream name"
                className="flex-1 bg-bg-primary border border-accent rounded px-2 py-1 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none"
              />
              <button
                onClick={handleAddWorkstream}
                disabled={!newWorkstreamName.trim()}
                className="px-3 py-1 text-sm bg-accent text-white rounded hover:bg-accent-muted disabled:opacity-50"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setNewWorkstreamName('');
                  setIsAddingWorkstream(false);
                }}
                className="px-2 py-1 text-sm text-text-secondary hover:text-text-primary"
              >
                Cancel
              </button>
            </div>
          ) : workstreams.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-secondary text-sm mb-2">No workstreams yet</p>
              <button
                onClick={() => setIsAddingWorkstream(true)}
                className="text-sm text-accent hover:text-accent-muted"
              >
                Create your first workstream
              </button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
