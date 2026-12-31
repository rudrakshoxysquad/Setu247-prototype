import React from 'react';
import { TestFlag } from '../../../types/laboratory';

interface ResultRangeBarProps {
  value: number | string;
  flag: TestFlag;
  unit: string;
  referenceRangeText: string;
}

export const ResultRangeBar: React.FC<ResultRangeBarProps> = ({
  value,
  flag,
  unit,
  referenceRangeText
}) => {
  const num = typeof value === 'number' ? value : parseFloat(value);

  // Parse reference interval from text like "13.5 - 17.5" or "70 - 99"
  const rangeMatch = referenceRangeText.match(/([\d.]+)\s*-\s*([\d.]+)/);
  let low = rangeMatch ? parseFloat(rangeMatch[1]) : 0;
  let high = rangeMatch ? parseFloat(rangeMatch[2]) : 100;

  if (isNaN(low) || isNaN(high) || low >= high) {
    low = 0;
    high = 100;
  }

  // Calculate visual position (percentage) with buffer margins
  let percent = 50;
  if (!isNaN(num)) {
    const span = high - low;
    const minScale = low - span * 0.4;
    const maxScale = high + span * 0.4;
    const totalSpan = maxScale - minScale;
    if (totalSpan > 0) {
      percent = ((num - minScale) / totalSpan) * 100;
      percent = Math.max(5, Math.min(95, percent));
    }
  }

  const markerColor = {
    NORMAL: 'bg-emerald-600 ring-emerald-200',
    LOW: 'bg-sky-600 ring-sky-200',
    HIGH: 'bg-amber-600 ring-amber-200',
    CRITICAL: 'bg-rose-600 ring-rose-200 animate-pulse'
  }[flag];

  return (
    <div className="w-full max-w-xs space-y-1 select-none">
      <div className="relative pt-3 pb-1">
        {/* Needle / Marker */}
        <div
          className="absolute top-0 -translate-x-1/2 flex flex-col items-center z-10 transition-all duration-300"
          style={{ left: `${percent}%` }}
        >
          <span className="text-[10px] font-black leading-none px-1 py-0.5 rounded bg-slate-900 text-white shadow-xs">
            {value}
          </span>
          <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[4px] border-t-slate-900" />
        </div>

        {/* 3-Section Gradient Gauge */}
        <div className="h-2 w-full rounded-full flex overflow-hidden bg-slate-200">
          <div className="w-[25%] bg-sky-200" title="Below normal range" />
          <div className="w-[50%] bg-emerald-300" title="Normal physiological range" />
          <div className="w-[25%] bg-amber-200" title="Above normal range" />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <span>Low</span>
        <span className="font-semibold text-slate-700">Ref: {referenceRangeText}</span>
        <span>High</span>
      </div>
    </div>
  );
};
