import React, { useState, useMemo } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Appointment } from '../../types';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
  Building2,
  User,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  SlidersHorizontal,
  CalendarDays,
  Sparkles,
  Phone,
  FileText,
  AlertCircle,
  Layers,
  Settings2,
  ArrowRight
} from 'lucide-react';

export const DoctorCalendarView: React.FC = () => {
  const {
    appointments,
    doctorAuth,
    setSelectedAppointmentId,
    setDoctorScreen,
    rescheduleAppointment,
    cancelAppointment,
    bookAppointment,
    doctorScheduleConfig,
    updateDoctorScheduleConfig,
    showToast
  } = usePlatform();

  // Active Calendar Mode: 'month' | 'week' | 'day' | 'agenda'
  const [calendarView, setCalendarView] = useState<'month' | 'week' | 'day' | 'agenda'>('month');

  // Selected Date anchor (Default Oct 28, 2026)
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 9, 28)); // October is month 9 (0-indexed)
  const [selectedDayString, setSelectedDayString] = useState<string>('2026-10-28');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'video' | 'in-clinic'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'completed' | 'cancelled'>('all');

  // Modals State
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleSlot, setRescheduleSlot] = useState('');

  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientAge, setNewPatientAge] = useState<number>(35);
  const [newPatientGender, setNewPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [newBookingType, setNewBookingType] = useState<'video' | 'in-clinic'>('video');
  const [newBookingDate, setNewBookingDate] = useState('2026-10-28');
  const [newBookingSlot, setNewBookingSlot] = useState('02:00 PM');
  const [newBookingSymptoms, setNewBookingSymptoms] = useState('');

  // Slot Length Customization Drawer
  const [isSlotConfigModalOpen, setIsSlotConfigModalOpen] = useState(false);
  const [tempSlotDuration, setTempSlotDuration] = useState<number>(doctorScheduleConfig.slotDuration);
  const [tempVideoDuration, setTempVideoDuration] = useState<number>(doctorScheduleConfig.videoSlotDuration);
  const [tempClinicDuration, setTempClinicDuration] = useState<number>(doctorScheduleConfig.clinicSlotDuration);
  const [tempBufferDuration, setTempBufferDuration] = useState<number>(doctorScheduleConfig.bufferDuration);
  const [customInputMins, setCustomInputMins] = useState<string>(doctorScheduleConfig.slotDuration.toString());

  // Current doctor ID
  const activeDoctorId = doctorAuth.user?.id || 'doc-1';

  // Filter appointments for this doctor (or demo appointments)
  const doctorAppointments = useMemo(() => {
    return appointments.filter(a => a.doctorId === activeDoctorId || a.doctorId === 'doc-1');
  }, [appointments, activeDoctorId]);

  // Filtered by search, type, and status
  const filteredAppointments = useMemo(() => {
    return doctorAppointments.filter(a => {
      const matchType = typeFilter === 'all' || a.type === typeFilter;
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchSearch = !searchQuery ||
        a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.symptoms.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.timeSlot.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchStatus && matchSearch;
    });
  }, [doctorAppointments, typeFilter, statusFilter, searchQuery]);

  // Date helper formatting
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Navigate dates
  const handlePrev = () => {
    if (calendarView === 'month') {
      setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    } else if (calendarView === 'week') {
      const prevWeek = new Date(currentDate);
      prevWeek.setDate(prevWeek.getDate() - 7);
      setCurrentDate(prevWeek);
    } else {
      const prevDay = new Date(currentDate);
      prevDay.setDate(prevDay.getDate() - 1);
      setCurrentDate(prevDay);
      setSelectedDayString(prevDay.toISOString().split('T')[0]);
    }
  };

  const handleNext = () => {
    if (calendarView === 'month') {
      setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    } else if (calendarView === 'week') {
      const nextWeek = new Date(currentDate);
      nextWeek.setDate(nextWeek.getDate() + 7);
      setCurrentDate(nextWeek);
    } else {
      const nextDay = new Date(currentDate);
      nextDay.setDate(nextDay.getDate() + 1);
      setCurrentDate(nextDay);
      setSelectedDayString(nextDay.toISOString().split('T')[0]);
    }
  };

  const handleToday = () => {
    const today = new Date(2026, 9, 28);
    setCurrentDate(today);
    setSelectedDayString('2026-10-28');
  };

  // Generate Month Matrix
  const monthDays = useMemo(() => {
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sun
    const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

    const days = [];

    // Prev month padding
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const dateStr = `${currentMonth === 0 ? currentYear - 1 : currentYear}-${String(currentMonth === 0 ? 12 : currentMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dayNumber: d, isCurrentMonth: false, dateStr });
    }

    // Current month days
    for (let d = 1; d <= totalDaysInMonth; d++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dayNumber: d, isCurrentMonth: true, dateStr });
    }

    // Next month padding to fill complete grid of 35 or 42
    const totalSlots = days.length > 35 ? 42 : 35;
    const remaining = totalSlots - days.length;
    for (let d = 1; d <= remaining; d++) {
      const dateStr = `${currentMonth === 11 ? currentYear + 1 : currentYear}-${String(currentMonth === 11 ? 1 : currentMonth + 2).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dayNumber: d, isCurrentMonth: false, dateStr });
    }

    return days;
  }, [currentYear, currentMonth]);

  // Generate Week Days for week view
  const weekDays = useMemo(() => {
    const start = new Date(currentDate);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Monday as start
    start.setDate(diff);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const dateStr = d.toISOString().split('T')[0];
      days.push({
        dateObj: d,
        dateStr,
        dayName: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
        dayNumber: d.getDate(),
        isToday: dateStr === '2026-10-28'
      });
    }
    return days;
  }, [currentDate]);

  // Dynamically generated time intervals based on custom slot duration & buffer
  const generatedSlotsForShift = useMemo(() => {
    const slots: string[] = [];
    const step = (doctorScheduleConfig.slotDuration || 20) + (doctorScheduleConfig.bufferDuration || 0);

    // Morning: 09:00 AM to 01:00 PM (240 minutes)
    let currentMins = 9 * 60; // 540
    const morningEnd = 13 * 60; // 780
    while (currentMins + doctorScheduleConfig.slotDuration <= morningEnd) {
      const h = Math.floor(currentMins / 60);
      const m = currentMins % 60;
      const period = h >= 12 ? 'PM' : 'AM';
      const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
      slots.push(`${String(displayH).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`);
      currentMins += step;
    }

    // Evening: 03:30 PM to 07:00 PM (210 minutes)
    currentMins = 15 * 60 + 30; // 930
    const eveningEnd = 19 * 60; // 1140
    while (currentMins + doctorScheduleConfig.slotDuration <= eveningEnd) {
      const h = Math.floor(currentMins / 60);
      const m = currentMins % 60;
      const period = 'PM';
      const displayH = h > 12 ? h - 12 : h;
      slots.push(`${String(displayH).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`);
      currentMins += step;
    }

    return slots;
  }, [doctorScheduleConfig.slotDuration, doctorScheduleConfig.bufferDuration]);

  // Appointments mapping for day
  const getAppointmentsForDate = (dateStr: string) => {
    return filteredAppointments.filter(a => a.date === dateStr);
  };

  // Launch Telehealth Video Call
  const handleLaunchTelehealth = (apt: Appointment) => {
    setSelectedAppointmentId(apt.id);
    setDoctorScreen('consultation');
    showToast('info', 'Connecting Telehealth Room', `Joining video consultation with ${apt.patientName}.`);
  };

  // Open Reschedule Modal
  const handleOpenReschedule = (apt: Appointment) => {
    setSelectedAppointment(apt);
    setRescheduleDate(apt.date);
    setRescheduleSlot(apt.timeSlot);
    setIsRescheduleModalOpen(true);
  };

  const handleConfirmReschedule = () => {
    if (!selectedAppointment || !rescheduleDate || !rescheduleSlot) return;
    rescheduleAppointment(selectedAppointment.id, rescheduleDate, rescheduleSlot);
    setIsRescheduleModalOpen(false);
    setSelectedAppointment(null);
  };

  // Save customized slot durations
  const handleSaveSlotConfig = () => {
    const finalSlot = tempSlotDuration === -1 ? Math.max(5, Math.min(120, parseInt(customInputMins) || 20)) : tempSlotDuration;
    updateDoctorScheduleConfig({
      slotDuration: finalSlot,
      videoSlotDuration: tempVideoDuration,
      clinicSlotDuration: tempClinicDuration,
      bufferDuration: tempBufferDuration,
      customSlotDuration: finalSlot
    });
    setIsSlotConfigModalOpen(false);
    showToast('success', 'Appointment Length Customized', `Consultation duration updated to ${finalSlot} mins (+${tempBufferDuration}m buffer). Slot timetable regenerated.`);
  };

  // Submit quick walk-in appointment
  const handleCreateNewBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) {
      showToast('warning', 'Missing Patient Name', 'Please provide a valid patient name.');
      return;
    }

    const created = bookAppointment({
      doctorId: activeDoctorId,
      doctorName: doctorAuth.user?.name || 'Dr. Priya Sharma',
      doctorSpecialty: doctorAuth.user?.specialty || 'Cardiology',
      doctorAvatar: doctorAuth.user?.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      patientId: `pat-${Date.now()}`,
      patientName: newPatientName.trim(),
      patientAge: newPatientAge,
      patientGender: newPatientGender,
      patientRelation: 'Self',
      date: newBookingDate,
      timeSlot: newBookingSlot,
      type: newBookingType,
      status: 'confirmed',
      fee: newBookingType === 'video' ? 850 : 1000,
      paymentStatus: 'paid',
      paymentMethod: 'In-Clinic Cash / UPI Desk',
      symptoms: newBookingSymptoms.trim() || 'General follow-up examination'
    });

    setIsNewBookingModalOpen(false);
    setNewPatientName('');
    setNewBookingSymptoms('');
    showToast('success', 'Consultation Scheduled', `Booked ${created.patientName} for ${newBookingDate} at ${newBookingSlot}.`);
  };

  // Counts for KPIs
  const todayCount = getAppointmentsForDate('2026-10-28').length;
  const monthCount = doctorAppointments.filter(a => a.date.startsWith('2026-10')).length;
  const videoCount = doctorAppointments.filter(a => a.type === 'video').length;
  const clinicCount = doctorAppointments.filter(a => a.type === 'in-clinic').length;

  return (
    <div className="space-y-6">

      {/* TOP HEADER: TITLE, ACTIONS & CUSTOM SLOT LENGTH BADGE */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200">
                <CalendarDays className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                    Doctor Appointment Calendar
                  </h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Live Telehealth &amp; OPD
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {doctorAuth.user?.name || 'Dr. Priya Sharma'} &bull; {doctorAuth.user?.specialty || 'Cardiology Specialist'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Slot Customization & New Booking Controls */}
          <div className="flex items-center gap-2.5 flex-wrap">
            
            {/* Slot Duration Pill Button */}
            <button
              onClick={() => setIsSlotConfigModalOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition-all shadow-2xs cursor-pointer"
              title="Click to customize consultation slot duration & buffer intervals"
            >
              <Clock className="w-4 h-4 text-indigo-600" />
              <div className="text-left">
                <span className="block text-[10px] text-indigo-500 font-medium uppercase leading-none">Slot Length</span>
                <span className="font-extrabold">{doctorScheduleConfig.slotDuration} mins {doctorScheduleConfig.bufferDuration > 0 ? `(+${doctorScheduleConfig.bufferDuration}m buffer)` : ''}</span>
              </div>
              <Settings2 className="w-3.5 h-3.5 text-indigo-400 ml-1" />
            </button>

            {/* Quick Walk-in / Slot Schedule Button */}
            <button
              onClick={() => setIsNewBookingModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Book Walk-in / Slot</span>
            </button>
          </div>

        </div>

        {/* METRICS STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 mt-4 border-t border-slate-100 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Today's Patients</span>
            <span className="text-lg font-black text-slate-900">{todayCount}</span>
            <span className="text-[10px] text-emerald-600 font-semibold ml-1.5">● Oct 28 Active</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Monthly Total</span>
            <span className="text-lg font-black text-sky-700">{monthCount}</span>
            <span className="text-[10px] text-slate-500 ml-1.5">in October</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Consultation Modes</span>
            <span className="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
              <span className="text-sky-700">{videoCount} Video</span>
              <span>•</span>
              <span className="text-teal-700">{clinicCount} OPD</span>
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Slots Generated / Day</span>
            <span className="text-lg font-black text-indigo-700">{generatedSlotsForShift.length}</span>
            <span className="text-[10px] text-slate-500 ml-1.5">capacity</span>
          </div>
        </div>
      </div>

      {/* CALENDAR TOOLBAR & VIEW SWITCHER */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        
        {/* Left: Navigation Buttons & Date Display */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-lg hover:bg-white text-slate-700 hover:shadow-2xs transition-colors cursor-pointer"
              title="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-2.5 py-1 text-xs font-bold text-slate-800 hover:bg-white rounded-lg transition-colors cursor-pointer"
            >
              Today
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-lg hover:bg-white text-slate-700 hover:shadow-2xs transition-colors cursor-pointer"
              title="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-sm font-extrabold text-slate-900 ml-1">
            {calendarView === 'month' && `${monthNames[currentMonth]} ${currentYear}`}
            {calendarView === 'week' && `Week of ${weekDays[0].dayName} ${weekDays[0].dayNumber} - ${weekDays[6].dayName} ${weekDays[6].dayNumber}, ${currentYear}`}
            {(calendarView === 'day' || calendarView === 'agenda') && `${new Date(selectedDayString).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}`}
          </span>
        </div>

        {/* Center: Search & Mode Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search patient, symptoms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs w-44 sm:w-56 focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
          >
            <option value="all">All Modes</option>
            <option value="video">Video Only</option>
            <option value="in-clinic">In-Clinic Only</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Right: View Mode Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-2xl self-start md:self-auto">
          {(['month', 'week', 'day', 'agenda'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setCalendarView(view)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                calendarView === view
                  ? 'bg-white text-sky-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {view}
            </button>
          ))}
        </div>

      </div>

      {/* ======================================================== */}
      {/* 1. MONTH VIEW */}
      {/* ======================================================== */}
      {calendarView === 'month' && (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-card space-y-3">
          
          {/* Day of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center font-bold text-[11px] text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Month Days Matrix */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {monthDays.map((item, idx) => {
              const dayAppointments = getAppointmentsForDate(item.dateStr);
              const isToday = item.dateStr === '2026-10-28';
              const isSelected = item.dateStr === selectedDayString;

              return (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedDayString(item.dateStr);
                    // switch to day view on double click or click
                  }}
                  className={`min-h-[90px] sm:min-h-[115px] p-2 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer group ${
                    isToday
                      ? 'border-sky-500 bg-sky-50/40 ring-2 ring-sky-500/20 shadow-xs'
                      : isSelected
                      ? 'border-indigo-400 bg-indigo-50/30'
                      : item.isCurrentMonth
                      ? 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                      : 'border-slate-100 bg-slate-50/40 opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isToday
                        ? 'bg-sky-600 text-white'
                        : isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-700'
                    }`}>
                      {item.dayNumber}
                    </span>

                    {dayAppointments.length > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600">
                        {dayAppointments.length}
                      </span>
                    )}
                  </div>

                  {/* Appointment Micro-Cards in Cell */}
                  <div className="space-y-1 mt-1 flex-1 overflow-hidden">
                    {dayAppointments.slice(0, 2).map((apt) => (
                      <div
                        key={apt.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAppointment(apt);
                        }}
                        className={`px-1.5 py-1 rounded-lg text-[10px] font-bold truncate flex items-center gap-1 shadow-2xs transition-transform hover:scale-[1.02] ${
                          apt.type === 'video'
                            ? 'bg-sky-100/90 text-sky-900 border border-sky-200'
                            : 'bg-teal-100/90 text-teal-900 border border-teal-200'
                        }`}
                        title={`${apt.timeSlot} - ${apt.patientName} (${apt.type === 'video' ? 'Video' : 'Clinic OPD'})`}
                      >
                        {apt.type === 'video' ? <Video className="w-2.5 h-2.5 text-sky-700 flex-shrink-0" /> : <Building2 className="w-2.5 h-2.5 text-teal-700 flex-shrink-0" />}
                        <span className="truncate">{apt.timeSlot.split(' ')[0]} {apt.patientName.split(' ')[0]}</span>
                      </div>
                    ))}

                    {dayAppointments.length > 2 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDayString(item.dateStr);
                          setCalendarView('day');
                        }}
                        className="text-[9px] font-bold text-sky-700 hover:underline block text-center w-full"
                      >
                        +{dayAppointments.length - 2} more
                      </button>
                    )}
                  </div>

                  {/* Quick Jump to Day view link */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex justify-end pt-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDayString(item.dateStr);
                        setCalendarView('day');
                      }}
                      className="text-[9px] font-bold text-slate-500 hover:text-sky-600 flex items-center gap-0.5"
                    >
                      <span>Day</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* 2. WEEK VIEW */}
      {/* ======================================================== */}
      {calendarView === 'week' && (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-card space-y-4 overflow-x-auto">
          
          <div className="min-w-[760px]">
            {/* Week Header Days */}
            <div className="grid grid-cols-7 gap-2 pb-3 border-b border-slate-100">
              {weekDays.map((wd) => {
                const dayApts = getAppointmentsForDate(wd.dateStr);
                return (
                  <div
                    key={wd.dateStr}
                    onClick={() => {
                      setSelectedDayString(wd.dateStr);
                      setCalendarView('day');
                    }}
                    className={`p-2.5 rounded-2xl text-center border cursor-pointer transition-all ${
                      wd.isToday
                        ? 'border-sky-500 bg-sky-50/70 text-sky-950 font-black'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{wd.dayName}</span>
                    <span className="text-base font-extrabold block">{wd.dayNumber}</span>
                    <span className="text-[10px] font-bold text-slate-500 mt-0.5 inline-block">
                      {dayApts.length} {dayApts.length === 1 ? 'patient' : 'patients'}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Generated Time Slot Columns */}
            <div className="grid grid-cols-7 gap-2 pt-3">
              {weekDays.map((wd) => {
                const dayApts = getAppointmentsForDate(wd.dateStr);
                return (
                  <div key={wd.dateStr} className="space-y-2">
                    {dayApts.length === 0 ? (
                      <div className="p-4 rounded-2xl bg-slate-50/60 border border-dashed border-slate-200 text-center text-slate-400 text-xs py-10">
                        <span className="block text-[11px]">No bookings</span>
                        <button
                          onClick={() => {
                            setNewBookingDate(wd.dateStr);
                            setIsNewBookingModalOpen(true);
                          }}
                          className="mt-2 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-sky-700 hover:bg-sky-50"
                        >
                          + Open Slot
                        </button>
                      </div>
                    ) : (
                      dayApts.map((apt) => (
                        <div
                          key={apt.id}
                          onClick={() => setSelectedAppointment(apt)}
                          className={`p-2.5 rounded-2xl border text-xs shadow-2xs space-y-1.5 cursor-pointer transition-transform hover:scale-[1.02] ${
                            apt.type === 'video'
                              ? 'bg-sky-50/80 border-sky-200'
                              : 'bg-teal-50/80 border-teal-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-slate-900 text-[11px] flex items-center gap-1">
                              {apt.type === 'video' ? <Video className="w-3 h-3 text-sky-600" /> : <Building2 className="w-3 h-3 text-teal-600" />}
                              {apt.timeSlot}
                            </span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase ${
                              apt.status === 'confirmed' ? 'bg-sky-100 text-sky-700' : 'bg-slate-200 text-slate-700'
                            }`}>
                              {apt.status}
                            </span>
                          </div>

                          <div className="font-bold text-slate-800 truncate text-[11px]">
                            {apt.patientName}
                          </div>

                          <p className="text-[10px] text-slate-500 line-clamp-1">
                            {apt.symptoms}
                          </p>

                          <div className="pt-1 flex items-center justify-between border-t border-slate-200/50 text-[10px]">
                            <span className="font-bold text-slate-600">₹{apt.fee}</span>
                            <span className="text-sky-700 font-bold hover:underline">Inspect →</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* 3. DAY VIEW (DYNAMICALLY BUILT WITH CUSTOMIZABLE SLOT LENGTH) */}
      {/* ======================================================== */}
      {calendarView === 'day' && (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-card space-y-5">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  Daily Timetable for {new Date(selectedDayString).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </h3>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {doctorScheduleConfig.slotDuration} min intervals
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Slots automatically spaced with {doctorScheduleConfig.bufferDuration}m buffer intervals for seamless patient intake
              </p>
            </div>

            <button
              onClick={() => {
                setNewBookingDate(selectedDayString);
                setIsNewBookingModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Schedule Walk-in / Slot</span>
            </button>
          </div>

          {/* Time Slots Grid Breakdown */}
          <div className="space-y-2.5">
            {generatedSlotsForShift.map((slot) => {
              const matchedApt = getAppointmentsForDate(selectedDayString).find(a => a.timeSlot === slot || a.timeSlot.startsWith(slot.split(' ')[0]));

              return (
                <div
                  key={slot}
                  className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                    matchedApt
                      ? matchedApt.type === 'video'
                        ? 'bg-sky-50/70 border-sky-200 shadow-2xs'
                        : 'bg-teal-50/70 border-teal-200 shadow-2xs'
                      : 'bg-slate-50/50 border-slate-200/70 hover:bg-slate-50'
                  }`}
                >
                  {/* Left: Time Slot & Duration Tag */}
                  <div className="flex items-center gap-3 sm:w-56">
                    <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-800 text-xs shadow-2xs">
                      <Clock className="w-4 h-4 text-slate-500" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm">{slot}</span>
                      <span className="block text-[10px] text-slate-400 font-medium">
                        {doctorScheduleConfig.slotDuration} mins {doctorScheduleConfig.bufferDuration > 0 ? `(+${doctorScheduleConfig.bufferDuration}m buffer)` : ''}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Patient or Available */}
                  <div className="flex-1">
                    {matchedApt ? (
                      <div className="flex items-center gap-3">
                        <img
                          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120"
                          alt={matchedApt.patientName}
                          className="w-9 h-9 rounded-xl object-cover border border-slate-200"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-slate-900 text-xs">{matchedApt.patientName}</h4>
                            <span className="text-[10px] text-slate-500 font-semibold">({matchedApt.patientAge}y, {matchedApt.patientGender})</span>
                            <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full uppercase ${
                              matchedApt.type === 'video' ? 'bg-sky-100 text-sky-800' : 'bg-teal-100 text-teal-800'
                            }`}>
                              {matchedApt.type === 'video' ? 'Video Telehealth' : 'In-Clinic OPD'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                            <strong>Chief Complaint:</strong> {matchedApt.symptoms}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="font-medium text-slate-500">Available Consultation Slot</span>
                      </div>
                    )}
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 sm:justify-end">
                    {matchedApt ? (
                      <>
                        {matchedApt.type === 'video' && matchedApt.status === 'confirmed' && (
                          <button
                            onClick={() => handleLaunchTelehealth(matchedApt)}
                            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-white" />
                            <span>Start Call</span>
                          </button>
                        )}

                        <button
                          onClick={() => setSelectedAppointment(matchedApt)}
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer"
                        >
                          View Details
                        </button>

                        <button
                          onClick={() => handleOpenReschedule(matchedApt)}
                          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-white border border-transparent hover:border-slate-200 cursor-pointer"
                          title="Reschedule Appointment"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          setNewBookingDate(selectedDayString);
                          setNewBookingSlot(slot);
                          setIsNewBookingModalOpen(true);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-sky-50 hover:text-sky-700 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
                      >
                        + Book Slot
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* 4. AGENDA / LIST VIEW */}
      {/* ======================================================== */}
      {calendarView === 'agenda' && (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Upcoming Consultations Queue</h3>
              <p className="text-xs text-slate-500">Sorted chronologically across active calendar shifts</p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              {filteredAppointments.length} Bookings
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredAppointments.map((apt) => (
              <div
                key={apt.id}
                onClick={() => setSelectedAppointment(apt)}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs hover:bg-slate-50/70 p-2.5 rounded-2xl transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex flex-col items-center justify-center font-bold text-slate-800 text-center flex-shrink-0">
                    <span className="text-[10px] uppercase text-sky-700">{new Date(apt.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                    <span className="text-sm font-black">{new Date(apt.date).getDate()}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-slate-900 text-sm">{apt.patientName}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full uppercase ${
                        apt.type === 'video' ? 'bg-sky-100 text-sky-800' : 'bg-teal-100 text-teal-800'
                      }`}>
                        {apt.type === 'video' ? 'Video Telehealth' : 'In-Clinic OPD'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold">
                        {apt.timeSlot}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{apt.symptoms}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:justify-end">
                  {apt.type === 'video' && apt.status === 'confirmed' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLaunchTelehealth(apt);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Start Video</span>
                    </button>
                  )}
                  <span className="text-slate-400 font-mono font-bold">₹{apt.fee}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 1: APPOINTMENT DETAILS DOSSIER */}
      {/* ======================================================== */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 space-y-4 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="font-mono text-xs font-bold text-slate-400 uppercase">{selectedAppointment.id}</span>
                <h3 className="text-lg font-black text-slate-900">{selectedAppointment.patientName}</h3>
                <p className="text-xs text-slate-500">
                  {selectedAppointment.patientAge} Yrs &bull; {selectedAppointment.patientGender} &bull; Relation: {selectedAppointment.patientRelation}
                </p>
              </div>

              <button
                onClick={() => setSelectedAppointment(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Date &amp; Slot</span>
                <span className="font-extrabold text-slate-900">{selectedAppointment.date}</span>
                <span className="block text-sky-700 font-bold font-mono">{selectedAppointment.timeSlot} ({doctorScheduleConfig.slotDuration}m)</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Consultation Mode</span>
                <span className="font-extrabold text-slate-900 capitalize">{selectedAppointment.type}</span>
                <span className="block text-emerald-700 font-bold">Fee: ₹{selectedAppointment.fee} (Paid)</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Reported Symptoms</span>
              <p className="text-slate-800 font-medium leading-relaxed">{selectedAppointment.symptoms}</p>
            </div>

            {selectedAppointment.notes && (
              <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 text-xs space-y-1">
                <span className="text-[10px] font-bold text-sky-700 uppercase block">Clinical Notes</span>
                <p className="text-slate-700 leading-relaxed">{selectedAppointment.notes}</p>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
              <button
                onClick={() => {
                  cancelAppointment(selectedAppointment.id);
                  setSelectedAppointment(null);
                  showToast('warning', 'Appointment Cancelled', 'Patient slot released & auto-refund initiated.');
                }}
                className="px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
              >
                Cancel Slot
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    handleOpenReschedule(selectedAppointment);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Reschedule
                </button>

                {selectedAppointment.type === 'video' && selectedAppointment.status === 'confirmed' && (
                  <button
                    onClick={() => {
                      handleLaunchTelehealth(selectedAppointment);
                    }}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Launch Telehealth</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: RESCHEDULE APPOINTMENT */}
      {/* ======================================================== */}
      {isRescheduleModalOpen && selectedAppointment && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setIsRescheduleModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-4 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Reschedule Consultation</h3>
                <p className="text-xs text-slate-500">Pick a new date and generated slot for {selectedAppointment.patientName}</p>
              </div>
              <button onClick={() => setIsRescheduleModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">New Date</label>
                <input
                  type="date"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">New Time Slot ({doctorScheduleConfig.slotDuration}m intervals)</label>
                <select
                  value={rescheduleSlot}
                  onChange={(e) => setRescheduleSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                >
                  {generatedSlotsForShift.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
              <button
                onClick={() => setIsRescheduleModalOpen(false)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReschedule}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: QUICK WALK-IN / SLOT BOOKING */}
      {/* ======================================================== */}
      {isNewBookingModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setIsNewBookingModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-4 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Schedule Patient Consultation</h3>
                <p className="text-xs text-slate-500">Book in-clinic walk-in or manual video slot</p>
              </div>
              <button onClick={() => setIsNewBookingModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewBooking} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Patient Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Verma"
                  value={newPatientName}
                  onChange={(e) => setNewPatientName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={newPatientAge}
                    onChange={(e) => setNewPatientAge(parseInt(e.target.value) || 30)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Gender</label>
                  <select
                    value={newPatientGender}
                    onChange={(e) => setNewPatientGender(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newBookingDate}
                    onChange={(e) => setNewBookingDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Time Slot ({doctorScheduleConfig.slotDuration}m)</label>
                  <select
                    value={newBookingSlot}
                    onChange={(e) => setNewBookingSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    {generatedSlotsForShift.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Consultation Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewBookingType('video')}
                    className={`py-2 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                      newBookingType === 'video'
                        ? 'border-sky-500 bg-sky-50 text-sky-800'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Video (₹850)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewBookingType('in-clinic')}
                    className={`py-2 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                      newBookingType === 'in-clinic'
                        ? 'border-teal-500 bg-teal-50 text-teal-800'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>In-Clinic (₹1000)</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Chief Symptoms / Reason</label>
                <input
                  type="text"
                  placeholder="e.g. Chest discomfort, post-op review"
                  value={newBookingSymptoms}
                  onChange={(e) => setNewBookingSymptoms(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewBookingModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-md shadow-sky-600/20"
                >
                  Schedule Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: CUSTOMIZABLE APPOINTMENT LENGTH CONFIGURATION */}
      {/* ======================================================== */}
      {isSlotConfigModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsSlotConfigModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 space-y-5 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Customizable Appointment Length</h3>
                  <p className="text-xs text-slate-500">Configure consultation durations and buffer intervals</p>
                </div>
              </div>

              <button onClick={() => setIsSlotConfigModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Presets & Custom Duration Input */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1.5 uppercase text-[11px] tracking-wider">
                  Default Consultation Slot Duration
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {[10, 15, 20, 30, 45, 60].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => {
                        setTempSlotDuration(mins);
                        setCustomInputMins(mins.toString());
                      }}
                      className={`py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                        tempSlotDuration === mins
                          ? 'border-indigo-600 bg-indigo-600 text-white shadow-2xs'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Minutes Input */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">Custom Duration (Minutes)</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={5}
                      max={120}
                      step={5}
                      value={customInputMins}
                      onChange={(e) => {
                        setCustomInputMins(e.target.value);
                        setTempSlotDuration(-1); // indicator for custom
                      }}
                      className="w-20 px-2 py-1 text-center font-bold text-sm bg-white border border-slate-300 rounded-lg"
                    />
                    <span className="font-semibold text-slate-500">mins</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500">
                  Allows custom slot lengths like 25 mins, 40 mins, or 50 mins tailored to specialized cardiology workflows.
                </p>
              </div>

              {/* Separate Durations by Consultation Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-1.5">
                  <span className="font-bold text-sky-900 flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-sky-700" />
                    <span>Telehealth Video Length</span>
                  </span>
                  <select
                    value={tempVideoDuration}
                    onChange={(e) => setTempVideoDuration(parseInt(e.target.value))}
                    className="w-full px-2 py-1.5 rounded-xl border border-sky-200 bg-white font-semibold text-xs text-sky-900"
                  >
                    <option value={10}>10 mins (Brief review)</option>
                    <option value={15}>15 mins (Standard Telehealth)</option>
                    <option value={20}>20 mins (Comprehensive)</option>
                    <option value={30}>30 mins (In-depth)</option>
                  </select>
                </div>

                <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-1.5">
                  <span className="font-bold text-teal-900 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-teal-700" />
                    <span>In-Clinic OPD Length</span>
                  </span>
                  <select
                    value={tempClinicDuration}
                    onChange={(e) => setTempClinicDuration(parseInt(e.target.value))}
                    className="w-full px-2 py-1.5 rounded-xl border border-teal-200 bg-white font-semibold text-xs text-teal-900"
                  >
                    <option value={20}>20 mins (Follow-up)</option>
                    <option value={30}>30 mins (Standard Clinical)</option>
                    <option value={45}>45 mins (Specialized Exam)</option>
                    <option value={60}>60 mins (Full Workup)</option>
                  </select>
                </div>
              </div>

              {/* Buffer Interval Between Patients */}
              <div>
                <label className="block font-bold text-slate-700 mb-1 uppercase text-[11px] tracking-wider">
                  Rest / Note-Taking Buffer Interval
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 5, 10, 15].map((buf) => (
                    <button
                      key={buf}
                      type="button"
                      onClick={() => setTempBufferDuration(buf)}
                      className={`py-1.5 rounded-xl font-bold border text-xs transition-all ${
                        tempBufferDuration === buf
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {buf === 0 ? 'No Buffer' : `+${buf}m Break`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Slot Generation Preview */}
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-[11px] space-y-1">
                <div className="flex items-center justify-between font-bold text-indigo-950">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Shift Capacity Simulation</span>
                  </span>
                  <span>
                    ~{Math.floor(240 / ((tempSlotDuration === -1 ? parseInt(customInputMins) || 20 : tempSlotDuration) + tempBufferDuration))} morning slots
                  </span>
                </div>
                <p className="text-indigo-800">
                  With {(tempSlotDuration === -1 ? parseInt(customInputMins) || 20 : tempSlotDuration)} mins per patient and a {tempBufferDuration}m rest buffer, each 4-hour morning shift accommodates up to {Math.floor(240 / ((tempSlotDuration === -1 ? parseInt(customInputMins) || 20 : tempSlotDuration) + tempBufferDuration))} consultations without burnout.
                </p>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsSlotConfigModalOpen(false)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSlotConfig}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 cursor-pointer"
              >
                Save &amp; Apply Schedule
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

