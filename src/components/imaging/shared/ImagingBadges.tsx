import React from 'react';
import { ImagingModality } from '../../../types/imaging';
import { 
  Scan, 
  Layers, 
  Radio, 
  Waves, 
  Sparkles, 
  Zap, 
  Activity, 
  Crosshair,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react';

export const ModalityIcon: React.FC<{ modality: ImagingModality; className?: string }> = ({ modality, className = 'w-4 h-4' }) => {
  switch (modality) {
    case 'X-ray / Radiography':
      return <Scan className={className} />;
    case 'CT Scan':
      return <Layers className={className} />;
    case 'MRI':
      return <Radio className={className} />;
    case 'Ultrasound':
      return <Waves className={className} />;
    case 'Mammography':
      return <Sparkles className={className} />;
    case 'Nuclear Medicine':
      return <Zap className={className} />;
    case 'DEXA Scan':
      return <Activity className={className} />;
    case 'Interventional Radiology':
      return <Crosshair className={className} />;
    default:
      return <Scan className={className} />;
  }
};

export const ModalityBadge: React.FC<{ modality: ImagingModality; size?: 'sm' | 'md' }> = ({ modality, size = 'sm' }) => {
  const colorMap: Record<ImagingModality, { bg: string; text: string; border: string }> = {
    'X-ray / Radiography': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    'CT Scan': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
    'MRI': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    'Ultrasound': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    'Mammography': { bg: 'bg-pink-50', text: 'text-pink-700', border: 'border-pink-200' },
    'Nuclear Medicine': { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300' },
    'DEXA Scan': { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
    'Interventional Radiology': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' }
  };

  const style = colorMap[modality] || { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${style.bg} ${style.text} ${style.border} ${
      size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
    }`}>
      <ModalityIcon modality={modality} className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      <span>{modality}</span>
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: 'Routine' | 'Urgent' | 'STAT' }> = ({ priority }) => {
  if (priority === 'STAT') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300 animate-pulse">
        <AlertTriangle className="w-3 h-3 text-rose-600" />
        <span>STAT (Emergency)</span>
      </span>
    );
  }
  if (priority === 'Urgent') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
        <Clock className="w-3 h-3 text-amber-600" />
        <span>Urgent</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
      <span>Routine</span>
    </span>
  );
};

export const ImagingStatusBadge: React.FC<{ status: string }> = ({ status }) => {
  switch (status) {
    case 'scheduled':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200">
          <Clock className="w-3 h-3" />
          <span>Scheduled</span>
        </span>
      );
    case 'checked_in':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-300">
          <CheckCircle2 className="w-3 h-3 text-blue-600" />
          <span>Checked In</span>
        </span>
      );
    case 'in_progress':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-300 animate-pulse">
          <Activity className="w-3 h-3 text-purple-600" />
          <span>In Progress</span>
        </span>
      );
    case 'report_pending':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-300">
          <Clock className="w-3 h-3 text-amber-600" />
          <span>Report Pending</span>
        </span>
      );
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>Completed</span>
        </span>
      );
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
          <XCircle className="w-3 h-3 text-slate-400" />
          <span>Cancelled</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
          <HelpCircle className="w-3 h-3" />
          <span>{status}</span>
        </span>
      );
  }
};
