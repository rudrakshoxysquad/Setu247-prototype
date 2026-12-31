import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Users, 
  Calendar, 
  Video, 
  Building2, 
  DollarSign, 
  Star, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  Play,
  CalendarDays,
  SlidersHorizontal, 
  ShieldCheck, 
  FileText 
} from 'lucide-react';

export const DoctorDashboard: React.FC = () => {
  const { 
    appointments, 
    setSelectedAppointmentId, 
    setDoctorScreen,
    doctorScheduleConfig,
    showToast 
  } = usePlatform();

  // Find appointments relevant to Dr. Priya Sharma (or all demo appointments)
  const todayAppointments = appointments.filter(a => a.date === '2026-10-28' || a.date === '2026-10-15');
  const waitingPatient = todayAppointments.find(a => a.status === 'confirmed');


  return (
    <div className="space-y-6">

      {/* Calendar & Customizable Slot Length Quick Action Bar */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-700 to-indigo-800 rounded-3xl p-5 text-white shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-white/20 backdrop-blur-xs">
              <CalendarDays className="w-5 h-5 text-white" />
            </span>
            <h2 className="text-base sm:text-lg font-black tracking-tight">Interactive Appointment Calendar Active</h2>
          </div>
          <p className="text-xs text-sky-100 max-w-xl">
            View full month, week, and day consultation schedules. Current slot length configured to <strong>{doctorScheduleConfig.slotDuration} minutes</strong> (+{doctorScheduleConfig.bufferDuration}m rest buffer).
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
          <button
            onClick={() => setDoctorScreen('schedule')}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Configure Slot Durations & Buffers"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize Slot Length</span>
          </button>

          <button
            onClick={() => setDoctorScreen('calendar')}
            className="px-4 py-2 rounded-xl bg-white hover:bg-sky-50 text-sky-800 font-extrabold text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
          >
            <CalendarDays className="w-3.5 h-3.5 text-sky-600" />
            <span>Open Full Calendar →</span>
          </button>
        </div>
      </div>
      
      {/* Top Welcome & KPI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Today's Consultations</span>
            <span className="p-1.5 rounded-lg bg-sky-50 text-sky-600">
              <Calendar className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {todayAppointments.length} <span className="text-xs font-normal text-slate-400">booked</span>
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 mt-1 font-semibold">
            <span>● 1 Patient Ready in Waiting Room</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Telehealth vs Clinic</span>
            <span className="p-1.5 rounded-lg bg-tealbrand-50 text-tealbrand-600">
              <Video className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            75% <span className="text-xs font-normal text-slate-400">Video</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-1">High-def audio & e-Rx integrated</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Today's Earnings</span>
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">₹5,100</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Direct T+1 Bank Settlement</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Satisfaction Score</span>
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
              <Star className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">4.92 / 5.0</p>
          <p className="text-[11px] text-slate-500 mt-1">Based on 342 verified reviews</p>
        </div>

      </div>

      {/* Live Patient Queue & Immediate Consultation Trigger */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-base font-bold text-slate-900">Today's Active Patient Queue</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Select any patient to start consultation room, view medical history, or issue prescriptions.
            </p>
          </div>
          <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            Current Slot: 03:30 PM - 04:15 PM
          </span>
        </div>

        {/* Queue Items */}
        <div className="divide-y divide-slate-100 mt-2">
          {todayAppointments.map((apt) => (
            <div
              key={apt.id}
              className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/70 p-3 rounded-2xl transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm">
                    {apt.patientName.charAt(0)}
                  </div>
                  {apt.status === 'confirmed' && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{apt.patientName}</h3>
                    <span className="text-[11px] font-semibold text-slate-500">
                      ({apt.patientAge}y, {apt.patientGender})
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.2 rounded-md bg-slate-100 text-slate-600">
                      {apt.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mt-0.5">
                    <strong>Chief Complaint:</strong> {apt.symptoms || 'General cardiovascular checkup'}
                  </p>

                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {apt.timeSlot}
                    </span>
                    <span>•</span>
                    <span className="text-emerald-600 font-semibold">Payment Confirmed (₹{apt.fee})</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                {apt.status === 'confirmed' ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedAppointmentId(apt.id);
                        setDoctorScreen('consultation');
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs transition-all cursor-pointer"
                      title="View Basic Medical Info & Request Consent"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                      <span>Medical Info</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedAppointmentId(apt.id);
                        setDoctorScreen('consultation');
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Start Consultation</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                      Completed
                    </span>
                    <button
                      onClick={() => {
                        setSelectedAppointmentId(apt.id);
                        setDoctorScreen('consultation');
                      }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                    >
                      View Notes
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clinical Schedule & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Availability Schedule Overview */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Weekly Slot Schedule
            </h3>
            <button
              onClick={() => setDoctorScreen('schedule')}
              className="text-xs font-bold text-sky-600 hover:underline"
            >
              Edit Availability
            </button>
          </div>
          
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-50">
              <span className="font-semibold text-slate-700">Monday - Friday</span>
              <span className="text-slate-600">09:00 AM - 01:00 PM (In-Clinic) & 03:00 PM - 07:00 PM (Telehealth)</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-50">
              <span className="font-semibold text-slate-700">Saturday</span>
              <span className="text-slate-600">10:00 AM - 02:00 PM (Apollo Heart Institute)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="font-semibold text-slate-700">Sunday</span>
              <span className="text-rose-600 font-semibold">Off / Emergency on-call only</span>
            </div>
          </div>
        </div>

        {/* Affiliation & Verified Status */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Credential & Affiliation Status
            </h3>
            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Physician
            </span>
          </div>

          <div className="mt-3 space-y-2 text-xs text-slate-600">
            <p><strong>Medical Registration:</strong> MCI-2010-89421 (National Medical Commission)</p>
            <p><strong>Primary Facility:</strong> Apollo Heart & Vascular Institute</p>
            <p><strong>Connected Labs:</strong> Metropolis Diagnostic Hub, Apollo Diagnostics</p>
          </div>
        </div>

      </div>

    </div>
  );
};
