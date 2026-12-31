import React from 'react';
import { 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  FlaskConical, 
  FileCheck, 
  FileText, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { SampleStatus } from '../../../types/laboratory';

interface StatusBadgeProps {
  status: SampleStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const config = {
    ordered: {
      label: 'Order Placed',
      icon: Clock,
      style: 'bg-slate-100 text-slate-700 border-slate-300'
    },
    sample_collected: {
      label: 'Sample Collected',
      icon: FlaskConical,
      style: 'bg-sky-50 text-sky-700 border-sky-300'
    },
    sample_received: {
      label: 'Sample Received',
      icon: CheckCircle2,
      style: 'bg-indigo-50 text-indigo-700 border-indigo-300'
    },
    sample_rejected: {
      label: 'Sample Rejected',
      icon: XCircle,
      style: 'bg-rose-50 text-rose-700 border-rose-300'
    },
    in_testing: {
      label: 'In Testing',
      icon: FlaskConical,
      style: 'bg-amber-50 text-amber-800 border-amber-300'
    },
    results_entered: {
      label: 'Awaiting Verification',
      icon: FileText,
      style: 'bg-sky-50 text-sky-700 border-sky-300'
    },
    verified: {
      label: 'Pathologist Verified',
      icon: FileCheck,
      style: 'bg-teal-50 text-teal-800 border-teal-300'
    },
    released: {
      label: 'Report Released',
      icon: CheckCircle2,
      style: 'bg-emerald-50 text-emerald-800 border-emerald-300'
    },
    amended: {
      label: 'Report Amended',
      icon: RotateCcw,
      style: 'bg-amber-100 text-amber-900 border-amber-400'
    }
  }[status] || {
    label: status,
    icon: Sparkles,
    style: 'bg-slate-100 text-slate-700 border-slate-300'
  };

  const Icon = config.icon;
  const isSm = size === 'sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider rounded-md border ${config.style} ${
        isSm ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <Icon className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{config.label}</span>
    </span>
  );
};
