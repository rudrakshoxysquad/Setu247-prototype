import React, { useState, useMemo } from 'react';
import { useImaging } from '../../hooks/useImaging';
import { 
  ImagingAppointment, 
  ImagingModality 
} from '../../types/imaging';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Building2, 
  CheckCircle2, 
  XCircle, 
  CalendarClock, 
  Filter, 
  Search, 
  Eye, 
  X, 
  ShieldCheck, 
  Activity,
  Layers,
  ArrowRight
} from 'lucide-react';
import { ModalityBadge, ImagingStatusBadge } from './shared/ImagingBadges';

interface ImagingScheduleCalendarProps {
  onNavigateTab?: (tab: 'dashboard' | 'catalog' | 'create-order' | 'schedule' | 'worklist') => void;
}

const MODALITY_FILTER_OPTIONS: (ImagingModality | 'All')[] = [
  'All',
  'X-ray / Radiography',
  'CT Scan',
  'MRI',
  'Ultrasound',
  'Mammography',
  'Nuclear Medicine',
  'DEXA Scan',
  'Interventional Radiology'
];

const STATUS_FILTER_OPTIONS = [
  { value: 'All', label: 'All Statuses' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'checked_in', label: 'Checked In' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' }
];

export const ImagingScheduleCalendar: React.FC<ImagingScheduleCalendarProps> = ({
  onNavigateTab
}) => {
  const { 
    appointments, 
    checkInPatient, 
    rescheduleAppointment, 
    cancelAppointment 
  } = useImaging();

  // Navigation / Date state (Default to 2026-10-21)
  const [currentDateStr, setCurrentDateStr] = useState<string>('2026-10-21');
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  // Filters
  const [selectedModality, setSelectedModality] = useState<ImagingModality | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Interactive Modals
  const [selectedAptDetails, setSelectedAptDetails] = useState<ImagingAppointment | null>(null);
  const [reschedulingApt, setReschedulingApt] = useState<ImagingAppointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState<string>('2026-10-22');
  const [rescheduleTime, setRescheduleTime] = useState<string>('11:00 AM');

  const [cancellingApt, setCancellingApt] = useState<ImagingAppointment | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');

  // Toast confirmation message
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => {
      setActionNotice(null);
    }, 4000);
  };

  // Helper date arithmetic
  const currentDateObj = useMemo(() => new Date(currentDateStr), [currentDateStr]);

  const handlePrevDate = () => {
    const d = new Date(currentDateStr);
    if (viewMode === 'day') {
      d.setDate(d.getDate() - 1);
    } else {
      d.setDate(d.getDate() - 7);
    }
    setCurrentDateStr(d.toISOString().split('T')[0]);
  };

  const handleNextDate = () => {
    const d = new Date(currentDateStr);
    if (viewMode === 'day') {
      d.setDate(d.getDate() + 1);
    } else {
      d.setDate(d.getDate() + 7);
    }
    setCurrentDateStr(d.toISOString().split('T')[0]);
  };

  const handleGoToday = () => {
    setCurrentDateStr('2026-10-21');
  };

  // Week Days array if in week view
  const weekDays = useMemo(() => {
    const start = new Date(currentDateStr);
    // Find monday of week
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(start.setDate(diff));

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  }, [currentDateStr]);

  // Filtered appointments
  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => {
      // Date filter
      if (viewMode === 'day') {
        if (apt.appointmentDate !== currentDateStr) return false;
      } else {
        if (!weekDays.includes(apt.appointmentDate)) return false;
      }

      // Modality filter
      if (selectedModality !== 'All' && apt.modality !== selectedModality) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'All' && apt.status !== selectedStatus) {
        return false;
      }

      // Search query (patient name, exam name, ID)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const match = 
          apt.patientName.toLowerCase().includes(q) ||
          apt.patientId.toLowerCase().includes(q) ||
          apt.examinationName.toLowerCase().includes(q) ||
          apt.id.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [appointments, currentDateStr, viewMode, weekDays, selectedModality, selectedStatus, searchQuery]);

  // Check In Handler
  const handleCheckIn = (aptId: string, patientName: string) => {
    const ok = checkInPatient(aptId);
    if (ok) {
      showNotification(`${patientName} has been checked in for examination.`);
    }
  };

  // Confirm Reschedule
  const handleConfirmReschedule = () => {
    if (!reschedulingApt) return;
    const ok = rescheduleAppointment(reschedulingApt.id, rescheduleDate, rescheduleTime);
    if (ok) {
      showNotification(`Appointment for ${reschedulingApt.patientName} rescheduled to ${rescheduleDate} at ${rescheduleTime}.`);
      setReschedulingApt(null);
    }
  };

  // Confirm Cancel
  const handleConfirmCancel = () => {
    if (!cancellingApt) return;
    const ok = cancelAppointment(cancellingApt.id, cancelReason);
    if (ok) {
      showNotification(`Appointment for ${cancellingApt.patientName} was cancelled.`);
      setCancellingApt(null);
      setCancelReason('');
    }
  };

  const formatDateDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Notice Banner */}
      {actionNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center justify-between shadow-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{actionNotice}</span>
          </div>
          <button onClick={() => setActionNotice(null)} className="text-emerald-700 hover:text-emerald-900 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Header & Date Navigation */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-sky-600" />
            <span>Imaging Schedule & Appointments</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage gantry allocations, patient arrivals, reschedule requests, and check-in workflows across all imaging suites.
          </p>
        </div>

        {/* View Switcher & Action */}
        <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'day' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Day View
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'week' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Week View
            </button>
          </div>

          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('create-order')}
              className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              + New Appointment
            </button>
          )}
        </div>
      </div>

      {/* Date Navigation Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Date Navigator */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevDate}
            className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
            title="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleGoToday}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Today
          </button>

          <button
            onClick={handleNextDate}
            className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
            title="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="ml-2">
            <span className="text-sm sm:text-base font-extrabold text-slate-900">
              {viewMode === 'day' 
                ? formatDateDisplay(currentDateStr) 
                : `${formatDateDisplay(weekDays[0])} — ${formatDateDisplay(weekDays[6])}`
              }
            </span>
            <span className="text-xs text-slate-400 block sm:inline sm:ml-2">
              ({filteredAppointments.length} Booked Slots)
            </span>
          </div>
        </div>

        {/* Date Picker input for quick jumping */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Jump to Date:</span>
          <input
            type="date"
            value={currentDateStr}
            onChange={e => setCurrentDateStr(e.target.value)}
            className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-medium"
          />
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Search */}
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search patient, ID, or procedure..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
        </div>

        {/* Modality Filter */}
        <div className="md:col-span-4">
          <select
            value={selectedModality}
            onChange={e => setSelectedModality(e.target.value as any)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            {MODALITY_FILTER_OPTIONS.map(m => (
              <option key={m} value={m}>{m === 'All' ? 'All Modalities' : m}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="md:col-span-4">
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            {STATUS_FILTER_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Schedule Content: Day View vs Week View */}
      {filteredAppointments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <CalendarIcon className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No appointments scheduled for this period</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try navigating to another date, changing your filters, or creating a demonstration appointment.
          </p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              onClick={handleGoToday}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Go to Today
            </button>
            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('create-order')}
                className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Create Demonstration Order
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Appointment Cards List */
        <div className="space-y-3">
          {filteredAppointments.map(apt => (
            <div
              key={apt.id}
              className={`bg-white rounded-xl border transition-all p-4 shadow-xs hover:shadow-sm ${
                apt.status === 'checked_in'
                  ? 'border-blue-300 bg-blue-50/20'
                  : apt.status === 'in_progress'
                  ? 'border-purple-300 bg-purple-50/20'
                  : apt.status === 'completed'
                  ? 'border-emerald-200 bg-slate-50/40'
                  : apt.status === 'cancelled'
                  ? 'border-slate-200 opacity-60 bg-slate-50/60'
                  : 'border-slate-200 hover:border-sky-300'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left Side: Time, Patient Info & Exam */}
                <div className="flex items-start gap-4">
                  {/* Time Badge */}
                  <div className="text-center w-24 shrink-0 bg-slate-50 border border-slate-200 p-2 rounded-xl">
                    <span className="text-xs font-extrabold text-sky-700 block">
                      {apt.appointmentTime}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {apt.durationMinutes} mins
                    </span>
                    {viewMode === 'week' && (
                      <span className="text-[10px] font-bold text-slate-600 block mt-0.5 border-t border-slate-200 pt-0.5">
                        {apt.appointmentDate}
                      </span>
                    )}
                  </div>

                  {/* Patient & Procedure Details */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-slate-900">{apt.patientName}</span>
                      <span className="text-xs font-mono text-slate-500">({apt.patientId})</span>
                      <span className="text-xs text-slate-500">• {apt.patientAge}y, {apt.patientGender}</span>
                      <ModalityBadge modality={apt.modality} />
                      <ImagingStatusBadge status={apt.status} />
                    </div>

                    <h4 className="text-sm font-bold text-slate-900">
                      {apt.examinationName}
                    </h4>

                    <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>{apt.facility}</span>
                      </span>
                      <span>•</span>
                      <span className="text-slate-700 font-medium">{apt.equipment}</span>
                      <span>•</span>
                      <span className="font-mono text-[11px] text-slate-400">Ref Order: {apt.orderId}</span>
                    </div>

                    {apt.notes && (
                      <p className="text-[11px] text-amber-700 italic pt-0.5">
                        Note: {apt.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Side: Interactive Action Buttons */}
                <div className="flex items-center gap-2 self-end lg:self-center shrink-0 flex-wrap">
                  {/* Check In Action */}
                  {apt.status === 'scheduled' && (
                    <button
                      onClick={() => handleCheckIn(apt.id, apt.patientName)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Check In</span>
                    </button>
                  )}

                  {/* View Details Action */}
                  <button
                    onClick={() => setSelectedAptDetails(apt)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  {/* Reschedule Action (Available if not completed/cancelled) */}
                  {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                    <button
                      onClick={() => {
                        setReschedulingApt(apt);
                        setRescheduleDate(apt.appointmentDate);
                        setRescheduleTime(apt.appointmentTime);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-sky-50 text-sky-700 border border-slate-200 hover:border-sky-300 transition-colors cursor-pointer"
                    >
                      <CalendarClock className="w-3.5 h-3.5" />
                      <span>Reschedule</span>
                    </button>
                  )}

                  {/* Cancel Action */}
                  {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                    <button
                      onClick={() => {
                        setCancellingApt(apt);
                        setCancelReason('');
                      }}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-rose-50 text-rose-600 border border-slate-200 hover:border-rose-200 transition-colors cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal 1: Appointment Details */}
      {selectedAptDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="font-mono text-xs text-sky-600 font-bold">
                  {selectedAptDetails.id} • Order #{selectedAptDetails.orderId}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedAptDetails.examinationName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedAptDetails(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Patient Name:</span>
                  <span className="font-bold text-slate-900">{selectedAptDetails.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Demographics:</span>
                  <span className="text-slate-800">{selectedAptDetails.patientAge} years, {selectedAptDetails.patientGender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Contact Phone:</span>
                  <span className="text-slate-800">{selectedAptDetails.patientPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Modality & Status:</span>
                  <div className="flex items-center gap-1.5">
                    <ModalityBadge modality={selectedAptDetails.modality} />
                    <ImagingStatusBadge status={selectedAptDetails.status} />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-bold text-slate-700 block">Facility & Equipment Location:</span>
                <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  {selectedAptDetails.facility} — <strong>{selectedAptDetails.equipment}</strong>
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-bold text-slate-700 block">Preparation Checklist:</span>
                <ul className="space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  {selectedAptDetails.preparationChecklist.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              {selectedAptDetails.status === 'scheduled' && (
                <button
                  onClick={() => {
                    handleCheckIn(selectedAptDetails.id, selectedAptDetails.patientName);
                    setSelectedAptDetails(null);
                  }}
                  className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Check In Patient Now
                </button>
              )}
              <button
                onClick={() => setSelectedAptDetails(null)}
                className="px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Reschedule Appointment */}
      {reschedulingApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase">Reschedule Appointment</span>
                <h3 className="text-base font-bold text-slate-900">
                  {reschedulingApt.patientName}
                </h3>
                <p className="text-xs text-slate-500">{reschedulingApt.examinationName}</p>
              </div>
              <button
                onClick={() => setReschedulingApt(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                Current Slot: <strong>{reschedulingApt.appointmentDate} at {reschedulingApt.appointmentTime}</strong>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Select New Date</label>
                <input
                  type="date"
                  value={rescheduleDate}
                  onChange={e => setRescheduleDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Select New Time Slot</label>
                <select
                  value={rescheduleTime}
                  onChange={e => setRescheduleTime(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="09:45 AM">09:45 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="11:15 AM">11:15 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setReschedulingApt(null)}
                className="px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                Dismiss
              </button>
              <button
                onClick={handleConfirmReschedule}
                className="px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Cancel Appointment */}
      {cancellingApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase">Cancel Appointment</span>
                <h3 className="text-base font-bold text-slate-900">
                  {cancellingApt.patientName}
                </h3>
                <p className="text-xs text-slate-500">{cancellingApt.examinationName}</p>
              </div>
              <button
                onClick={() => setCancellingApt(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-slate-600">
                Are you sure you want to cancel this demonstration appointment? The slot will be freed up on the schedule.
              </p>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Cancellation Reason (Optional)</label>
                <input
                  type="text"
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  placeholder="e.g., Patient requested postponement / Non-compliance with fasting prep"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setCancellingApt(null)}
                className="px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={handleConfirmCancel}
                className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Cancel Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
