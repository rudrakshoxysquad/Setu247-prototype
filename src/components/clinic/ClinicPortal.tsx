import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  ClinicScreen,
  ClinicProfile,
  ClinicBranch,
  ClinicDoctor,
  ClinicPatient,
  ClinicAppointment,
  ClinicPrescription,
  ClinicInvoice,
  ClinicPharmacyReferral,
  ClinicLabReferral,
  ClinicNotification,
  AppointmentStatus,
  PharmacyReferralStatus,
  LabReferralStatus,
  ClinicSlotConfig
} from '../../types/clinic';
import {
  INITIAL_CLINIC_PROFILE,
  INITIAL_CLINIC_BRANCHES,
  INITIAL_CLINIC_DOCTORS,
  INITIAL_CLINIC_PATIENTS,
  INITIAL_CLINIC_APPOINTMENTS,
  INITIAL_CLINIC_PRESCRIPTIONS,
  INITIAL_CLINIC_INVOICES,
  INITIAL_CLINIC_PHARMACY_REFERRALS,
  INITIAL_CLINIC_LAB_REFERRALS,
  INITIAL_CLINIC_NOTIFICATIONS,
  DEFAULT_CLINIC_SLOT_CONFIG
} from '../../mock/clinicMockData';

// Subcomponents
import { ClinicAuth } from './ClinicAuth';
import { ClinicDashboard } from './ClinicDashboard';
import { ClinicProfileView } from './ClinicProfileView';
import { ClinicBranchManager } from './ClinicBranchManager';
import { ClinicDoctorManager } from './ClinicDoctorManager';
import { ClinicPatientManager } from './ClinicPatientManager';
import { ClinicAppointmentManager } from './ClinicAppointmentManager';
import { ClinicCalendarView } from './ClinicCalendarView';
import { ClinicPrescriptionManager } from './ClinicPrescriptionManager';
import { ClinicBillingManager } from './ClinicBillingManager';
import { ClinicPharmacyReferrals } from './ClinicPharmacyReferrals';
import { ClinicLabReferrals } from './ClinicLabReferrals';
import { ClinicNotificationCenter } from './ClinicNotificationCenter';
import { ClinicSettingsView } from './ClinicSettingsView';
import { UserSupportCenter } from '../support/UserSupportCenter';

// Icons
import {
  LayoutDashboard,
  Building2,
  GitBranch,
  Stethoscope,
  Users,
  CalendarCheck,
  Calendar,
  FileText,
  Receipt,
  Pill,
  FlaskConical,
  Bell,
  Settings,
  LogOut,
  Building,
  ChevronDown,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  RotateCcw,
  LifeBuoy
} from 'lucide-react';

export const ClinicPortal: React.FC = () => {
  const { clinicAuth, logoutClinic, setRole, tickets } = usePlatform();

  // Navigation Screen State
  const [activeScreen, setActiveScreen] = useState<ClinicScreen>('dashboard');
  const [pendingQuickAction, setPendingQuickAction] = useState<string | null>(null);

  const navigateToScreen = (screen: ClinicScreen, quickAction?: string) => {
    setPendingQuickAction(quickAction || null);
    setActiveScreen(screen);
  };

  // Global Active Branch Filter ('all' or branch id like 'b1', 'b2', 'b3')
  const [activeBranchFilter, setActiveBranchFilter] = useState<string>('all');

  // Master Clinic State (Preserved in session memory)
  const [clinicProfile, setClinicProfile] = useState<ClinicProfile>(INITIAL_CLINIC_PROFILE);
  const [branches, setBranches] = useState<ClinicBranch[]>(INITIAL_CLINIC_BRANCHES);
  const [doctors, setDoctors] = useState<ClinicDoctor[]>(INITIAL_CLINIC_DOCTORS);
  const [patients, setPatients] = useState<ClinicPatient[]>(INITIAL_CLINIC_PATIENTS);
  const [appointments, setAppointments] = useState<ClinicAppointment[]>(INITIAL_CLINIC_APPOINTMENTS);
  const [prescriptions, setPrescriptions] = useState<ClinicPrescription[]>(INITIAL_CLINIC_PRESCRIPTIONS);
  const [invoices, setInvoices] = useState<ClinicInvoice[]>(INITIAL_CLINIC_INVOICES);
  const [pharmacyReferrals, setPharmacyReferrals] = useState<ClinicPharmacyReferral[]>(INITIAL_CLINIC_PHARMACY_REFERRALS);
  const [labReferrals, setLabReferrals] = useState<ClinicLabReferral[]>(INITIAL_CLINIC_LAB_REFERRALS);
  const [notifications, setNotifications] = useState<ClinicNotification[]>(INITIAL_CLINIC_NOTIFICATIONS);
  const [clinicSlotConfig, setClinicSlotConfig] = useState<ClinicSlotConfig>(DEFAULT_CLINIC_SLOT_CONFIG);

  // If user is not authenticated in clinic portal, show Login & Registration
  if (!clinicAuth.isAuthenticated) {
    return <ClinicAuth />;
  }

  // Reset demo state handler
  const handleResetDemoData = () => {
    setClinicProfile(INITIAL_CLINIC_PROFILE);
    setBranches(INITIAL_CLINIC_BRANCHES);
    setDoctors(INITIAL_CLINIC_DOCTORS);
    setPatients(INITIAL_CLINIC_PATIENTS);
    setAppointments(INITIAL_CLINIC_APPOINTMENTS);
    setPrescriptions(INITIAL_CLINIC_PRESCRIPTIONS);
    setInvoices(INITIAL_CLINIC_INVOICES);
    setPharmacyReferrals(INITIAL_CLINIC_PHARMACY_REFERRALS);
    setLabReferrals(INITIAL_CLINIC_LAB_REFERRALS);
    setNotifications(INITIAL_CLINIC_NOTIFICATIONS);
    setActiveBranchFilter('all');
    setClinicSlotConfig(DEFAULT_CLINIC_SLOT_CONFIG);
  };

  const handleUpdateSlotConfig = (newConfig: ClinicSlotConfig) => {
    setClinicSlotConfig(newConfig);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        type: 'system',
        title: 'Schedule Slots Reconfigured',
        message: `Slot duration adjusted to ${newConfig.defaultSlotDuration} mins with ${newConfig.bufferDuration}m buffer across clinic shifts.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'calendar'
      },
      ...prev
    ]);
  };

  // State mutation handlers
  const handleAddBranch = (branch: ClinicBranch) => {
    setBranches([...branches, branch]);
    // Add operational notification
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'system',
        title: 'New Branch Provisioned',
        message: `${branch.name} (${branch.code}) has been registered with ${branch.assignedDoctorIds.length} assigned doctors.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'branches'
      },
      ...notifications
    ]);
  };

  const handleEditBranch = (updated: ClinicBranch) => {
    setBranches(branches.map(b => b.id === updated.id ? updated : b));
  };

  const handleAddDoctor = (doctor: ClinicDoctor) => {
    setDoctors([...doctors, doctor]);
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'appointment',
        title: 'Doctor Onboarded to Roster',
        message: `${doctor.name} (${doctor.specialty}) is now active across assigned branches.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'doctors'
      },
      ...notifications
    ]);
  };

  const handleEditDoctor = (updated: ClinicDoctor) => {
    setDoctors(doctors.map(d => d.id === updated.id ? updated : d));
  };

  const handleToggleDoctorStatus = (doctorId: string) => {
    setDoctors(doctors.map(d => {
      if (d.id === doctorId) {
        return {
          ...d,
          status: d.status === 'Active' ? 'On Leave' : 'Active'
        };
      }
      return d;
    }));
  };

  const handleRegisterPatient = (patient: ClinicPatient) => {
    setPatients([patient, ...patients]);
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'patient',
        title: 'New Patient Registered',
        message: `${patient.name} (${patient.id}) added to outpatient directory.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'patients'
      },
      ...notifications
    ]);
  };

  const handleUpdatePatient = (updated: ClinicPatient) => {
    setPatients(patients.map(p => p.id === updated.id ? updated : p));
  };

  const handleBookAppointment = (appointment: ClinicAppointment) => {
    setAppointments([appointment, ...appointments]);
    // update doctor appointment count
    setDoctors(doctors.map(d => d.id === appointment.doctorId ? { ...d, appointmentCount: d.appointmentCount + 1 } : d));
    // update branch appointment count
    setBranches(branches.map(b => b.id === appointment.branchId ? { ...b, appointmentCount: b.appointmentCount + 1 } : b));
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'appointment',
        title: 'Appointment Booked',
        message: `Consultation confirmed for ${appointment.patientName} with ${appointment.doctorName} at ${appointment.timeSlot}.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'appointments'
      },
      ...notifications
    ]);
  };

  const handleUpdateAppointmentStatus = (appointmentId: string, status: AppointmentStatus) => {
    setAppointments(appointments.map(a => a.id === appointmentId ? { ...a, status } : a));
  };

  const handleRescheduleAppointment = (appointmentId: string, date: string, time: string, branchId?: string) => {
    setAppointments(appointments.map(a => a.id === appointmentId ? { ...a, date, timeSlot: time, ...(branchId ? { branchId } : {}), status: 'Confirmed' } : a));
  };

  const handleReassignDoctor = (appointmentId: string, doctorId: string, doctorName: string, specialty?: string) => {
    setAppointments(appointments.map(a => a.id === appointmentId ? { ...a, doctorId, doctorName, ...(specialty ? { specialty } : {}) } : a));
  };

  const handleAddPrescription = (rx: ClinicPrescription) => {
    setPrescriptions([rx, ...prescriptions]);
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'referral',
        title: 'e-Prescription Issued',
        message: `Prescription ${rx.id} issued by ${rx.doctorName} for ${rx.patientName}.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'prescriptions'
      },
      ...notifications
    ]);
  };

  const handleAddInvoice = (invoice: ClinicInvoice) => {
    setInvoices([invoice, ...invoices]);
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'invoice',
        title: 'Invoice Generated',
        message: `Invoice ${invoice.invoiceNumber} for ₹${invoice.totalAmount} billed to ${invoice.patientName}.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'billing'
      },
      ...notifications
    ]);
  };

  const handleUpdateInvoiceStatus = (invoiceId: string, status: 'Paid' | 'Unpaid' | 'Partially Paid' | 'Overdue', amountPaid?: number) => {
    setInvoices(invoices.map(inv => {
      if (inv.id === invoiceId) {
        const paid = amountPaid !== undefined ? amountPaid : (status === 'Paid' ? inv.totalAmount : inv.amountPaid);
        return {
          ...inv,
          paymentStatus: status,
          amountPaid: paid,
          balanceDue: Math.max(0, inv.totalAmount - paid)
        };
      }
      return inv;
    }));
  };

  const handleAddPharmacyReferral = (ref: ClinicPharmacyReferral) => {
    setPharmacyReferrals([ref, ...pharmacyReferrals]);
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'referral',
        title: 'Pharmacy Referral Dispatched',
        message: `e-Rx order forwarded to ${ref.pharmacyName} for ${ref.patientName}.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'pharmacy-referrals'
      },
      ...notifications
    ]);
  };

  const handleUpdatePharmacyStatus = (id: string, status: PharmacyReferralStatus) => {
    setPharmacyReferrals(pharmacyReferrals.map(r => r.id === id ? { ...r, status } : r));
  };

  const handleAddLabReferral = (ref: ClinicLabReferral) => {
    setLabReferrals([ref, ...labReferrals]);
    setNotifications([
      {
        id: `notif-${Date.now()}`,
        type: 'referral',
        title: 'Diagnostic Requisition Sent',
        message: `${ref.testNames.length} tests ordered with ${ref.labName} for ${ref.patientName}.`,
        timestamp: 'Just now',
        isRead: false,
        targetScreen: 'lab-referrals'
      },
      ...notifications
    ]);
  };

  const handleUpdateLabStatus = (id: string, status: LabReferralStatus) => {
    setLabReferrals(labReferrals.map(r => r.id === id ? { ...r, status } : r));
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  // Nav Items definition (14 items as requested)
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const clinicOpenTicketsCount = tickets.filter(t => t.userRole === 'clinic' && t.status !== 'Resolved' && t.status !== 'Closed').length;

  const navItems = [
    { id: 'dashboard' as const, name: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'profile' as const, name: 'Clinic Profile', icon: Building2, badge: 'NABH', badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    { id: 'branches' as const, name: 'Branch Management', icon: GitBranch, badge: `${branches.length} Centers`, badgeColor: 'bg-sky-50 text-sky-700 border border-sky-200' },
    { id: 'doctors' as const, name: 'Doctor Management', icon: Stethoscope, badge: doctors.length, badgeColor: 'bg-indigo-50 text-indigo-700 border border-indigo-200' },
    { id: 'patients' as const, name: 'Patient Management', icon: Users, badge: patients.length, badgeColor: 'bg-slate-100 text-slate-700 border border-slate-200' },
    { id: 'appointments' as const, name: 'Appointment Management', icon: CalendarCheck, badge: appointments.length, badgeColor: 'bg-sky-50 text-sky-700 border border-sky-200' },
    { id: 'calendar' as const, name: 'Calendar Schedule', icon: Calendar, badge: null },
    { id: 'prescriptions' as const, name: 'Prescription Management', icon: FileText, badge: prescriptions.length, badgeColor: 'bg-slate-100 text-slate-700 border border-slate-200' },
    { id: 'billing' as const, name: 'Billing & Invoices', icon: Receipt, badge: invoices.length, badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    { id: 'pharmacy-referrals' as const, name: 'Pharmacy Referrals', icon: Pill, badge: pharmacyReferrals.length, badgeColor: 'bg-teal-50 text-teal-700 border border-teal-200' },
    { id: 'lab-referrals' as const, name: 'Lab & Diagnostics', icon: FlaskConical, badge: labReferrals.length, badgeColor: 'bg-purple-50 text-purple-700 border border-purple-200' },
    { id: 'notifications' as const, name: 'Notifications', icon: Bell, badge: unreadCount > 0 ? unreadCount : null, badgeColor: 'bg-rose-50 text-rose-700 border border-rose-200' },
    { id: 'support' as const, name: 'Support & Helpdesk', icon: LifeBuoy, badge: clinicOpenTicketsCount > 0 ? clinicOpenTicketsCount : null, badgeColor: 'bg-sky-50 text-sky-700 border border-sky-200' },
    { id: 'settings' as const, name: 'Settings & Compliance', icon: Settings, badge: null },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row w-full font-sans">

      {/* Clinic Clean Light Hospital Palette Sidebar */}
      <aside className="w-full md:w-72 md:min-w-[280px] md:max-w-[280px] bg-white text-slate-700 p-3 sm:p-5 flex flex-col justify-between flex-shrink-0 border-b md:border-b-0 md:border-r border-slate-200/90 shadow-sm md:sticky md:top-16 md:h-[calc(100vh-64px)] md:self-start md:overflow-y-auto no-scrollbar">
        <div className="space-y-3 sm:space-y-5">

          {/* Clinic Brand & User Info Pill */}
          <div className="p-3 sm:p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-sky-600" />
                <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wider">
                  Clinic Management
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Network Online" />
                <button
                  onClick={logoutClinic}
                  className="md:hidden p-1 text-slate-400 hover:text-rose-600 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs font-bold text-slate-900 mt-1.5 truncate">
              {clinicProfile.name}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] text-sky-700 font-semibold bg-sky-100 px-1.5 py-0.5 rounded border border-sky-200">
                {clinicProfile.verificationStatus}
              </span>
              <span className="text-[10px] text-slate-500 truncate">
                {branches.length} Branches • {doctors.length} Doctors
              </span>
            </div>
          </div>

          {/* Nav Items Navigation */}
          <nav className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  id={`clinic-nav-${item.id}`}
                  onClick={() => navigateToScreen(item.id)}
                  className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${isActive
                      ? 'bg-sky-600 text-white shadow-xs font-bold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                    }`}
                >
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {item.badge !== null && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ml-1 flex-shrink-0 ${item.badgeColor || 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Action: Logout & Quick Reset */}
        <div className="pt-3 mt-3 border-t border-slate-100 hidden md:block space-y-1.5">
          <button
            onClick={logoutClinic}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200 transition-colors"
          >
            <LogOut className="w-4 h-4 text-slate-500" />
            <span>Logout / Exit Demo</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">

        {/* Global Multi-Branch & Quick Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Active Organization Branch
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  {activeBranchFilter === 'all'
                    ? 'All Clinics (Organization View)'
                    : branches.find(b => b.id === activeBranchFilter)?.name || 'Selected Branch'}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  {activeBranchFilter === 'all' ? `${branches.length} active centers` : 'Single branch mode'}
                </span>
              </div>
            </div>
          </div>

          {/* Branch Switcher Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium whitespace-nowrap hidden lg:inline">
              Filter Branch:
            </span>
            <select
              value={activeBranchFilter}
              onChange={(e) => setActiveBranchFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
            >
              <option value="all">🏢 All Clinics ({branches.length} Branches)</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>
                  📍 {b.name} ({b.code})
                </option>
              ))}
            </select>

            <button
              onClick={() => navigateToScreen('notifications')}
              className="relative p-2 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-xl border border-slate-200 transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Screen Routing */}
        {activeScreen === 'dashboard' && (
          <ClinicDashboard
            profile={clinicProfile}
            branches={branches}
            doctors={doctors}
            patients={patients}
            appointments={appointments}
            invoices={invoices}
            notifications={notifications}
            activeBranchFilter={activeBranchFilter}
            onNavigate={(screen) => navigateToScreen(screen)}
            onOpenRegisterPatientModal={() => navigateToScreen('patients', 'register-patient')}
            onOpenBookAppointmentModal={() => navigateToScreen('appointments', 'book-appointment')}
            onOpenAddDoctorModal={() => navigateToScreen('doctors', 'add-doctor')}
            onOpenCreatePrescriptionModal={() => navigateToScreen('prescriptions', 'create-prescription')}
            onOpenCreateInvoiceModal={() => navigateToScreen('billing', 'create-invoice')}
            onOpenPharmacyReferralModal={() => navigateToScreen('pharmacy-referrals', 'pharmacy-referral')}
            onOpenLabReferralModal={() => navigateToScreen('lab-referrals', 'lab-referral')}
          />
        )}

        {activeScreen === 'profile' && (
          <ClinicProfileView
            profile={clinicProfile}
            branches={branches}
            branchesCount={branches.length}
            doctorsCount={doctors.length}
            onUpdateProfile={(updated) => setClinicProfile(updated)}
          />
        )}

        {activeScreen === 'branches' && (
          <ClinicBranchManager
            branches={branches}
            doctors={doctors}
            activeBranchFilter={activeBranchFilter}
            onSelectBranchFilter={(id: string) => setActiveBranchFilter(id)}
            onAddBranch={handleAddBranch}
            onEditBranch={handleEditBranch}
          />
        )}

        {activeScreen === 'doctors' && (
          <ClinicDoctorManager
            doctors={doctors}
            branches={branches}
            appointments={appointments}
            activeBranchFilter={activeBranchFilter}
            autoOpenAddModal={pendingQuickAction === 'add-doctor'}
            onAddDoctor={handleAddDoctor}
            onEditDoctor={handleEditDoctor}
            onToggleStatus={handleToggleDoctorStatus}
          />
        )}

        {activeScreen === 'patients' && (
          <ClinicPatientManager
            patients={patients}
            doctors={doctors}
            branches={branches}
            appointments={appointments}
            prescriptions={prescriptions}
            invoices={invoices}
            autoOpenRegisterModal={pendingQuickAction === 'register-patient'}
            onRegisterPatient={handleRegisterPatient}
            onUpdatePatient={handleUpdatePatient}
            onBookAppointmentForPatient={() => navigateToScreen('appointments')}
          />
        )}

        {activeScreen === 'appointments' && (
          <ClinicAppointmentManager
            appointments={appointments}
            patients={patients}
            doctors={doctors}
            branches={branches}
            activeBranchFilter={activeBranchFilter}
            slotConfig={clinicSlotConfig}
            autoOpenBookModal={pendingQuickAction === 'book-appointment'}
            onBookAppointment={handleBookAppointment}
            onUpdateStatus={handleUpdateAppointmentStatus}
            onReschedule={handleRescheduleAppointment}
            onReassignDoctor={handleReassignDoctor}
          />
        )}

        {activeScreen === 'calendar' && (
          <ClinicCalendarView
            appointments={appointments}
            doctors={doctors}
            branches={branches}
            activeBranchFilter={activeBranchFilter}
            slotConfig={clinicSlotConfig}
            onUpdateSlotConfig={handleUpdateSlotConfig}
            onBookFromSlot={(date: string, time: string, doctorId?: string, branchId?: string) => {
              navigateToScreen('appointments', 'book-appointment');
            }}
          />
        )}

        {activeScreen === 'prescriptions' && (
          <ClinicPrescriptionManager
            prescriptions={prescriptions}
            patients={patients}
            doctors={doctors}
            branches={branches}
            activeBranchFilter={activeBranchFilter}
            autoOpenCreateModal={pendingQuickAction === 'create-prescription'}
            onAddPrescription={handleAddPrescription}
          />
        )}

        {activeScreen === 'billing' && (
          <ClinicBillingManager
            invoices={invoices}
            branches={branches}
            patients={patients}
            doctors={doctors}
            activeBranchFilter={activeBranchFilter}
            autoOpenCreateModal={pendingQuickAction === 'create-invoice'}
            onAddInvoice={handleAddInvoice}
            onUpdateInvoiceStatus={handleUpdateInvoiceStatus}
          />
        )}

        {activeScreen === 'pharmacy-referrals' && (
          <ClinicPharmacyReferrals
            referrals={pharmacyReferrals}
            prescriptions={prescriptions}
            patients={patients}
            doctors={doctors}
            branches={branches}
            activeBranchFilter={activeBranchFilter}
            autoOpenCreateModal={pendingQuickAction === 'pharmacy-referral'}
            onAddReferral={handleAddPharmacyReferral}
            onUpdateStatus={handleUpdatePharmacyStatus}
          />
        )}

        {activeScreen === 'lab-referrals' && (
          <ClinicLabReferrals
            referrals={labReferrals}
            patients={patients}
            doctors={doctors}
            branches={branches}
            activeBranchFilter={activeBranchFilter}
            autoOpenCreateModal={pendingQuickAction === 'lab-referral'}
            onAddReferral={handleAddLabReferral}
            onUpdateStatus={handleUpdateLabStatus}
          />
        )}

        {activeScreen === 'notifications' && (
          <ClinicNotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkNotificationRead}
            onMarkAllAsRead={handleMarkAllNotificationsRead}
            onNavigateToScreen={(scr) => navigateToScreen(scr)}
          />
        )}

        {activeScreen === 'support' && (
          <UserSupportCenter
            userRole="clinic"
            clinicBranchName={branches.find(b => b.id === activeBranchFilter)?.name || 'Central Clinic Hub'}
          />
        )}

        {activeScreen === 'settings' && (
          <ClinicSettingsView
            onResetDemoData={handleResetDemoData}
            slotConfig={clinicSlotConfig}
            onUpdateSlotConfig={handleUpdateSlotConfig}
            branches={branches}
            doctors={doctors}
          />
        )}

      </main>
    </div>
  );
};
