import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Video, 
  Building2,
  ShieldCheck
} from 'lucide-react';

export const DoctorSchedule: React.FC = () => {
  const { setDoctorScreen, showToast } = usePlatform();

  const [slotDuration, setSlotDuration] = useState('30 mins');
  const [vacationMode, setVacationMode] = useState(false);

  const [days, setDays] = useState([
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

  const handleSave = () => {
    showToast('success', 'Schedule Updated', 'Your weekly consultation availability has been published across Prancura apps.');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDoctorScreen('dashboard')}
            className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Schedule & Slot Management</h2>
            <p className="text-xs text-slate-500">Configure weekly booking hours for clinic and video consults</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20"
        >
          Save Changes
        </button>
      </div>

      {/* Global Configuration Controls */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Default Consultation Slot Length
          </label>
          <div className="flex gap-2">
            {['15 mins', '30 mins', '45 mins'].map((duration) => (
              <button
                key={duration}
                onClick={() => setSlotDuration(duration)}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  slotDuration === duration
                    ? 'border-sky-500 bg-sky-50 text-sky-800 font-bold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {duration}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Leave / Emergency Absence Mode
          </label>
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-700">Pause new patient bookings</span>
            <button
              onClick={() => {
                setVacationMode(!vacationMode);
                showToast('warning', vacationMode ? 'Normal Schedule Resumed' : 'Vacation Mode Activated', 'Slots adjusted accordingly.');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                vacationMode ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {vacationMode ? 'Active (Slots Paused)' : 'Disabled'}
            </button>
          </div>
        </div>
      </div>

      {/* Weekly Schedule Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Weekly Shift Breakdown
        </h3>

        <div className="space-y-3">
          {days.map((d, idx) => (
            <div
              key={d.day}
              className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
                d.enabled ? 'border-slate-200/90 bg-white' : 'border-slate-100 bg-slate-50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3 w-36">
                <input
                  type="checkbox"
                  checked={d.enabled}
                  onChange={() => toggleDay(idx)}
                  className="rounded text-sky-600 focus:ring-sky-500"
                />
                <span className="font-bold text-slate-900">{d.day}</span>
              </div>

              <div className="flex-1 flex flex-wrap gap-4 text-slate-600">
                <span><strong>Morning:</strong> {d.morning}</span>
                <span><strong>Evening:</strong> {d.evening}</span>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-[11px]">
                {d.mode}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
