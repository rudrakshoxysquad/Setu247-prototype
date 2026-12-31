import React from 'react';
import { Check, ArrowDown, ArrowUp, AlertTriangle } from 'lucide-react';
import { TestFlag } from '../../../types/laboratory';

interface FlagChipProps {
  flag: TestFlag;
  size?: 'sm' | 'md';
}

export const FlagChip: React.FC<FlagChipProps> = ({ flag, size = 'md' }) => {
  const config = {
    NORMAL: {
      label: 'Normal',
      icon: Check,
      className: 'bg-emerald-50 text-emerald-800 border-emerald-300'
    },
    LOW: {
      label: 'Low',
      icon: ArrowDown,
      className: 'bg-sky-50 text-sky-800 border-sky-300'
    },
    HIGH: {
      label: 'High',
      icon: ArrowUp,
      className: 'bg-amber-50 text-amber-900 border-amber-300 font-bold'
    },
    CRITICAL: {
      label: 'Critical',
      icon: AlertTriangle,
      className: 'bg-rose-100 text-rose-900 border-rose-400 font-extrabold animate-pulse'
    }
  }[flag];

  const Icon = config.icon;
  const isSm = size === 'sm';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border font-bold uppercase tracking-wider ${config.className} ${
        isSm ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs'
      }`}
    >
      <Icon className={isSm ? 'w-3 h-3 stroke-[2.5]' : 'w-3.5 h-3.5 stroke-[2.5]'} />
      <span>{config.label}</span>
    </span>
  );
};
