'use client';

import { TaskStatus, TASK_STATUSES } from '@/types';
import { InlineSelect } from './InlineSelect';

interface StatusBadgeProps {
  status: TaskStatus;
  onChange: (status: TaskStatus) => void;
  className?: string;
}

export function StatusBadge({ status, onChange, className }: StatusBadgeProps) {
  return (
    <InlineSelect
      value={status}
      options={TASK_STATUSES}
      onChange={(value) => onChange(value as TaskStatus)}
      className={className}
    />
  );
}
