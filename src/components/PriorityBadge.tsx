'use client';

import { TaskPriority, TASK_PRIORITIES } from '@/types';
import { InlineSelect } from './InlineSelect';

interface PriorityBadgeProps {
  priority: TaskPriority;
  onChange: (priority: TaskPriority) => void;
  className?: string;
}

export function PriorityBadge({ priority, onChange, className }: PriorityBadgeProps) {
  return (
    <InlineSelect
      value={priority}
      options={TASK_PRIORITIES}
      onChange={(value) => onChange(value as TaskPriority)}
      className={className}
    />
  );
}
