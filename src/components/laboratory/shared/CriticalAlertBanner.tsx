import React from 'react';
import { AlertTriangle, PhoneCall, X } from 'lucide-react';

interface CriticalAlertBannerProps {
  title?: string;
  message: string;
  doctorName?: string;
  doctorPhone?: string;
  onCallDoctor?: () => void;
  onDismiss?: () => void;
}

export const CriticalAlertBanner: React.FC<CriticalAlertBannerProps> = ({
  title = 'CRITICAL VALUE ALERT - IMMEDIATE CLINICAL ACTION REQUIRED',
  message,
  doctorName,
  doctorPhone = '+91 98000 12345',
  onCallDoctor,
  onDismiss
}) => {
  return (
    <div
      role="alert"
      className="bg-gradient-to-r from-rose-600 via-rose-700 to-red-800 text-white p-4 rounded-2xl shadow-lg border-2 border-rose-300/40 relative animate-fadeIn"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-white/20 rounded-xl backdrop-blur-xs flex-shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5 text-white animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black tracking-wider uppercase bg-white text-rose-800 px-2 py-0.5 rounded-full">
                STAT Panic Alert
              </span>
              <h4 className="text-sm font-bold text-white tracking-tight">{title}</h4>
            </div>
            <p className="text-xs text-rose-100 mt-1 font-medium">{message}</p>
            {doctorName && (
              <p className="text-[11px] text-rose-200 mt-1">
                Ordering Practitioner: <strong className="text-white">{doctorName}</strong> ({doctorPhone})
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
          {doctorName && (
            <button
              onClick={onCallDoctor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-rose-700 text-xs font-bold shadow-xs hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Callback Doctor</span>
            </button>
          )}

          {onDismiss && (
            <button
              onClick={onDismiss}
              aria-label="Acknowledge and dismiss critical alert"
              className="p-1.5 rounded-lg text-rose-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
