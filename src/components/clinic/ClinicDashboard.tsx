import React from 'react';
import {
  Users,
  Stethoscope,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  Receipt,
  Layers,
  PlusCircle,
  FileText,
  Pill,
  FlaskConical,
  Store,
  ChevronRight,
  ShieldCheck,
  Building,
  Bell,
  ArrowUpRight,
  DollarSign
} from 'lucide-react';
import {
  ClinicBranch,
  ClinicDoctor,
  ClinicPatient,
  ClinicAppointment,
  ClinicInvoice,
  ClinicNotification,
  ClinicScreen,
  ClinicProfile
} from '../../types/clinic';

interface ClinicDashboardProps {
  selectedBranchId?: string;
  activeBranchFilter?: string;
  profile?: ClinicProfile;
  branches: ClinicBranch[];
  doctors: ClinicDoctor[];
  patients: ClinicPatient[];
  appointments: ClinicAppointment[];
  invoices: ClinicInvoice[];
  notifications: ClinicNotification[];
  onNavigate: (screen: ClinicScreen) => void;
  onOpenBookAppointmentModal?: () => void;
  onOpenRegisterPatientModal?: () => void;
  onOpenAddDoctorModal?: () => void;
  onOpenCreatePrescriptionModal?: () => void;
  onOpenCreateInvoiceModal?: () => void;
  onOpenPharmacyReferralModal?: () => void;
  onOpenLabReferralModal?: () => void;
  onSelectAppointment?: (apt: ClinicAppointment) => void;
}

export const ClinicDashboard: React.FC<ClinicDashboardProps> = ({
  selectedBranchId,
  activeBranchFilter,
  profile,
  branches,
  doctors,
  patients,
  appointments,
  invoices,
  notifications,
  onNavigate,
  onOpenBookAppointmentModal,
  onOpenRegisterPatientModal,
  onOpenAddDoctorModal,
  onOpenCreatePrescriptionModal,
  onOpenCreateInvoiceModal,
  onOpenPharmacyReferralModal,
  onOpenLabReferralModal,
  onSelectAppointment
}) => {
  const currentBranchId = activeBranchFilter || selectedBranchId || 'all';

  // Filter by selected branch if not 'all'
  const filteredAppointments = currentBranchId === 'all'
    ? appointments
    : appointments.filter(a => a.branchId === currentBranchId);

  const filteredDoctors = currentBranchId === 'all'
    ? doctors
    : doctors.filter(d => d.assignedBranchIds.includes(currentBranchId));

  const filteredInvoices = currentBranchId === 'all'
    ? invoices
    : invoices.filter(inv => inv.branchId === currentBranchId);

  // Calculations
  const todayAppointments = filteredAppointments.filter(a => a.date === '2026-10-26');
  const completedCount = filteredAppointments.filter(a => a.status === 'Completed').length;
  const pendingCount = filteredAppointments.filter(a => a.status === 'Scheduled' || a.status === 'Confirmed' || a.status === 'Checked In').length;
  const cancelledCount = filteredAppointments.filter(a => a.status === 'Cancelled' || a.status === 'No Show').length;

  const todayRevenue = todayAppointments
    .filter(a => a.paymentStatus === 'Paid')
    .reduce((sum, a) => sum + a.fee, 0) + 18500; // includes day procedures & pharmacy

  const pendingInvoicesCount = filteredInvoices.filter(i => i.paymentStatus === 'Unpaid' || i.paymentStatus === 'Partially Paid' || i.paymentStatus === 'Overdue').length;
  const activeBranchesCount = branches.filter(b => b.status === 'Active').length;

  const activeBranchName = currentBranchId === 'all'
    ? `All ${branches.length} Clinic Branches`
    : branches.find(b => b.id === currentBranchId)?.name || 'Selected Branch';

  return (
    <div className="space-y-6">
      
      {/* Top Banner with Active Branch context and Quick Sync Status */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 text-slate-900 shadow-card border border-slate-200/80 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200 uppercase tracking-wider">
                Clinic Operations
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live OPD Queue Active
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              CarePlus Clinic Operations Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Currently viewing: <strong className="text-slate-900 underline">{activeBranchName}</strong>. Real-time patient queues, multi-specialist doctor availability, and electronic clinical billing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onOpenBookAppointmentModal ? onOpenBookAppointmentModal() : onNavigate('appointments')}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
            <button
              onClick={() => onOpenRegisterPatientModal ? onOpenRegisterPatientModal() : onNavigate('patients')}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Users className="w-4 h-4 text-slate-500" />
              <span>Register Patient</span>
            </button>
          </div>
        </div>
      </div>

      {/* 9 Summary Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        
        {/* Total Doctors */}
        <div 
          onClick={() => onNavigate('doctors')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Total Doctors</span>
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Stethoscope className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{filteredDoctors.length}</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <span>● All Certified & Active</span>
          </p>
        </div>

        {/* Total Patients */}
        <div 
          onClick={() => onNavigate('patients')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Registered Patients</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{patients.length}</p>
          <p className="text-[11px] text-sky-600 font-semibold mt-1">
            +3 registered today
          </p>
        </div>

        {/* Today's Appointments */}
        <div 
          onClick={() => onNavigate('appointments')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Today's Appointments</span>
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{todayAppointments.length}</p>
          <p className="text-[11px] text-amber-600 font-semibold mt-1">
            {todayAppointments.filter(a => a.status === 'In Consultation' || a.status === 'Checked In').length} in clinic now
          </p>
        </div>

        {/* Completed Appointments */}
        <div 
          onClick={() => onNavigate('appointments')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Completed</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{completedCount}</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">
            94% on-time consultation rate
          </p>
        </div>

        {/* Pending Appointments */}
        <div 
          onClick={() => onNavigate('appointments')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Pending / Scheduled</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{pendingCount}</p>
          <p className="text-[11px] text-slate-500 mt-1">
            Across next slots
          </p>
        </div>

        {/* Cancelled */}
        <div 
          onClick={() => onNavigate('appointments')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Cancelled / No-Show</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{cancelledCount}</p>
          <p className="text-[11px] text-slate-500 mt-1">Low 3.1% friction rate</p>
        </div>

        {/* Today's Estimated Revenue */}
        <div 
          onClick={() => onNavigate('billing')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Today's Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">₹{todayRevenue.toLocaleString()}</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">
            +18.4% vs last week
          </p>
        </div>

        {/* Pending Invoices */}
        <div 
          onClick={() => onNavigate('billing')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Pending Invoices</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{pendingInvoicesCount}</p>
          <p className="text-[11px] text-amber-600 font-semibold mt-1">
            Awaiting desk or insurance clearance
          </p>
        </div>

        {/* Active Branches */}
        <div 
          onClick={() => onNavigate('branches')}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all cursor-pointer group col-span-2 sm:col-span-1"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold text-slate-600 truncate">Active Branches</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">{activeBranchesCount}</p>
          <p className="text-[11px] text-teal-700 font-semibold mt-1">
            BKC, Andheri W, Powai
          </p>
        </div>

      </div>

      {/* Quick-Action Bar */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Instant Operational Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          <button
            onClick={() => onOpenRegisterPatientModal ? onOpenRegisterPatientModal() : onNavigate('patients')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Register Patient</span>
          </button>

          <button
            onClick={() => onOpenBookAppointmentModal ? onOpenBookAppointmentModal() : onNavigate('appointments')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Book Slot</span>
          </button>

          <button
            onClick={() => onOpenAddDoctorModal ? onOpenAddDoctorModal() : onNavigate('doctors')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Stethoscope className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Add Doctor</span>
          </button>

          <button
            onClick={() => onOpenCreatePrescriptionModal ? onOpenCreatePrescriptionModal() : onNavigate('prescriptions')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Pill className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Create e-Rx</span>
          </button>

          <button
            onClick={() => onOpenCreateInvoiceModal ? onOpenCreateInvoiceModal() : onNavigate('billing')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Receipt className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">Generate Bill</span>
          </button>

          <button
            onClick={() => onOpenPharmacyReferralModal ? onOpenPharmacyReferralModal() : onNavigate('pharmacy-referrals')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Store className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Pharmacy Order</span>
          </button>

          <button
            onClick={() => onOpenLabReferralModal ? onOpenLabReferralModal() : onNavigate('lab-referrals')}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <FlaskConical className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Order Lab Test</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Today's Schedule + Doctor Availability & Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols): Live Today's Appointment Schedule */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h2 className="text-base font-bold text-slate-900">Today's Appointment Schedule</h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showing active consultations for {activeBranchName} (26 October 2026)
                </p>
              </div>

              <button
                onClick={() => onNavigate('appointments')}
                className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Queue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Appointment Rows */}
            <div className="divide-y divide-slate-100 mt-2">
              {todayAppointments.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  No appointments booked for this specific branch today.
                </div>
              ) : (
                todayAppointments.map(apt => (
                  <div
                    key={apt.id}
                    onClick={() => onSelectAppointment ? onSelectAppointment(apt) : onNavigate('appointments')}
                    className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-50/70 p-2.5 rounded-2xl transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {apt.patientName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-slate-900">{apt.patientName}</h4>
                          <span className="text-[10px] font-mono text-slate-400">({apt.patientId})</span>
                        </div>
                        <p className="text-[11px] text-sky-700 font-medium">
                          {apt.doctorName} • {apt.specialty}
                        </p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{apt.timeSlot}</span>
                          <span>•</span>
                          <span className="truncate">{apt.branchName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        apt.status === 'In Consultation'
                          ? 'bg-sky-50 text-sky-700 border-sky-200 animate-pulse'
                          : apt.status === 'Checked In'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : apt.status === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : apt.status === 'Completed'
                          ? 'bg-slate-100 text-slate-700 border-slate-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {apt.status}
                      </span>
                      <span className="text-xs font-bold text-slate-900">₹{apt.fee}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Showing {todayAppointments.length} today consultations</span>
              <button
                onClick={onOpenBookAppointmentModal}
                className="font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer"
              >
                <span>+ Book New Patient</span>
              </button>
            </div>
          </div>

          {/* Revenue Breakdown & Visual Progress */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Revenue & Consultation Modality Breakdown
              </h3>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                T+1 Bank Settlement Live
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[11px] text-slate-500">Clinical OPD Consultations</span>
                <p className="text-lg font-bold text-slate-900">₹24,800</p>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-sky-600 h-1.5 rounded-full" style={{ width: '68%' }} />
                </div>
                <span className="text-[10px] text-slate-400">68% of daily share</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[11px] text-slate-500">Diagnostic Tests & ECG</span>
                <p className="text-lg font-bold text-slate-900">₹11,400</p>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-teal-600 h-1.5 rounded-full" style={{ width: '22%' }} />
                </div>
                <span className="text-[10px] text-slate-400">22% of daily share</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[11px] text-slate-500">Day Care & Minor OT</span>
                <p className="text-lg font-bold text-slate-900">₹6,600</p>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '10%' }} />
                </div>
                <span className="text-[10px] text-slate-400">10% of daily share</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Doctor Availability + Recent Notifications Ticker */}
        <div className="space-y-6">
          
          {/* Doctor Roster Availability */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Doctor Roster Availability
              </h3>
              <button
                onClick={() => onNavigate('doctors')}
                className="text-xs font-bold text-sky-600 hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3 mt-3">
              {filteredDoctors.map(doc => (
                <div key={doc.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-9 h-9 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{doc.name}</h4>
                      <p className="text-[10px] text-sky-700 truncate">{doc.specialty}</p>
                      <p className="text-[9px] text-slate-400">{doc.workingHours}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                    doc.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Operations Notifications */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-sky-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Recent Alerts & Audits
                </h3>
              </div>
              <button
                onClick={() => onNavigate('notifications')}
                className="text-xs font-bold text-sky-600 hover:underline"
              >
                All
              </button>
            </div>

            <div className="space-y-2.5 mt-3">
              {notifications.slice(0, 4).map(notif => (
                <div key={notif.id} className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 truncate pr-1">{notif.title}</span>
                    <span className="text-[10px] text-slate-400 flex-shrink-0">{notif.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-600">{notif.message}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
