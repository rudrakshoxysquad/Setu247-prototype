import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  PlusCircle,
  Stethoscope,
  Building,
  Filter,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Sliders,
  X,
  Check,
  User,
  Plus,
  Minus
} from 'lucide-react';
import {
  ClinicAppointment,
  ClinicDoctor,
  ClinicBranch,
  ClinicSlotConfig
} from '../../types/clinic';
import { DEFAULT_CLINIC_SLOT_CONFIG } from '../../mock/clinicMockData';
import { usePlatform } from '../../context/PlatformContext';
import {
  generateClinicSlots,
  getEffectiveSlotDuration,
  isAppointmentInSlot,
  calculateShiftCapacity
} from '../../utils/clinicSlotUtils';

interface ClinicCalendarViewProps {
  appointments: ClinicAppointment[];
  doctors: ClinicDoctor[];
  branches: ClinicBranch[];
  selectedBranchId?: string;
  activeBranchFilter?: string;
  slotConfig?: ClinicSlotConfig;
  onUpdateSlotConfig?: (config: ClinicSlotConfig) => void;
  onSelectAppointment?: (apt: ClinicAppointment) => void;
  onBookSlotPrefilled?: (date: string, timeSlot: string, doctorId?: string, branchId?: string) => void;
  onBookFromSlot?: (date: string, time: string, doctorId?: string, branchId?: string) => void;
}

export const ClinicCalendarView: React.FC<ClinicCalendarViewProps> = ({
  appointments,
  doctors,
  branches,
  selectedBranchId,
  activeBranchFilter,
  slotConfig = DEFAULT_CLINIC_SLOT_CONFIG,
  onUpdateSlotConfig,
  onSelectAppointment,
  onBookSlotPrefilled,
  onBookFromSlot
}) => {
  const { showToast } = usePlatform();
  const [calendarView, setCalendarView] = useState<'day' | 'week' | 'month'>('week');
  const [calendarDoctorId, setCalendarDoctorId] = useState<string>('all');
  const initialBranch = activeBranchFilter || selectedBranchId || 'all';
  const [calendarBranchId, setCalendarBranchId] = useState<string>(initialBranch);
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0); // 0 = current week
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0); // 0 = Monday (Today)

  // Quick slot customizer modal state
  const [isSlotCustomizerOpen, setIsSlotCustomizerOpen] = useState(false);
  const [tempSlotDuration, setTempSlotDuration] = useState<number>(slotConfig.defaultSlotDuration);
  const [tempBufferDuration, setTempBufferDuration] = useState<number>(slotConfig.bufferDuration);

  React.useEffect(() => {
    if (activeBranchFilter !== undefined) {
      setCalendarBranchId(activeBranchFilter);
    }
  }, [activeBranchFilter]);

  React.useEffect(() => {
    setTempSlotDuration(slotConfig.defaultSlotDuration);
    setTempBufferDuration(slotConfig.bufferDuration);
  }, [slotConfig]);

  const handleBookSlot = onBookFromSlot || onBookSlotPrefilled;

  const weekDays = [
    { dayName: 'Mon', date: '2026-10-26', isToday: true, label: 'Oct 26', dayNum: 26 },
    { dayName: 'Tue', date: '2026-10-27', isToday: false, label: 'Oct 27', dayNum: 27 },
    { dayName: 'Wed', date: '2026-10-28', isToday: false, label: 'Oct 28', dayNum: 28 },
    { dayName: 'Thu', date: '2026-10-29', isToday: false, label: 'Oct 29', dayNum: 29 },
    { dayName: 'Fri', date: '2026-10-30', isToday: false, label: 'Oct 30', dayNum: 30 },
    { dayName: 'Sat', date: '2026-10-31', isToday: false, label: 'Oct 31', dayNum: 31 },
    { dayName: 'Sun', date: '2026-11-01', isToday: false, label: 'Nov 01', dayNum: 1 }
  ];

  // Dynamically generate time slots based on slot configuration and active filters
  const activeTimeSlots = generateClinicSlots(
    slotConfig,
    calendarDoctorId !== 'all' ? calendarDoctorId : undefined,
    calendarBranchId !== 'all' ? calendarBranchId : undefined
  );

  const { slotDuration: effectiveDuration, bufferDuration: effectiveBuffer } = getEffectiveSlotDuration(
    slotConfig,
    calendarDoctorId !== 'all' ? calendarDoctorId : undefined,
    calendarBranchId !== 'all' ? calendarBranchId : undefined
  );

  const capacity = calculateShiftCapacity(
    slotConfig,
    calendarDoctorId !== 'all' ? calendarDoctorId : undefined,
    calendarBranchId !== 'all' ? calendarBranchId : undefined
  );

  // Filtering appointments
  const filteredAppointments = appointments.filter(a => {
    const matchesDoctor = calendarDoctorId === 'all' || a.doctorId === calendarDoctorId;
    const matchesBranch = calendarBranchId === 'all' || a.branchId === calendarBranchId;
    return matchesDoctor && matchesBranch;
  });

  const getAppointmentsForCell = (date: string, timeSlot: string) => {
    return filteredAppointments.filter(a => {
      return a.date === date && isAppointmentInSlot(a.timeSlot, timeSlot);
    });
  };

  const handleApplyQuickSlotConfig = () => {
    if (onUpdateSlotConfig) {
      const updated: ClinicSlotConfig = {
        ...slotConfig,
        defaultSlotDuration: tempSlotDuration,
        bufferDuration: tempBufferDuration,
        customSlotMinutes: tempSlotDuration
      };
      onUpdateSlotConfig(updated);
      showToast('success', 'Slot Schedule Updated', `Slot duration updated to ${tempSlotDuration} mins with ${tempBufferDuration}m buffer.`);
    }
    setIsSlotCustomizerOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Calendar Toolbar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black text-slate-900">
                  Doctor & Branch Scheduling Calendar
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live Sync
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Week of October 26 - November 01, 2026 • Click any open slot to instantly book
              </p>
            </div>
          </div>

          {/* Quick Slot Customization Badge & Trigger */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-1.5 text-xs">
              <Clock className="w-4 h-4 text-sky-600" />
              <span className="font-semibold text-slate-700">
                Slot Length: <strong className="text-slate-900 font-black">{effectiveDuration}m</strong>
                {effectiveBuffer > 0 && <span className="text-slate-500 font-normal"> (+{effectiveBuffer}m buffer)</span>}
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-600 font-medium">
                {capacity.totalSlotsPerDay} slots/day
              </span>
            </div>

            <button
              onClick={() => setIsSlotCustomizerOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs border border-sky-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
              Customize Slots
            </button>

            {/* View Toggles (Day / Week / Month) */}
            <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 flex items-center text-xs font-bold text-slate-600">
              <button
                onClick={() => setCalendarView('day')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  calendarView === 'day' ? 'bg-white text-sky-700 shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setCalendarView('week')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  calendarView === 'week' ? 'bg-white text-sky-700 shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setCalendarView('month')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  calendarView === 'month' ? 'bg-white text-sky-700 shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                Month
              </button>
            </div>

            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setCurrentWeekIndex(prev => prev - 1)}
                className="p-2 hover:bg-slate-50 text-slate-600 border-r border-slate-200 cursor-pointer"
                title="Previous Interval"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 text-xs font-bold text-slate-800">October 2026</span>
              <button
                onClick={() => setCurrentWeekIndex(prev => prev + 1)}
                className="p-2 hover:bg-slate-50 text-slate-600 border-l border-slate-200 cursor-pointer"
                title="Next Interval"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Doctor and Branch Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 text-xs">
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 text-slate-400" />
              <select
                value={calendarDoctorId}
                onChange={(e) => setCalendarDoctorId(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
              >
                <option value="all">All Doctors (Roster)</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <Building className="w-4 h-4 text-slate-400" />
              <select
                value={calendarBranchId}
                onChange={(e) => setCalendarBranchId(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
              >
                <option value="all">All Branches</option>
                {branches.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Color Legend */}
          <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              In Consultation
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Confirmed
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Checked In
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              Completed
            </span>
          </div>
        </div>
      </div>

      {/* QUICK SLOT CUSTOMIZER MODAL */}
      {isSlotCustomizerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Customize Slot Duration</h3>
                  <p className="text-[11px] text-slate-500">Live reschedule appointment grid rows</p>
                </div>
              </div>
              <button
                onClick={() => setIsSlotCustomizerOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Select Consultation Slot Duration:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[10, 15, 20, 30, 45, 60].map(mins => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setTempSlotDuration(mins)}
                      className={`py-2 px-3 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                        tempSlotDuration === mins
                          ? 'border-sky-500 bg-sky-50 text-sky-700 ring-2 ring-sky-500/20'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {mins} mins
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Minutes Input */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <span className="font-semibold text-slate-700">Custom Minutes:</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTempSlotDuration(prev => Math.max(5, prev - 5))}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    step={5}
                    value={tempSlotDuration}
                    onChange={(e) => setTempSlotDuration(Math.max(5, Math.min(180, parseInt(e.target.value, 10) || 15)))}
                    className="w-12 text-center font-bold text-slate-900 border border-slate-200 rounded-lg py-1 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setTempSlotDuration(prev => Math.min(180, prev + 5))}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Buffer Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Buffer / Turnaround Interval:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 5, 10, 15].map(b => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setTempBufferDuration(b)}
                      className={`py-1.5 px-2 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                        tempBufferDuration === b
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {b}m buffer
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Preview Info */}
              <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 text-[11px] text-sky-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                  Total Step: {tempSlotDuration + tempBufferDuration} minutes
                </div>
                <p className="text-slate-600">
                  Generates {calculateShiftCapacity({ ...slotConfig, defaultSlotDuration: tempSlotDuration, bufferDuration: tempBufferDuration }).totalSlotsPerDay} slots across morning & evening shifts.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsSlotCustomizerOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyQuickSlotConfig}
                className="px-5 py-2 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                Apply to Calendar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. WEEK CALENDAR GRID */}
      {calendarView === 'week' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[850px]">
              
              {/* Day Headers */}
              <div className="grid grid-cols-8 border-b border-slate-200 bg-slate-50/75 text-center text-xs">
                <div className="py-3 px-2 font-bold text-slate-400 uppercase text-[10px] border-r border-slate-200">
                  Time Slot ({effectiveDuration}m)
                </div>
                {weekDays.map(wd => (
                  <div
                    key={wd.date}
                    className={`py-2.5 px-2 border-r border-slate-200 last:border-r-0 ${
                      wd.isToday ? 'bg-sky-50/80' : ''
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">{wd.dayName}</span>
                    <span className={`text-xs font-bold ${wd.isToday ? 'text-sky-700' : 'text-slate-800'}`}>
                      {wd.label}
                    </span>
                    {wd.isToday && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mx-auto block mt-0.5" />
                    )}
                  </div>
                ))}
              </div>

              {/* Dynamic Time Rows */}
              {activeTimeSlots.map(slot => (
                <div key={slot} className="grid grid-cols-8 border-b border-slate-100 min-h-[64px]">
                  {/* Slot Label */}
                  <div className="py-2 px-2 text-[10px] font-mono font-bold text-slate-500 bg-slate-50/40 border-r border-slate-200 flex flex-col items-center justify-center text-center">
                    <span>{slot.split(' - ')[0]}</span>
                    <span className="text-[9px] font-normal text-slate-400">to {slot.split(' - ')[1]}</span>
                  </div>

                  {/* 7 Days Columns */}
                  {weekDays.map(wd => {
                    const cellAppointments = getAppointmentsForCell(wd.date, slot);
                    const isSunday = wd.dayName === 'Sun';

                    return (
                      <div
                        key={wd.date + slot}
                        onClick={() => {
                          if (cellAppointments.length === 0 && !isSunday) {
                            handleBookSlot?.(
                              wd.date,
                              slot,
                              calendarDoctorId !== 'all' ? calendarDoctorId : undefined,
                              calendarBranchId !== 'all' ? calendarBranchId : undefined
                            );
                          }
                        }}
                        className={`p-1.5 border-r border-slate-100 last:border-r-0 relative group transition-colors ${
                          wd.isToday ? 'bg-sky-50/20' : ''
                        } ${
                          isSunday
                            ? 'bg-slate-50/60 cursor-not-allowed'
                            : cellAppointments.length === 0
                            ? 'hover:bg-sky-50/40 cursor-pointer'
                            : ''
                        }`}
                      >
                        {isSunday ? (
                          <div className="h-full flex items-center justify-center text-[10px] text-slate-400 font-semibold italic">
                            Off / Emergency
                          </div>
                        ) : cellAppointments.length > 0 ? (
                          <div className="space-y-1">
                            {cellAppointments.map(apt => (
                              <div
                                key={apt.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectAppointment?.(apt);
                                }}
                                className={`p-1.5 rounded-xl border text-[10px] transition-all cursor-pointer shadow-2xs hover:scale-102 ${
                                  apt.status === 'In Consultation'
                                    ? 'bg-sky-50 border-sky-300 text-sky-900 ring-1 ring-sky-400'
                                    : apt.status === 'Checked In'
                                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                                    : apt.status === 'Confirmed'
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                    : 'bg-slate-100 border-slate-200 text-slate-700'
                                }`}
                              >
                                <p className="font-bold truncate">{apt.patientName}</p>
                                <div className="flex items-center justify-between text-[9px] opacity-80 mt-0.5">
                                  <span className="truncate">{apt.doctorName.split(' ')[1] || apt.doctorName}</span>
                                  <span className="font-mono text-[8px] bg-white/70 px-1 rounded">{apt.timeSlot.split(' - ')[0]}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] font-bold text-sky-600 flex items-center gap-0.5">
                              <PlusCircle className="w-3 h-3" />
                              Book
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}

            </div>
          </div>
        </div>
      )}

      {/* 2. DAY CALENDAR TIMELINE VIEW */}
      {calendarView === 'day' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-6">
          {/* Day Selector Pills */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 overflow-x-auto py-1">
              {weekDays.map((wd, idx) => (
                <button
                  key={wd.date}
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedDayIndex === idx
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {wd.dayName}, {wd.label} {wd.isToday && '(Today)'}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 font-semibold hidden md:block">
              {activeTimeSlots.length} Generated Slots • {effectiveDuration}m Interval
            </div>
          </div>

          {/* Slots List for Selected Day */}
          <div className="space-y-2.5">
            {activeTimeSlots.map(slot => {
              const selectedDate = weekDays[selectedDayIndex].date;
              const slotAppointments = getAppointmentsForCell(selectedDate, slot);
              const isOccupied = slotAppointments.length > 0;

              return (
                <div
                  key={slot}
                  className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isOccupied
                      ? 'bg-sky-50/40 border-sky-200'
                      : 'bg-white border-slate-200/80 hover:border-sky-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-24 text-xs font-bold font-mono text-slate-700 bg-slate-100 px-2.5 py-1.5 rounded-xl text-center">
                      {slot}
                    </div>

                    {isOccupied ? (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {slotAppointments[0].patientName}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            slotAppointments[0].status === 'In Consultation'
                              ? 'bg-sky-100 text-sky-800'
                              : slotAppointments[0].status === 'Checked In'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {slotAppointments[0].status}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-3">
                          <span>Doctor: {slotAppointments[0].doctorName}</span>
                          <span>•</span>
                          <span>{slotAppointments[0].type}</span>
                          <span>•</span>
                          <span>{slotAppointments[0].branchName}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400 font-medium flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Slot Open & Available for Outpatient Booking</span>
                      </div>
                    )}
                  </div>

                  <div>
                    {isOccupied ? (
                      <button
                        onClick={() => onSelectAppointment?.(slotAppointments[0])}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs shadow-2xs cursor-pointer"
                      >
                        View Appointment Dossier
                      </button>
                    ) : (
                      <button
                        onClick={() => handleBookSlot?.(
                          selectedDate,
                          slot,
                          calendarDoctorId !== 'all' ? calendarDoctorId : undefined,
                          calendarBranchId !== 'all' ? calendarBranchId : undefined
                        )}
                        className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        Book Slot
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. MONTH CALENDAR OVERVIEW */}
      {calendarView === 'month' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              October 2026 - Monthly Clinic Consultation Schedule
            </h3>
            <span className="text-xs text-slate-500">
              Showing appointment densities across all {branches.length} branches
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="font-bold text-slate-400 uppercase text-[10px] py-1">
                {day}
              </div>
            ))}

            {/* 31 Days of October */}
            {Array.from({ length: 31 }, (_, i) => {
              const dayNum = i + 1;
              const dateStr = `2026-10-${dayNum.toString().padStart(2, '0')}`;
              const dayApts = filteredAppointments.filter(a => a.date === dateStr);
              const isToday = dayNum === 26;

              return (
                <div
                  key={dayNum}
                  onClick={() => {
                    const foundWd = weekDays.findIndex(wd => wd.dayNum === dayNum);
                    if (foundWd !== -1) {
                      setSelectedDayIndex(foundWd);
                      setCalendarView('day');
                    }
                  }}
                  className={`p-2.5 min-h-[75px] rounded-2xl border text-left cursor-pointer transition-all ${
                    isToday
                      ? 'border-sky-500 bg-sky-50/60 ring-1 ring-sky-500'
                      : dayApts.length > 0
                      ? 'border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300'
                      : 'border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold ${isToday ? 'text-sky-700' : 'text-slate-800'}`}>
                      {dayNum}
                    </span>
                    {dayApts.length > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-sky-100 text-sky-800">
                        {dayApts.length} apts
                      </span>
                    )}
                  </div>
                  {dayApts.slice(0, 2).map(a => (
                    <div key={a.id} className="text-[9px] truncate text-slate-600 bg-white/80 rounded px-1 py-0.5 mt-0.5">
                      {a.timeSlot.split(' - ')[0]} {a.patientName.split(' ')[0]}
                    </div>
                  ))}
                  {dayApts.length > 2 && (
                    <div className="text-[8px] text-slate-400 mt-0.5">+{dayApts.length - 2} more</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
