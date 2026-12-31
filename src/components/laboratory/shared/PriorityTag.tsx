import React from 'react';
import { Flame, AlertCircle, Clock } from 'lucide-react';
import { LabPriority } from '../../../types/laboratory';

interface PriorityTagProps {
  priority: LabPriority;
  size?: 'sm' | 'md';
}

export const PriorityTag: React.FC<PriorityTagProps> = ({ priority, size = 'md' }) => {
  const isSm = size === 'sm';

  if (priority === 'STAT') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-md font-extrabold uppercase tracking-wider bg-rose-600 text-white shadow-sm ring-2 ring-rose-400/50 animate-pulse ${
          isSm ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
        }`}
        title="Immediate Emergency Priority (STAT)"
      >
        <Flame className={isSm ? 'w-3 h-3 fill-white' : 'w-3.5 h-3.5 fill-white'} />
        <span>STAT</span>
      </span>
    );
  }

  if (priority === 'Urgent') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-md font-bold uppercase tracking-wider bg-amber-50 text-amber-900 border border-amber-300 ${
          isSm ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <AlertCircle className={isSm ? 'w-3 h-3 text-amber-700' : 'w-3.5 h-3.5 text-amber-700'} />
        <span>Urgent</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-medium uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 ${
        isSm ? 'px-2 py-0.5 text-[10px]' : 'px-2 py-1 text-xs'
      }`}
    >
      <Clock className={isSm ? 'w-3 h-3 text-slate-500' : 'w-3.5 h-3.5 text-slate-500'} />
      <span>Routine</span>
    </span>
  );
};
