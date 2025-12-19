'use client';

import { useState, useEffect } from 'react';
import { Task, Tag, ColumnId, TAG_COLORS } from '@/types';
import { generateId, cn } from '@/lib/utils';
import { X, Plus } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  task?: Task | null;
  defaultColumnId?: ColumnId;
}

export function TaskModal({ isOpen, onClose, onSave, task, defaultColumnId = 'todo' }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<Tag[]>([]);
  const [dueDate, setDueDate] = useState('');
  const [columnId, setColumnId] = useState<ColumnId>(defaultColumnId);
  const [newTagName, setNewTagName] = useState('');
  const [selectedColor, setSelectedColor] = useState<string>(TAG_COLORS[0].color);
  const [showTagInput, setShowTagInput] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setTags(task.tags);
      setDueDate(task.dueDate || '');
      setColumnId(task.columnId);
    } else {
      setTitle('');
      setDescription('');
      setTags([]);
      setDueDate('');
      setColumnId(defaultColumnId);
    }
    setNewTagName('');
    setShowTagInput(false);
  }, [task, defaultColumnId, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      description: description.trim() || undefined,
      tags,
      dueDate: dueDate || undefined,
      columnId,
    });
    onClose();
  };

  const addTag = () => {
    if (!newTagName.trim()) return;
    const newTag: Tag = {
      id: generateId(),
      name: newTagName.trim(),
      color: selectedColor,
    };
    setTags(prev => [...prev, newTag]);
    setNewTagName('');
    setShowTagInput(false);
  };

  const removeTag = (id: string) => {
    setTags(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-bg-secondary border border-border rounded-lg w-full max-w-md p-5 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-text-primary">
            {task ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-text-secondary hover:text-text-primary rounded"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Task title"
              className="w-full bg-bg-primary border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-1">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add a description..."
              rows={3}
              className="w-full bg-bg-primary border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-1">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-full bg-bg-primary border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-1">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map(tag => (
                <span
                  key={tag.id}
                  className="flex items-center gap-1 text-xs px-2 py-1 rounded font-medium"
                  style={{ backgroundColor: tag.color + '20', color: tag.color }}
                >
                  {tag.name}
                  <button
                    type="button"
                    onClick={() => removeTag(tag.id)}
                    className="hover:opacity-70"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>

            {showTagInput ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newTagName}
                  onChange={e => setNewTagName(e.target.value)}
                  placeholder="Tag name"
                  className="flex-1 bg-bg-primary border border-border rounded px-2 py-1 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <div className="flex gap-1">
                  {TAG_COLORS.map(tc => (
                    <button
                      key={tc.color}
                      type="button"
                      onClick={() => setSelectedColor(tc.color)}
                      className={cn(
                        'w-5 h-5 rounded-full border-2',
                        selectedColor === tc.color ? 'border-text-primary' : 'border-transparent'
                      )}
                      style={{ backgroundColor: tc.color }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addTag}
                  className="text-xs text-accent hover:text-accent-muted"
                >
                  Add
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowTagInput(true)}
                className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary"
              >
                <Plus size={14} /> Add tag
              </button>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-4 py-2 text-sm bg-accent text-white rounded-lg hover:bg-accent-muted disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {task ? 'Save' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
