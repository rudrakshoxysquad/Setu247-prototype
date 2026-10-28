import React, { useState } from 'react';
import { 
  Settings, 
  RotateCcw, 
  ShieldCheck, 
  Bell, 
  Calendar, 
  Receipt, 
  Globe, 
  Database, 
  Lock, 
  CheckCircle2, 
  Building,
  Clock,
  Sliders,
  Plus,
  Minus,
  Check,
  Stethoscope,
  Video,
  Activity,
  Users,
  ChevronDown,
  ChevronUp,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { ClinicSlotConfig, ClinicBranch, ClinicDoctor } from '../../types/clinic';
import { DEFAULT_CLINIC_SLOT_CONFIG } from '../../mock/clinicMockData';
import { calculateShiftCapacity, generateClinicSlots } from '../../utils/clinicSlotUtils';

interface ClinicSettingsViewProps {
  onResetDemoData: () => void;
  slotConfig?: ClinicSlotConfig;
  onUpdateSlotConfig?: (config: ClinicSlotConfig) => void;
  branches?: ClinicBranch[];
  doctors?: ClinicDoctor[];
}

export const ClinicSettingsView: React.FC<ClinicSettingsViewProps> = ({ 
  onResetDemoData,
  slotConfig = DEFAULT_CLINIC_SLOT_CONFIG,
  onUpdateSlotConfig,
  branches = [],
  doctors = []
}) => {
  // Local slot configuration state initialized from props
  const [config, setConfig] = useState<ClinicSlotConfig>(slotConfig);
  const [isCustomPreset, setIsCustomPreset] = useState<boolean>(
    ![10, 15, 20, 30, 45, 60].includes(slotConfig.defaultSlotDuration)
  );

  // Other preference toggles
  const [enableWhatsAppReminders, setEnableWhatsAppReminders] = useState(true);
  const [enableAutoInvoicing, setEnableAutoInvoicing] = useState(true);
  const [enableABDMIntegration, setEnableABDMIntegration] = useState(true);
  const [enableRxWatermark, setEnableRxWatermark] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Overrides UI state
  const [selectedBranchId, setSelectedBranchId] = useState<string>(branches[0]?.id || 'branch-1');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(doctors[0]?.id || 'cldoc-1');
  const [showPreviewTimetable, setShowPreviewTimetable] = useState(false);

  // Synchronize when slotConfig prop updates
  React.useEffect(() => {
    setConfig(slotConfig);
    setIsCustomPreset(![10, 15, 20, 30, 45, 60].includes(slotConfig.defaultSlotDuration));
  }, [slotConfig]);

  const handlePresetSelect = (mins: number) => {
    setIsCustomPreset(false);
    setConfig(prev => ({
      ...prev,
      defaultSlotDuration: mins,
      customSlotMinutes: mins
    }));
  };

  const handleCustomMinuteChange = (mins: number) => {
    const clamped = Math.max(5, Math.min(180, mins));
    setIsCustomPreset(true);
    setConfig(prev => ({
      ...prev,
      defaultSlotDuration: clamped,
      customSlotMinutes: clamped
    }));
  };

  const handleBufferSelect = (mins: number) => {
    setConfig(prev => ({
      ...prev,
      bufferDuration: mins
    }));
  };

  const handleShiftTimeChange = (shiftKey: 'morningStart' | 'morningEnd' | 'eveningStart' | 'eveningEnd', val: string) => {
    setConfig(prev => ({
      ...prev,
      shiftTimings: {
        ...prev.shiftTimings,
        [shiftKey]: val
      }
    }));
  };

  const handleBranchOverrideChange = (branchId: string, slotDur: number, bufDur: number) => {
    setConfig(prev => ({
      ...prev,
      branchOverrides: {
        ...(prev.branchOverrides || {}),
        [branchId]: { slotDuration: slotDur, bufferDuration: bufDur }
      }
    }));
  };

  const handleClearBranchOverride = (branchId: string) => {
    setConfig(prev => {
      const copy = { ...(prev.branchOverrides || {}) };
      delete copy[branchId];
      return {
        ...prev,
        branchOverrides: copy
      };
    });
  };

  const handleDoctorOverrideChange = (docId: string, slotDur: number, bufDur: number) => {
    setConfig(prev => ({
      ...prev,
      doctorOverrides: {
        ...(prev.doctorOverrides || {}),
        [docId]: { slotDuration: slotDur, bufferDuration: bufDur }
      }
    }));
  };

  const handleClearDoctorOverride = (docId: string) => {
    setConfig(prev => {
      const copy = { ...(prev.doctorOverrides || {}) };
      delete copy[docId];
      return {
        ...prev,
        doctorOverrides: copy
      };
    });
  };

  const handleSave = () => {
    if (onUpdateSlotConfig) {
      onUpdateSlotConfig(config);
    }
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  };

  // Live capacity calculation
  const capacity = calculateShiftCapacity(config);
  const previewSlots = generateClinicSlots(config);
  const activeDoctorCount = doctors.filter(d => d.status === 'Active').length || 6;
  const totalNetworkDailyCapacity = capacity.totalSlotsPerDay * activeDoctorCount;

  const currentBranchOverride = config.branchOverrides?.[selectedBranchId];
  const currentDoctorOverride = config.doctorOverrides?.[selectedDoctorId];

  return (
    <div className="space-y-6 max-w-5xl pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1">
            <Sliders className="w-4 h-4" />
            Clinic Engine Configurations
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinic Portal & Slot Customization</h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure flexible consultation durations, buffer turnaround intervals, shift hours, and doctor/branch overrides.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors flex items-center gap-2 self-start lg:self-auto cursor-pointer"
        >
          <Check className="w-4 h-4" />
          Save All Configurations
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="font-bold">Slot rules and preferences saved successfully!</p>
            <p className="text-xs text-emerald-700 mt-0.5">
              Live calendar slots and appointment booking forms across all branches are now synced to this schedule.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 1: MASTER SLOT DURATION & BUFFER */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Standard Outpatient Slot Duration</h2>
              <p className="text-xs text-slate-500">
                Primary consultation length used across outpatient departments and booking engines
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 text-sky-700 border border-sky-100 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            Active: {config.defaultSlotDuration} mins (+{config.bufferDuration}m buffer)
          </div>
        </div>

        {/* Preset Duration Buttons */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
            Select Duration Preset:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[
              { mins: 10, label: '10 Mins', badge: 'Express' },
              { mins: 15, label: '15 Mins', badge: 'Fast OPD' },
              { mins: 20, label: '20 Mins', badge: 'Standard' },
              { mins: 30, label: '30 Mins', badge: 'Comprehensive' },
              { mins: 45, label: '45 Mins', badge: 'Specialist' },
              { mins: 60, label: '60 Mins', badge: 'Executive' }
            ].map((p) => {
              const isSelected = !isCustomPreset && config.defaultSlotDuration === p.mins;
              return (
                <button
                  key={p.mins}
                  type="button"
                  onClick={() => handlePresetSelect(p.mins)}
                  className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/80 text-sky-950 font-black shadow-xs ring-2 ring-sky-500/20'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold'
                  }`}
                >
                  <div className="text-sm font-bold">{p.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{p.badge}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Minute Stepper Input */}
        <div className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-800">Or Set Custom Slot Length:</span>
              {isCustomPreset && (
                <span className="text-[10px] bg-sky-600 text-white font-bold px-2 py-0.5 rounded-full">
                  Custom Applied
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Specify any custom consultation interval between 5 and 180 minutes
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCustomMinuteChange(config.defaultSlotDuration - 5)}
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-xs cursor-pointer active:scale-95 transition-transform"
              title="Decrease 5 minutes"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-1.5 shadow-xs">
              <input
                type="number"
                min={5}
                max={180}
                step={5}
                value={config.defaultSlotDuration}
                onChange={(e) => handleCustomMinuteChange(parseInt(e.target.value, 10) || 15)}
                className="w-14 text-center font-black text-slate-900 text-base focus:outline-none"
              />
              <span className="text-xs font-semibold text-slate-500 ml-1">mins</span>
            </div>
            <button
              type="button"
              onClick={() => handleCustomMinuteChange(config.defaultSlotDuration + 5)}
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-xs cursor-pointer active:scale-95 transition-transform"
              title="Increase 5 minutes"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Turnaround / Buffer Interval */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Buffer / Sanitization Gap Between Appointments:
              </label>
              <p className="text-xs text-slate-500">
                Rest interval, room disinfection, and EMR medical documentation between patients
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { mins: 0, title: '0 Mins', desc: 'Back-to-back flow' },
              { mins: 5, title: '5 Mins', desc: 'Standard turnaround' },
              { mins: 10, title: '10 Mins', desc: 'Deep charting & clean' },
              { mins: 15, title: '15 Mins', desc: 'Procedure / OT prep' }
            ].map((buf) => {
              const isSelected = config.bufferDuration === buf.mins;
              return (
                <button
                  key={buf.mins}
                  type="button"
                  onClick={() => handleBufferSelect(buf.mins)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50/70 text-indigo-950 font-bold ring-2 ring-indigo-500/20'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="text-sm font-bold flex items-center justify-between">
                    <span>{buf.title}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{buf.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Consultation Modality Specific Customization */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Modality-Specific Slot Lengths:
            </h3>
            <span className="text-[11px] text-slate-400">Customized per appointment type</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* In-Clinic */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1.5">
                <Building className="w-4 h-4 text-sky-600" />
                In-Clinic OPD
              </div>
              <select
                value={config.inClinicSlotDuration || config.defaultSlotDuration}
                onChange={(e) => setConfig(prev => ({ ...prev, inClinicSlotDuration: parseInt(e.target.value, 10) }))}
                className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value={10}>10 mins</option>
                <option value={15}>15 mins</option>
                <option value={20}>20 mins (Default)</option>
                <option value={25}>25 mins</option>
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
              </select>
            </div>

            {/* Telehealth */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1.5">
                <Video className="w-4 h-4 text-violet-600" />
                Telehealth / Video
              </div>
              <select
                value={config.telehealthSlotDuration || 15}
                onChange={(e) => setConfig(prev => ({ ...prev, telehealthSlotDuration: parseInt(e.target.value, 10) }))}
                className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value={10}>10 mins</option>
                <option value={15}>15 mins (Standard)</option>
                <option value={20}>20 mins</option>
                <option value={30}>30 mins</option>
              </select>
            </div>

            {/* Follow-up */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1.5">
                <Activity className="w-4 h-4 text-emerald-600" />
                Follow-up Visit
              </div>
              <select
                value={config.followUpSlotDuration || 15}
                onChange={(e) => setConfig(prev => ({ ...prev, followUpSlotDuration: parseInt(e.target.value, 10) }))}
                className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value={10}>10 mins</option>
                <option value={15}>15 mins (Standard)</option>
                <option value={20}>20 mins</option>
                <option value={25}>25 mins</option>
              </select>
            </div>

            {/* Diagnostic Review */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                Diagnostic Review
              </div>
              <select
                value={config.diagnosticSlotDuration || 15}
                onChange={(e) => setConfig(prev => ({ ...prev, diagnosticSlotDuration: parseInt(e.target.value, 10) }))}
                className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value={10}>10 mins</option>
                <option value={15}>15 mins (Standard)</option>
                <option value={20}>20 mins</option>
                <option value={30}>30 mins</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: SHIFT TIMINGS & LIVE CAPACITY SIMULATOR */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Clinic Shift Hours & OPD Capacity Simulator</h2>
            <p className="text-xs text-slate-500">
              Configure clinic operating hours to dynamically compute slot counts and patient throughput
            </p>
          </div>
        </div>

        {/* Shift Timings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Morning Shift */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                ☀️ Morning Shift (Shift 1)
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {capacity.morningSlots} Slots / Doctor
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Start Time</label>
                <select
                  value={config.shiftTimings.morningStart}
                  onChange={(e) => handleShiftTimeChange('morningStart', e.target.value)}
                  className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800"
                >
                  <option value="08:00 AM">08:00 AM</option>
                  <option value="08:30 AM">08:30 AM</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="09:30 AM">09:30 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">End Time</label>
                <select
                  value={config.shiftTimings.morningEnd}
                  onChange={(e) => handleShiftTimeChange('morningEnd', e.target.value)}
                  className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800"
                >
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="12:30 PM">12:30 PM</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="01:30 PM">01:30 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                </select>
              </div>
            </div>
          </div>

          {/* Evening Shift */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                🌙 Evening Shift (Shift 2)
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                {capacity.eveningSlots} Slots / Doctor
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Start Time</label>
                <select
                  value={config.shiftTimings.eveningStart}
                  onChange={(e) => handleShiftTimeChange('eveningStart', e.target.value)}
                  className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800"
                >
                  <option value="01:30 PM">01:30 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">End Time</label>
                <select
                  value={config.shiftTimings.eveningEnd}
                  onChange={(e) => handleShiftTimeChange('eveningEnd', e.target.value)}
                  className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800"
                >
                  <option value="06:00 PM">06:00 PM</option>
                  <option value="07:00 PM">07:00 PM</option>
                  <option value="08:00 PM">08:00 PM</option>
                  <option value="08:30 PM">08:30 PM</option>
                  <option value="09:00 PM">09:00 PM</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Live Capacity Statistics Bar */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 border border-sky-100">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-xl sm:text-2xl font-black text-slate-900">{capacity.morningSlots}</div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Morning Slots / Doc</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-slate-900">{capacity.eveningSlots}</div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Evening Slots / Doc</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-sky-700">{capacity.totalSlotsPerDay}</div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Total Daily Slots / Doc</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-emerald-700">{totalNetworkDailyCapacity}</div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Network Daily Throughput</div>
            </div>
          </div>
        </div>

        {/* Preview Generated Timetable */}
        <div className="border border-slate-200 rounded-2xl p-4 bg-white">
          <button
            type="button"
            onClick={() => setShowPreviewTimetable(prev => !prev)}
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-600" />
              <span className="text-xs font-bold text-slate-800">
                Preview Generated Slot Timetable ({previewSlots.length} Bookable Intervals)
              </span>
            </div>
            <span className="text-xs text-sky-600 font-bold flex items-center gap-1">
              {showPreviewTimetable ? 'Hide Slots' : 'Show Live Slots'}
              {showPreviewTimetable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {showPreviewTimetable && (
            <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in">
              <p className="text-xs text-slate-500 mb-3">
                These {previewSlots.length} appointment slots are automatically published to your branch booking counters and online portal:
              </p>
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
                {previewSlots.map((slot, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-800 text-[11px] font-semibold border border-slate-200 transition-colors"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: DOCTOR-SPECIFIC & BRANCH-SPECIFIC OVERRIDES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Branch Overrides */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Branch-Level Slot Overrides</h3>
              <p className="text-[11px] text-slate-500">Tune slot length for flagship vs satellite clinics</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Select Branch</label>
            <select
              value={selectedBranchId}
              onChange={(e) => setSelectedBranchId(e.target.value)}
              className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              {branches.map(b => (
                <option key={b.id} value={b.id}>
                  {b.name} {config.branchOverrides?.[b.id] ? `(Custom: ${config.branchOverrides[b.id].slotDuration}m)` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Slot Length for this branch:</span>
              {currentBranchOverride ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  Override Active
                </span>
              ) : (
                <span className="text-[10px] font-medium text-slate-400">Using Clinic Default ({config.defaultSlotDuration}m)</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={currentBranchOverride?.slotDuration || config.defaultSlotDuration}
                onChange={(e) => handleBranchOverrideChange(
                  selectedBranchId,
                  parseInt(e.target.value, 10),
                  currentBranchOverride?.bufferDuration || config.bufferDuration
                )}
                className="flex-1 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value={10}>10 mins</option>
                <option value={15}>15 mins</option>
                <option value={20}>20 mins</option>
                <option value={25}>25 mins</option>
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>60 mins</option>
              </select>

              {currentBranchOverride && (
                <button
                  type="button"
                  onClick={() => handleClearBranchOverride(selectedBranchId)}
                  className="px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 font-semibold cursor-pointer"
                  title="Clear branch override"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Doctor Overrides */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Doctor-Level Slot Overrides</h3>
              <p className="text-[11px] text-slate-500">Cardiology, Pediatrics, or Super-specialty consults</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Select Doctor</label>
            <select
              value={selectedDoctorId}
              onChange={(e) => setSelectedDoctorId(e.target.value)}
              className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              {doctors.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.specialty}) {config.doctorOverrides?.[d.id] ? `(${config.doctorOverrides[d.id].slotDuration}m)` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Slot Length for this doctor:</span>
              {currentDoctorOverride ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">
                  Override Active
                </span>
              ) : (
                <span className="text-[10px] font-medium text-slate-400">Using Clinic Default ({config.defaultSlotDuration}m)</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={currentDoctorOverride?.slotDuration || config.defaultSlotDuration}
                onChange={(e) => handleDoctorOverrideChange(
                  selectedDoctorId,
                  parseInt(e.target.value, 10),
                  currentDoctorOverride?.bufferDuration || config.bufferDuration
                )}
                className="flex-1 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value={10}>10 mins</option>
                <option value={15}>15 mins</option>
                <option value={20}>20 mins</option>
                <option value={25}>25 mins</option>
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>60 mins</option>
              </select>

              {currentDoctorOverride && (
                <button
                  type="button"
                  onClick={() => handleClearDoctorOverride(selectedDoctorId)}
                  className="px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 font-semibold cursor-pointer"
                  title="Clear doctor override"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: ABDM & NATIONAL HEALTH INTEROPERABILITY */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">ABDM Level 4 Gateway Sync</h2>
            <p className="text-xs text-slate-500">Ayushman Bharat Digital Mission (M1, M2, M3 certified health repository)</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">ABHA Linking & Health Records Gateway</span>
              <span className="text-xs text-slate-500">
                Allow patients to link 14-digit ABHA ID and sync e-prescriptions to their PHR app.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableABDMIntegration}
              onChange={(e) => setEnableABDMIntegration(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">Digital Prescription Watermark & QR Verification</span>
              <span className="text-xs text-slate-500">
                Embed anti-tamper QR code and clinic security watermark on printable prescription PDFs.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableRxWatermark}
              onChange={(e) => setEnableRxWatermark(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* SECTION 5: AUTOMATED NOTIFICATIONS & INVOICING */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Automation & Patient Communication</h2>
            <p className="text-xs text-slate-500">Automated notifications and billing generation rules</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">WhatsApp / SMS Appointment Confirmations</span>
              <span className="text-xs text-slate-500">
                Send instant confirmation messages and reminders 2 hours prior to scheduled consultation.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableWhatsAppReminders}
              onChange={(e) => setEnableWhatsAppReminders(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">Auto-Draft Outpatient Invoice upon Consultation</span>
              <span className="text-xs text-slate-500">
                Automatically generate an invoice draft when an appointment is marked 'In Consultation' or 'Completed'.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableAutoInvoicing}
              onChange={(e) => setEnableAutoInvoicing(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* SECTION 6: DEMO PROTOTYPE RESET */}
      <div className="bg-white rounded-3xl border border-rose-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Reset Demo Prototype Data</h2>
            <p className="text-xs text-slate-500">Restore all clinic appointments, patients, doctors, and slot configuration to initial state</p>
          </div>
        </div>
        <p className="text-xs text-slate-600 mt-2 mb-4">
          If you have added test doctors, booked test appointments, or generated custom invoices during the presentation, you can restore the factory demo records anytime.
        </p>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to reset all clinic demo data to the initial state?')) {
              onResetDemoData();
              setConfig(DEFAULT_CLINIC_SLOT_CONFIG);
              alert('Clinic demo state successfully restored.');
            }
          }}
          className="flex items-center gap-2 px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl border border-rose-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All Demo Data
        </button>
      </div>
    </div>
  );
};
