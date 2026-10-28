import React, { useState, useMemo } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ArrowLeft, 
  Plus, 
  Video, 
  Building2,
  ShieldCheck,
  CalendarDays,
  Sparkles,
  SlidersHorizontal,
  Settings2,
  RotateCcw,
  Coffee,
  Zap
} from 'lucide-react';

export const DoctorSchedule: React.FC = () => {
  const { setDoctorScreen, doctorScheduleConfig, updateDoctorScheduleConfig, showToast } = usePlatform();

  // Local state initialized from PlatformContext
  const [slotDuration, setSlotDuration] = useState<number>(doctorScheduleConfig.slotDuration);
  const [videoSlotDuration, setVideoSlotDuration] = useState<number>(doctorScheduleConfig.videoSlotDuration);
  const [clinicSlotDuration, setClinicSlotDuration] = useState<number>(doctorScheduleConfig.clinicSlotDuration);
  const [bufferDuration, setBufferDuration] = useState<number>(doctorScheduleConfig.bufferDuration);
  const [customSlotInput, setCustomSlotInput] = useState<string>(doctorScheduleConfig.slotDuration.toString());
  const [vacationMode, setVacationMode] = useState<boolean>(doctorScheduleConfig.vacationMode);

  const [days, setDays] = useState(doctorScheduleConfig.days || [
    { day: 'Monday', enabled: true, morning: '09:00 AM - 01:00 PM', evening: '03:30 PM - 07:00 PM', mode: 'Both' },
    { day: 'Tuesday', enabled: true, morning: '09:00 AM - 01:00 PM', evening: '03:30 PM - 07:00 PM', mode: 'Both' },
    { day: 'Wednesday', enabled: true, morning: '09:00 AM - 01:00 PM', evening: '03:30 PM - 07:00 PM', mode: 'Both' },
    { day: 'Thursday', enabled: true, morning: '09:00 AM - 01:00 PM', evening: '03:30 PM - 07:00 PM', mode: 'Both' },
    { day: 'Friday', enabled: true, morning: '09:00 AM - 01:00 PM', evening: '03:30 PM - 07:00 PM', mode: 'Both' },
    { day: 'Saturday', enabled: true, morning: '10:00 AM - 02:00 PM', evening: 'Off', mode: 'Clinic Only' },
    { day: 'Sunday', enabled: false, morning: 'Off', evening: 'Off', mode: 'None' },
  ]);

  const toggleDay = (idx: number) => {
    setDays(prev => prev.map((d, i) => i === idx ? { ...d, enabled: !d.enabled } : d));
  };

  const changeDayMode = (idx: number, newMode: any) => {
    setDays(prev => prev.map((d, i) => i === idx ? { ...d, mode: newMode } : d));
  };

  // Live generation of preview slots based on configured slotDuration + bufferDuration
  const previewSlots = useMemo(() => {
    const activeLength = slotDuration === -1 ? Math.max(5, parseInt(customSlotInput) || 20) : slotDuration;
    const step = activeLength + bufferDuration;
    const morningSlots: string[] = [];
    const eveningSlots: string[] = [];

    // Morning shift 09:00 AM - 01:00 PM (240 mins)
    let cur = 9 * 60;
    while (cur + activeLength <= 13 * 60) {
      const h = Math.floor(cur / 60);
      const m = cur % 60;
      const period = h >= 12 ? 'PM' : 'AM';
      const dh = h > 12 ? h - 12 : h;
      morningSlots.push(`${String(dh).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`);
      cur += step;
    }

    // Evening shift 03:30 PM - 07:00 PM (210 mins)
    cur = 15 * 60 + 30;
    while (cur + activeLength <= 19 * 60) {
      const h = Math.floor(cur / 60);
      const m = cur % 60;
      const period = 'PM';
      const dh = h > 12 ? h - 12 : h;
      eveningSlots.push(`${String(dh).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`);
      cur += step;
    }

    return { morningSlots, eveningSlots, totalCapacity: morningSlots.length + eveningSlots.length };
  }, [slotDuration, bufferDuration, customSlotInput]);

  const handleSave = () => {
    const finalSlot = slotDuration === -1 ? Math.max(5, Math.min(120, parseInt(customSlotInput) || 20)) : slotDuration;
    updateDoctorScheduleConfig({
      slotDuration: finalSlot,
      videoSlotDuration,
      clinicSlotDuration,
      bufferDuration,
      customSlotDuration: finalSlot,
      vacationMode,
      days: days as any
    });

    showToast('success', 'Custom Schedule & Slot Length Saved', `Consultation length set to ${finalSlot} mins (+${bufferDuration}m buffer). Calendar slots updated.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setDoctorScreen('dashboard')}
            className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                Availability &amp; Slot Length Configuration
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Customizable
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Set consultation durations, buffer intervals, shifts, and weekly availability
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDoctorScreen('calendar')}
            className="px-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <CalendarDays className="w-4 h-4 text-sky-600" />
            <span>Open Calendar</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* SECTION 1: CUSTOMIZABLE CONSULTATION SLOT LENGTH & BUFFERS */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card space-y-6">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              1. Customizable Appointment Length &amp; Timing
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose your standard consultation slot duration or enter a custom minute length tailored to your patient examination style
          </p>
        </div>

        {/* Slot Length Presets & Custom Stepper */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700">
            Standard Consultation Duration Presets
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {[10, 15, 20, 30, 45, 60].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => {
                  setSlotDuration(mins);
                  setCustomSlotInput(mins.toString());
                }}
                className={`py-2.5 px-3 rounded-2xl text-xs font-extrabold border transition-all cursor-pointer ${
                  slotDuration === mins
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{mins} mins</span>
              </button>
            ))}
          </div>

          {/* Custom Duration Input Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-extrabold text-slate-900 block">Custom Duration (Exact Minutes)</span>
              <p className="text-slate-500 text-[11px] mt-0.5">
                Input any custom appointment length (e.g. 25m, 40m, 50m) for specialized clinical evaluations.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <input
                type="number"
                min={5}
                max={120}
                step={5}
                value={customSlotInput}
                onChange={(e) => {
                  setCustomSlotInput(e.target.value);
                  setSlotDuration(-1);
                }}
                className="w-24 px-3 py-1.5 text-center font-extrabold text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
              />
              <span className="font-bold text-slate-600">Minutes</span>
            </div>
          </div>
        </div>

        {/* Consultation Mode Specific Durations & Buffers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          
          {/* Video Duration */}
          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-2 text-xs">
            <span className="font-bold text-sky-900 flex items-center gap-1.5">
              <Video className="w-4 h-4 text-sky-600" />
              <span>Video Consult Length</span>
            </span>
            <select
              value={videoSlotDuration}
              onChange={(e) => setVideoSlotDuration(parseInt(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white border border-sky-200 font-semibold text-slate-800"
            >
              <option value={10}>10 mins (Rapid Telehealth)</option>
              <option value={15}>15 mins (Standard Telehealth)</option>
              <option value={20}>20 mins (Comprehensive Telehealth)</option>
              <option value={30}>30 mins (In-Depth Video)</option>
            </select>
            <p className="text-[10px] text-sky-800">
              Telehealth appointments automatically book slots of this specific duration.
            </p>
          </div>

          {/* In-Clinic Duration */}
          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-2 text-xs">
            <span className="font-bold text-teal-900 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-teal-600" />
              <span>In-Clinic OPD Length</span>
            </span>
            <select
              value={clinicSlotDuration}
              onChange={(e) => setClinicSlotDuration(parseInt(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white border border-teal-200 font-semibold text-slate-800"
            >
              <option value={15}>15 mins (Quick Review)</option>
              <option value={20}>20 mins (Standard Clinic)</option>
              <option value={30}>30 mins (Full Physical Exam)</option>
              <option value={45}>45 mins (Specialized Diagnostic)</option>
            </select>
            <p className="text-[10px] text-teal-800">
              Walk-in and clinic visits reserve slots in this timeframe.
            </p>
          </div>

          {/* Buffer / Rest Interval */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2 text-xs">
            <span className="font-bold text-emerald-900 flex items-center gap-1.5">
              <Coffee className="w-4 h-4 text-emerald-600" />
              <span>Buffer Break Between Patients</span>
            </span>
            <div className="grid grid-cols-4 gap-1">
              {[0, 5, 10, 15].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBufferDuration(b)}
                  className={`py-1.5 rounded-lg font-bold text-xs border transition-all cursor-pointer ${
                    bufferDuration === b
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-100/50'
                  }`}
                >
                  {b === 0 ? '0m' : `+${b}m`}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-emerald-800">
              Gives you time for clinical EHR documentation and sanitization between patient slots.
            </p>
          </div>

        </div>

        {/* Live Slot Generation Preview */}
        <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h4 className="font-extrabold text-indigo-950">
                Live Timetable Generation Preview ({slotDuration === -1 ? customSlotInput : slotDuration}m Slot + {bufferDuration}m Buffer)
              </h4>
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white text-indigo-900 border border-indigo-200 shadow-2xs self-start sm:self-auto">
              Total Daily Capacity: {previewSlots.totalCapacity} Patients
            </span>
          </div>

          {/* Morning Shift Preview Chips */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">
              Morning Shift (09:00 AM - 01:00 PM) &bull; {previewSlots.morningSlots.length} Slots
            </span>
            <div className="flex flex-wrap gap-1.5">
              {previewSlots.morningSlots.map((slot, i) => (
                <span key={i} className="px-2 py-1 rounded-lg bg-white border border-indigo-200 font-mono text-[10px] font-bold text-indigo-900 shadow-2xs">
                  {slot}
                </span>
              ))}
            </div>
          </div>

          {/* Evening Shift Preview Chips */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">
              Evening Shift (03:30 PM - 07:00 PM) &bull; {previewSlots.eveningSlots.length} Slots
            </span>
            <div className="flex flex-wrap gap-1.5">
              {previewSlots.eveningSlots.map((slot, i) => (
                <span key={i} className="px-2 py-1 rounded-lg bg-white border border-indigo-200 font-mono text-[10px] font-bold text-indigo-900 shadow-2xs">
                  {slot}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Emergency Vacation / Leave Toggle */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-extrabold text-amber-950 block">Emergency Vacation / Out-of-Office Mode</span>
            <p className="text-amber-800 text-[11px] mt-0.5">
              Pauses new patient bookings and displays temporary absence notices across search listings.
            </p>
          </div>

          <button
            onClick={() => {
              setVacationMode(!vacationMode);
              showToast('warning', vacationMode ? 'Normal Schedule Active' : 'Vacation Mode Activated', 'Slots adjusted accordingly.');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              vacationMode
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-100/50'
            }`}
          >
            {vacationMode ? 'Active (Bookings Paused)' : 'Enable Vacation Mode'}
          </button>
        </div>

      </div>

      {/* SECTION 2: WEEKLY SHIFT BREAKDOWN & OPERATING DAYS */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-600" />
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              2. Weekly Shift &amp; Working Days Schedule
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Enable or disable specific days and set consultation modes (Both Video &amp; Clinic, Clinic Only, or Video Only)
          </p>
        </div>

        <div className="space-y-3">
          {days.map((d, idx) => (
            <div
              key={d.day}
              className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
                d.enabled ? 'border-slate-200/90 bg-white shadow-2xs' : 'border-slate-100 bg-slate-50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3 w-36">
                <input
                  type="checkbox"
                  checked={d.enabled}
                  onChange={() => toggleDay(idx)}
                  className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer w-4 h-4"
                />
                <span className="font-extrabold text-slate-900">{d.day}</span>
              </div>

              <div className="flex-1 flex flex-wrap gap-4 text-slate-600">
                <span><strong>Morning:</strong> {d.morning}</span>
                <span><strong>Evening:</strong> {d.evening}</span>
              </div>

              {d.enabled && (
                <select
                  value={d.mode}
                  onChange={(e) => changeDayMode(idx, e.target.value)}
                  className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
                >
                  <option value="Both">Both (Video &amp; Clinic)</option>
                  <option value="Video Only">Video Telehealth Only</option>
                  <option value="Clinic Only">In-Clinic OPD Only</option>
                </select>
              )}
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all cursor-pointer"
          >
            Save Weekly Availability &amp; Timetable
          </button>
        </div>
      </div>

    </div>
  );
};
