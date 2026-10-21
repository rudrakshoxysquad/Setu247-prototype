import React from 'react';
import {
  EquipmentCategory,
  EquipmentCondition,
  EquipmentAvailabilityStatus,
  EquipmentType,
  DonationStatus,
  RequestStatus,
  HandoverStatus
} from '../../../types/equipment';
import {
  Accessibility,
  Activity,
  Wind,
  Building2,
  Dumbbell,
  Package,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Truck,
  HeartHandshake,
  HelpCircle,
  XCircle,
  RefreshCw,
  Gift,
  ArrowRightLeft
} from 'lucide-react';

export const CategoryIcon: React.FC<{ category: EquipmentCategory; className?: string }> = ({
  category,
  className = 'w-4 h-4'
}) => {
  switch (category) {
    case 'Mobility and Daily Living':
      return <Accessibility className={className} />;
    case 'Monitoring and Diagnostics':
      return <Activity className={className} />;
    case 'Respiratory Care':
      return <Wind className={className} />;
    case 'Hospital and Clinical Equipment':
      return <Building2 className={className} />;
    case 'Rehabilitation':
      return <Dumbbell className={className} />;
    case 'Other Equipment':
      return <Package className={className} />;
    default:
      return <Package className={className} />;
  }
};

export const CategoryBadge: React.FC<{ category: EquipmentCategory; size?: 'sm' | 'md' }> = ({
  category,
  size = 'sm'
}) => {
  const colorMap: Record<EquipmentCategory, { bg: string; text: string; border: string }> = {
    'Mobility and Daily Living': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    'Monitoring and Diagnostics': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    'Respiratory Care': { bg: 'bg-cyan-50', text: 'text-cyan-800', border: 'border-cyan-200' },
    'Hospital and Clinical Equipment': { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
    'Rehabilitation': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    'Other Equipment': { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' }
  };

  const style = colorMap[category] || { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${style.bg} ${style.text} ${style.border} ${
      size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
    }`}>
      <CategoryIcon category={category} className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{category}</span>
    </span>
  );
};

export const ConditionBadge: React.FC<{ condition: EquipmentCondition }> = ({ condition }) => {
  switch (condition) {
    case 'New':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
          <span>New (Unused)</span>
        </span>
      );
    case 'Excellent':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-300">
          <CheckCircle2 className="w-3 h-3 text-blue-600" />
          <span>Condition: Excellent</span>
        </span>
      );
    case 'Good':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200">
          <CheckCircle2 className="w-3 h-3 text-teal-600" />
          <span>Condition: Good</span>
        </span>
      );
    case 'Fair':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-300">
          <Clock className="w-3 h-3 text-amber-600" />
          <span>Condition: Fair</span>
        </span>
      );
    case 'Requires Inspection':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-800 border border-rose-300 animate-pulse">
          <AlertTriangle className="w-3 h-3 text-rose-600" />
          <span>Requires Inspection</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
          {condition}
        </span>
      );
  }
};

export const AvailabilityBadge: React.FC<{ status: EquipmentAvailabilityStatus; quantity?: number }> = ({
  status,
  quantity
}) => {
  switch (status) {
    case 'Available Now':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Available Now {quantity !== undefined ? `(${quantity})` : ''}</span>
        </span>
      );
    case 'Limited Stock':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
          <AlertTriangle className="w-3 h-3 text-amber-600" />
          <span>Limited Stock {quantity !== undefined ? `(${quantity})` : ''}</span>
        </span>
      );
    case 'Temporarily Reserved':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
          <Clock className="w-3 h-3 text-purple-600" />
          <span>Temporarily Reserved</span>
        </span>
      );
    case 'Pending Inspection':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
          <RefreshCw className="w-3 h-3 text-indigo-600 animate-spin" />
          <span>Pending Inspection</span>
        </span>
      );
    case 'Available Soon':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200">
          <Clock className="w-3 h-3 text-sky-600" />
          <span>Available Soon</span>
        </span>
      );
    case 'Unavailable':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
          <XCircle className="w-3 h-3 text-slate-400" />
          <span>Unavailable</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
          {status}
        </span>
      );
  }
};

export const EquipmentTypeBadge: React.FC<{ type: EquipmentType }> = ({ type }) => {
  switch (type) {
    case 'Donation':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <Gift className="w-3 h-3 text-emerald-600" />
          <span>Donation (Free Gift)</span>
        </span>
      );
    case 'Transfer':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
          <ArrowRightLeft className="w-3 h-3 text-indigo-600" />
          <span>Facility Transfer</span>
        </span>
      );
    case 'Loan':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-300">
          <Clock className="w-3 h-3 text-amber-600" />
          <span>Temporary Loan</span>
        </span>
      );
  }
};

export const DonationStatusBadge: React.FC<{ status: DonationStatus }> = ({ status }) => {
  const map: Record<DonationStatus, { bg: string; text: string; border: string }> = {
    'Draft': { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200' },
    'Submitted': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
    'Pending Review': { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300' },
    'Inspection Required': { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-300' },
    'Approved': { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-300' },
    'Available': { bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-400' },
    'Reserved': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    'Collected': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    'Distributed': { bg: 'bg-teal-50', text: 'text-teal-800', border: 'border-teal-300' },
    'Rejected': { bg: 'bg-rose-100', text: 'text-rose-900', border: 'border-rose-300' },
    'Cancelled': { bg: 'bg-slate-100', text: 'text-slate-500', border: 'border-slate-200' }
  };
  const s = map[status] || { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.bg} ${s.text} ${s.border}`}>
      <span>{status}</span>
    </span>
  );
};

export const RequestStatusBadge: React.FC<{ status: RequestStatus }> = ({ status }) => {
  const map: Record<RequestStatus, { bg: string; text: string; border: string }> = {
    'Draft': { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200' },
    'Submitted': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
    'Under Review': { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300' },
    'More Information Required': { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-300' },
    'Matching Equipment': { bg: 'bg-indigo-50', text: 'text-indigo-800', border: 'border-indigo-300' },
    'Approved': { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-300' },
    'Ready for Collection': { bg: 'bg-blue-100', text: 'text-blue-900', border: 'border-blue-300' },
    'Out for Delivery': { bg: 'bg-purple-50', text: 'text-purple-800', border: 'border-purple-300' },
    'Fulfilled': { bg: 'bg-teal-50', text: 'text-teal-800', border: 'border-teal-300' },
    'Unavailable': { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-300' },
    'Cancelled': { bg: 'bg-slate-100', text: 'text-slate-500', border: 'border-slate-200' }
  };
  const s = map[status] || { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.bg} ${s.text} ${s.border}`}>
      <span>{status}</span>
    </span>
  );
};

export const HandoverStatusBadge: React.FC<{ status: HandoverStatus }> = ({ status }) => {
  const map: Record<HandoverStatus, { bg: string; text: string; border: string }> = {
    'Awaiting Scheduling': { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
    'Scheduled': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    'Ready for Collection': { bg: 'bg-indigo-50', text: 'text-indigo-800', border: 'border-indigo-300' },
    'In Transit': { bg: 'bg-purple-50', text: 'text-purple-800', border: 'border-purple-300' },
    'Delivered': { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-300' },
    'Collected': { bg: 'bg-teal-50', text: 'text-teal-800', border: 'border-teal-300' },
    'Handover Confirmed': { bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-400' },
    'Rescheduled': { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300' },
    'Cancelled': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' }
  };
  const s = map[status] || { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.bg} ${s.text} ${s.border}`}>
      <Truck className="w-3 h-3" />
      <span>{status}</span>
    </span>
  );
};

export const EquipmentCategoryBadge = CategoryBadge;
export const EquipmentConditionBadge = ConditionBadge;
export const EquipmentAvailabilityBadge = AvailabilityBadge;
export const EquipmentStatusBadge: React.FC<{ status: any }> = ({ status }) => {
  return <DonationStatusBadge status={status as DonationStatus} />;
};
