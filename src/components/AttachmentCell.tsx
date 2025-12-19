'use client';

import { useState, useRef, useEffect } from 'react';
import { Attachment } from '@/types';
import { cn } from '@/lib/utils';
import { Link2, Plus, X, ExternalLink } from 'lucide-react';

interface AttachmentCellProps {
  attachments: Attachment[];
  onAdd: (name: string, url: string) => void;
  onRemove: (id: string) => void;
  className?: string;
}

export function AttachmentCell({ attachments, onAdd, onRemove, className }: AttachmentCellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setIsAdding(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleAdd = () => {
    if (newName.trim() && newUrl.trim()) {
      onAdd(newName.trim(), newUrl.trim());
      setNewName('');
      setNewUrl('');
      setIsAdding(false);
    }
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-1 px-2 py-1 text-sm rounded hover:bg-bg-tertiary transition-colors',
          attachments.length > 0 ? 'text-accent' : 'text-text-secondary'
        )}
      >
        <Link2 size={14} />
        <span>{attachments.length > 0 ? attachments.length : '—'}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-1 w-64 bg-bg-secondary border border-border rounded-lg shadow-lg z-50 p-2">
          {attachments.length > 0 ? (
            <div className="space-y-1 mb-2">
              {attachments.map(attachment => (
                <div
                  key={attachment.id}
                  className="flex items-center gap-2 p-1.5 rounded hover:bg-bg-tertiary group"
                >
                  <a
                    href={attachment.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center gap-1 text-sm text-accent hover:underline truncate"
                  >
                    <ExternalLink size={12} />
                    {attachment.name}
                  </a>
                  <button
                    onClick={() => onRemove(attachment.id)}
                    className="opacity-0 group-hover:opacity-100 p-0.5 text-text-secondary hover:text-tag-red"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-text-secondary mb-2 px-1">No links attached</p>
          )}

          {isAdding ? (
            <div className="space-y-2 pt-2 border-t border-border">
              <input
                type="text"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                placeholder="Link name"
                className="w-full bg-bg-primary border border-border rounded px-2 py-1 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
                autoFocus
              />
              <input
                type="url"
                value={newUrl}
                onChange={e => setNewUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-bg-primary border border-border rounded px-2 py-1 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
                onKeyDown={e => e.key === 'Enter' && handleAdd()}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setIsAdding(false)}
                  className="flex-1 px-2 py-1 text-xs text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAdd}
                  disabled={!newName.trim() || !newUrl.trim()}
                  className="flex-1 px-2 py-1 text-xs bg-accent text-white rounded hover:bg-accent-muted disabled:opacity-50"
                >
                  Add
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-1 w-full px-2 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded transition-colors"
            >
              <Plus size={14} />
              Add link
            </button>
          )}
        </div>
      )}
    </div>
  );
}
