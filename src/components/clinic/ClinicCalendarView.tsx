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
  MapPin
} from 'lucide-react';
import {
  ClinicAppointment,
  ClinicDoctor,
  ClinicBranch
} from '../../types/clinic';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicCalendarViewProps {
  appointments: ClinicAppointment[];
  doctors: ClinicDoctor[];
  branches: ClinicBranch[];
  selectedBranchId?: string;
  activeBranchFilter?: string;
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

  React.useEffect(() => {
    if (activeBranchFilter !== undefined) {
      setCalendarBranchId(activeBranchFilter);
    }
  }, [activeBranchFilter]);

  const handleBookSlot = onBookFromSlot || onBookSlotPrefilled;

  const weekDays = [
    { dayName: 'Mon', date: '2026-10-26', isToday: true, label: 'Oct 26' },
    { dayName: 'Tue', date: '2026-10-27', isToday: false, label: 'Oct 27' },
    { dayName: 'Wed', date: '2026-10-28', isToday: false, label: 'Oct 28' },
    { dayName: 'Thu', date: '2026-10-29', isToday: false, label: 'Oct 29' },
    { dayName: 'Fri', date: '2026-10-30', isToday: false, label: 'Oct 30' },
    { dayName: 'Sat', date: '2026-10-31', isToday: false, label: 'Oct 31' },
    { dayName: 'Sun', date: '2026-11-01', isToday: false, label: 'Nov 01' }
  ];

  const timeSlots = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM',
    '05:00 PM - 06:00 PM',
    '06:00 PM - 07:00 PM'
  ];

  // Filtering
  const filteredAppointments = appointments.filter(a => {
    const matchesDoctor = calendarDoctorId === 'all' || a.doctorId === calendarDoctorId;
    const matchesBranch = calendarBranchId === 'all' || a.branchId === calendarBranchId;
    return matchesDoctor && matchesBranch;
  });

  const getAppointmentsForCell = (date: string, timeSlotPrefix: string) => {
    return filteredAppointments.filter(a => {
      const aptHour = a.timeSlot.split(':')[0];
      const slotHour = timeSlotPrefix.split(':')[0];
      const aptPeriod = a.timeSlot.includes('PM') ? 'PM' : 'AM';
      const slotPeriod = timeSlotPrefix.includes('PM') ? 'PM' : 'AM';

      return a.date === date && aptHour === slotHour && aptPeriod === slotPeriod;
    });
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

          {/* View Toggles (Day / Week / Month) */}
          <div className="flex items-center gap-2">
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

      {/* WEEK CALENDAR GRID */}
      {calendarView === 'week' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[850px]">
              
              {/* Day Headers */}
              <div className="grid grid-cols-8 border-b border-slate-200 bg-slate-50/75 text-center text-xs">
                <div className="py-3 px-2 font-bold text-slate-400 uppercase text-[10px] border-r border-slate-200">
                  Time Slot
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

              {/* Time Rows */}
              {timeSlots.map(slot => (
                <div key={slot} className="grid grid-cols-8 border-b border-slate-100 min-h-[72px]">
                  {/* Slot Label */}
                  <div className="py-2 px-2 text-[10px] font-mono font-medium text-slate-400 bg-slate-50/40 border-r border-slate-200 flex items-center justify-center text-center">
                    {slot.split(' - ')[0]}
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
                            handleBookSlot?.(wd.date, slot, calendarDoctorId !== 'all' ? calendarDoctorId : undefined, calendarBranchId !== 'all' ? calendarBranchId : undefined);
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
                                <p className="text-[9px] opacity-80 truncate">{apt.doctorName.split(' ')[1] || apt.doctorName}</p>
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

      {/* DAY OR MONTH VIEW PLACEHOLDER STATE */}
      {calendarView !== 'week' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-card text-center space-y-3">
          <CalendarIcon className="w-10 h-10 text-sky-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">
            {calendarView === 'day' ? 'Day Schedule View Active' : 'Monthly Clinic Overview Active'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Detailed timeline view filtered for <strong>{calendarDoctorId === 'all' ? 'All Doctors' : doctors.find(d => d.id === calendarDoctorId)?.name}</strong> across <strong>{calendarBranchId === 'all' ? 'All Clinic Centers' : branches.find(b => b.id === calendarBranchId)?.name}</strong>.
          </p>
          <button
            onClick={() => setCalendarView('week')}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
          >
            Switch to Interactive Week Grid
          </button>
        </div>
      )}

    </div>
  );
};
