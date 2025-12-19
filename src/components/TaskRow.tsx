'use client';

import { Task } from '@/types';
import { InlineEdit } from './InlineEdit';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { InlineDate } from './InlineDate';
import { AttachmentCell } from './AttachmentCell';
import { formatDateShort } from '@/lib/utils';
import { Trash2, Copy } from 'lucide-react';

interface TaskRowProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onAddAttachment: (taskId: string, name: string, url: string) => void;
  onRemoveAttachment: (taskId: string, attachmentId: string) => void;
}

export function TaskRow({
  task,
  onUpdate,
  onDelete,
  onDuplicate,
  onAddAttachment,
  onRemoveAttachment,
}: TaskRowProps) {
  return (
    <div className="group flex items-center border-b border-border hover:bg-bg-tertiary/30 transition-colors">
      {/* Title */}
      <div className="flex-1 min-w-[200px]">
        <InlineEdit
          value={task.title}
          onChange={(title) => onUpdate(task.id, { title })}
          placeholder="Task title"
        />
      </div>

      {/* Status */}
      <div className="w-[130px]">
        <StatusBadge
          status={task.status}
          onChange={(status) => onUpdate(task.id, { status })}
        />
      </div>

      {/* Priority */}
      <div className="w-[100px]">
        <PriorityBadge
          priority={task.priority}
          onChange={(priority) => onUpdate(task.id, { priority })}
        />
      </div>

      {/* Owner */}
      <div className="w-[120px]">
        <InlineEdit
          value={task.owner || ''}
          onChange={(owner) => onUpdate(task.id, { owner: owner || undefined })}
          placeholder="—"
        />
      </div>

      {/* Opened Date */}
      <div className="w-[100px] px-2 py-1 text-sm text-text-secondary">
        {formatDateShort(task.openedDate)}
      </div>

      {/* Due Date */}
      <div className="w-[110px]">
        <InlineDate
          value={task.dueDate}
          onChange={(dueDate) => onUpdate(task.id, { dueDate })}
        />
      </div>

      {/* Attachments */}
      <div className="w-[80px]">
        <AttachmentCell
          attachments={task.attachments}
          onAdd={(name, url) => onAddAttachment(task.id, name, url)}
          onRemove={(attachmentId) => onRemoveAttachment(task.id, attachmentId)}
        />
      </div>

      {/* Actions */}
      <div className="w-[60px] flex items-center justify-end gap-1 pr-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onDuplicate(task.id)}
          className="p-1 text-text-secondary hover:text-text-primary rounded"
          title="Duplicate"
        >
          <Copy size={14} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1 text-text-secondary hover:text-tag-red rounded"
          title="Delete"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
