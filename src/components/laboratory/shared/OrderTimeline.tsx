import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';
import { SampleStatus } from '../../../types/laboratory';

interface OrderTimelineProps {
  status: SampleStatus;
  rejectionReason?: string;
  isAmended?: boolean;
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({
  status,
  rejectionReason,
  isAmended
}) => {
  const steps = [
    { key: 'ordered', label: 'Ordered' },
    { key: 'sample_collected', label: 'Collected' },
    { key: 'in_lab', label: 'In Lab' },
    { key: 'verified', label: 'Verified' },
    { key: 'ready', label: 'Ready' }
  ];

  const getStepIndex = (st: SampleStatus): number => {
    switch (st) {
      case 'ordered':
        return 0;
      case 'sample_collected':
        return 1;
      case 'sample_received':
      case 'in_testing':
      case 'results_entered':
        return 2;
      case 'verified':
        return 3;
      case 'released':
      case 'amended':
        return 4;
      case 'sample_rejected':
        return 1;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(status);
  const isRejected = status === 'sample_rejected';

  return (
    <div className="w-full py-2">
      {isRejected ? (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 text-rose-800 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          <span>Specimen rejected during intake: {rejectionReason || 'Sample Recollection Required'}.</span>
        </div>
      ) : (
        <div className="flex items-center justify-between relative">
          {/* Background Track Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0" />

          {/* Active Progress Fill */}
          <div
            className="absolute top-1/2 left-0 h-1 bg-teal-500 -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div key={step.key} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                    isCompleted
                      ? 'bg-teal-600 text-white border-2 border-teal-600'
                      : isCurrent
                      ? 'bg-white text-teal-700 border-2 border-teal-600 ring-4 ring-teal-100'
                      : 'bg-white text-slate-400 border-2 border-slate-300'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : isCurrent ? (
                    <Clock className="w-3.5 h-3.5 stroke-[2.5] animate-pulse" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>

                <span
                  className={`mt-1.5 text-[10px] sm:text-xs font-bold whitespace-nowrap ${
                    isCompleted
                      ? 'text-teal-800'
                      : isCurrent
                      ? 'text-teal-700 font-extrabold'
                      : 'text-slate-400'
                  }`}
                >
                  {step.label}
                  {step.key === 'ready' && isAmended && ' (Amended)'}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
