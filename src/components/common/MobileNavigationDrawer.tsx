import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { usePlatform } from '../../context/PlatformContext';
import {
  X,
  Search,
  ChevronDown,
  ChevronRight,
  Activity,
  User,
  Stethoscope,
  Building2,
  FlaskConical,
  Scan,
  Pill,
  Droplet,
  Siren,
  HeartPulse,
  HeartHandshake,
  ShieldAlert,
  RotateCcw,
  Info,
  CheckCircle2,
  Lock,
  LogOut,
  LogIn,
  Home,
  Video,
  FileText,
  CreditCard,
  ShieldCheck,
  Calendar,
  Layers,
  Award,
  Sparkles,
  Package,
  Truck,
  PlusCircle,
  Clock,
  Compass,
  AlertTriangle,
  Navigation,
  Building,
  Users,
  Bell,
  Settings,
  Store,
  Headphones,
  BookOpen
} from 'lucide-react';
import { UserRole, PatientScreen, DoctorScreen, AdminScreen } from '../../types';

interface MobileNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGuide: () => void;
}

export const MobileNavigationDrawer: React.FC<MobileNavigationDrawerProps> = ({
  isOpen,
  onClose,
  onOpenGuide
}) => {
  const {
    role,
    setRole,
    patientScreen,
    setPatientScreen,
    doctorScreen,
    setDoctorScreen,
    adminScreen,
    setAdminScreen,
    patientAuth,
    doctorAuth,
    adminAuth,
    clinicAuth,
    logoutPatient,
    logoutDoctor,
    logoutAdmin,
    loginPatient,
    loginDoctor,
    loginAdmin,
    resetAllDemoData,
    showToast,
    doctorRewardPoints
  } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    clinical: true,
    diagnostics: true,
    emergency: true,
    supplies: false,
    admin: false
  });

  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({
    [role]: true
  });

  // Lock background body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Automatically expand the active role's accordion
      setExpandedRoles(prev => ({ ...prev, [role]: true }));
    } else {
      document.body.style.overflow = '';
      setSearchQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, role]);

  // Handle Escape key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSection = (sectionKey: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const toggleRoleExpand = (roleKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedRoles(prev => ({
      ...prev,
      [roleKey]: !prev[roleKey]
    }));
  };

  const handleSelectRole = (newRole: UserRole, targetScreen?: string) => {
    setRole(newRole);
    if (newRole === 'patient' && targetScreen) {
      setPatientScreen(targetScreen as PatientScreen);
    } else if (newRole === 'doctor' && targetScreen) {
      setDoctorScreen(targetScreen as DoctorScreen);
    } else if (newRole === 'admin' && targetScreen) {
      setAdminScreen(targetScreen as AdminScreen);
    }
    onClose();
    showToast('info', 'Switched Portal', `Opened ${getRoleName(newRole)}`);
  };

  const getRoleName = (r: UserRole): string => {
    switch (r) {
      case 'patient': return 'User App';
      case 'doctor': return 'Doctor Portal';
      case 'hospital': return 'Hospital Interface';
      case 'laboratory': return 'Clinical Laboratory';
      case 'radiology': return 'Diagnostic Imaging';
      case 'pharmacy': return 'Pharmacy Portal';
      case 'bloodbank': return 'Blood Bank Depot';
      case 'ambulance': return 'Ambulance Service';
      case 'paramedic': return 'Paramedic Care';
      case 'equipment': return 'Equipment Hub';
      case 'admin': return 'Super Admin';
      case 'support': return 'Dedicated Support Interface';
      default: return 'Portal';
    }
  };

  // Groups and items structure
  const navigationGroups = [
    {
      id: 'clinical',
      title: 'Clinical & Inpatient Care',
      items: [
        {
          id: 'patient' as UserRole,
          name: 'User App / Patient Care',
          icon: User,
          color: 'from-sky-500 to-teal-500',
          textColor: 'text-sky-700',
          bgColor: 'bg-sky-50',
          borderColor: 'border-sky-200',
          badge: patientAuth.isAuthenticated ? 'Logged In' : 'Logged Out',
          badgeColor: patientAuth.isAuthenticated ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600',
          subItems: [
            { id: 'home', label: 'Patient Home & Directory', icon: Home },
            { id: 'doctors', label: 'Find & Consult Doctors', icon: Stethoscope },
            { id: 'telehealth', label: 'Telehealth Video Consultation', icon: Video },
            { id: 'lab-radiology', label: 'Diagnostic Lab & Imaging', icon: FlaskConical },
            { id: 'pharmacy', label: 'Order Medicines & Cart', icon: Pill },
            { id: 'emergency', label: 'Emergency SOS & Ambulance', icon: Siren },
            { id: 'blood-bank', label: 'Blood Requisitions & Needs', icon: Droplet },
            { id: 'paramedical', label: 'Paramedical Home Nursing', icon: HeartPulse },
            { id: 'clinics', label: 'Hospitals & Medical Centers', icon: Building2 },
            { id: 'records', label: 'My Health Records & ABHA', icon: FileText },
            { id: 'payments', label: 'Payments & Billing History', icon: CreditCard },
            { id: 'insurance', label: 'Health Insurance Policies', icon: ShieldCheck },
            { id: 'referrals', label: 'Referral Rewards & Cashbacks', icon: Award },
            { id: 'share-settings', label: 'ABDM Consent Data Sharing', icon: ShieldAlert },
          ]
        },
        {
          id: 'doctor' as UserRole,
          name: 'Doctor Clinical Portal',
          icon: Stethoscope,
          color: 'from-sky-600 to-indigo-600',
          textColor: 'text-sky-800',
          bgColor: 'bg-sky-50',
          borderColor: 'border-sky-200',
          badge: doctorAuth.isAuthenticated ? 'NMC Verified' : 'Logged Out',
          badgeColor: doctorAuth.isAuthenticated ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600',
          subItems: [
            { id: 'dashboard', label: 'Patient Queue & Clinical Vitals', icon: Activity },
            { id: 'consultation', label: 'Telehealth Consultation Room', icon: Video },
            { id: 'pharmacy-referrals', label: 'Pharmacy Referrals & Rewards', icon: Building2 },
            { id: 'schedule', label: 'OPD Availability & Slot Manager', icon: Calendar },
            { id: 'earnings', label: 'Financial Earnings & Payouts', icon: CreditCard },
          ]
        },
        {
          id: 'clinic' as UserRole,
          name: 'Clinic Portal / Polyclinic Network',
          icon: Building,
          color: 'from-sky-600 to-teal-600',
          textColor: 'text-sky-800',
          bgColor: 'bg-sky-50',
          borderColor: 'border-sky-200',
          badge: clinicAuth.isAuthenticated ? 'Multi-Branch Active' : 'Demo Auth',
          badgeColor: 'bg-emerald-100 text-emerald-800',
          subItems: [
            { id: 'dashboard', label: 'Clinic Operations & KPI Dashboard', icon: Activity },
            { id: 'profile', label: 'Clinic Profile & Specializations', icon: Building },
            { id: 'branches', label: 'Multi-Branch Network (3 Centers)', icon: Layers },
            { id: 'doctors', label: 'Doctor Roster & Multi-Branch Allocations', icon: Stethoscope },
            { id: 'patients', label: 'Patient Management & Registration', icon: Users },
            { id: 'appointments', label: 'Centralized Appointment Queue', icon: Calendar },
            { id: 'calendar', label: 'Multi-Doctor Schedule Calendar', icon: Calendar },
            { id: 'prescriptions', label: 'E-Prescription Management', icon: Pill },
            { id: 'billing', label: 'Billing, Invoices & Revenue', icon: CreditCard },
            { id: 'pharmacy-referrals', label: 'Pharmacy Partner Referrals', icon: Store },
            { id: 'lab-referrals', label: 'Laboratory Diagnostic Referrals', icon: FlaskConical },
            { id: 'notifications', label: 'Operational Alert Center', icon: Bell },
            { id: 'settings', label: 'Clinic Settings & ABDM Governance', icon: Settings }
          ]
        },
        {
          id: 'hospital' as UserRole,
          name: 'Hospital EHR Interface',
          icon: Building2,
          color: 'from-teal-600 to-cyan-600',
          textColor: 'text-teal-800',
          bgColor: 'bg-teal-50',
          borderColor: 'border-teal-200',
          badge: 'NABH Certified',
          badgeColor: 'bg-teal-100 text-teal-800',
          subItems: [
            { id: 'dashboard', label: 'Hospital Operational Dashboard', icon: Activity },
            { id: 'verify-otp', label: 'Patient Consent OTP Verification', icon: Lock },
            { id: 'patient-ehr', label: 'Comprehensive EHR Patient Dossier', icon: FileText },
            { id: 'lab-directory', label: 'Hospital Diagnostic Lab Results', icon: FlaskConical },
            { id: 'prescriptions-dir', label: 'Clinical Inpatient Prescriptions', icon: Pill },
            { id: 'timeline', label: 'Longitudinal Medical Timeline', icon: Clock },
            { id: 'add-record', label: 'Add Diagnosis / Inpatient Record', icon: PlusCircle },
          ]
        }
      ]
    },
    {
      id: 'diagnostics',
      title: 'Diagnostics & Imaging',
      items: [
        {
          id: 'laboratory' as UserRole,
          name: 'Clinical Laboratory Suite',
          icon: FlaskConical,
          color: 'from-purple-600 to-indigo-600',
          textColor: 'text-purple-800',
          bgColor: 'bg-purple-50',
          borderColor: 'border-purple-200',
          badge: 'NABL Certified',
          badgeColor: 'bg-purple-100 text-purple-800',
          subItems: [
            { id: 'dashboard', label: 'Laboratory Dashboard', icon: Activity },
            { id: 'sample-receiving', label: 'Sample Receiving & Barcodes', icon: Package },
            { id: 'result-entry', label: 'Biochemical Result Entry', icon: FileText },
            { id: 'verification', label: 'Pathologist Verification Desk', icon: ShieldCheck },
            { id: 'packages-pricing', label: 'Health Packages & Price Catalog', icon: Layers },
            { id: 'appointments', label: 'Phlebotomy Appointments', icon: Calendar },
            { id: 'doctor-referrals', label: 'Doctor Referral Management', icon: Stethoscope },
            { id: 'reports', label: 'Reports Publishing & Dispatch', icon: FileText },
            { id: 'billing-payments', label: 'Invoicing & Revenue Billing', icon: CreditCard },
          ]
        },
        {
          id: 'radiology' as UserRole,
          name: 'Diagnostic Imaging (Radiology)',
          icon: Scan,
          color: 'from-indigo-600 to-blue-600',
          textColor: 'text-indigo-800',
          bgColor: 'bg-indigo-50',
          borderColor: 'border-indigo-200',
          badge: 'AERB Compliant',
          badgeColor: 'bg-indigo-100 text-indigo-800',
          subItems: [
            { id: 'dashboard', label: 'Imaging Operations Dashboard', icon: Activity },
            { id: 'catalog', label: 'Modality Service Catalog (X-Ray/CT/MRI)', icon: Layers },
            { id: 'create-order', label: 'Create Radiology Study Order', icon: PlusCircle },
            { id: 'schedule', label: 'Scanner & Modality Scheduler', icon: Calendar },
            { id: 'worklist', label: 'Radiologist DICOM Worklist', icon: FileText },
            { id: 'billing', label: 'Billing & Insurance Records', icon: CreditCard },
            { id: 'referrals', label: 'Doctor Referral Management', icon: Stethoscope },
          ]
        }
      ]
    },
    {
      id: 'emergency',
      title: 'Emergency & Critical Care',
      items: [
        {
          id: 'bloodbank' as UserRole,
          name: 'Blood Bank Depot Gateway',
          icon: Droplet,
          color: 'from-rose-600 to-red-600',
          textColor: 'text-rose-800',
          bgColor: 'bg-rose-50',
          borderColor: 'border-rose-200',
          badge: 'NBTC Licensed',
          badgeColor: 'bg-rose-100 text-rose-800',
          subItems: [
            { id: 'dashboard', label: 'Central Transfusion Dashboard', icon: Activity },
            { id: 'urgent-requests', label: 'Urgent Hospital Blood Queue', icon: AlertTriangle },
            { id: 'inventory', label: 'Blood Bag & Component Inventory', icon: Package },
            { id: 'institutions', label: 'Accredited Hospital Network', icon: Building2 },
            { id: 'dispatch', label: 'Cold-Chain Transport Dispatch', icon: Truck },
            { id: 'audit-logs', label: 'Regulatory Transfusion Audit Trail', icon: ShieldCheck },
          ]
        },
        {
          id: 'ambulance' as UserRole,
          name: 'Emergency Ambulance Fleet',
          icon: Siren,
          color: 'from-amber-500 to-orange-600',
          textColor: 'text-amber-800',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-200',
          badge: 'GPS Active',
          badgeColor: 'bg-amber-100 text-amber-800',
          subItems: [
            { id: 'dispatcher', label: 'Live GPS Fleet Telemetry Map', icon: Compass },
            { id: 'crew', label: 'Ambulance Crew Field Terminal', icon: Navigation },
            { id: 'requests', label: 'Active SOS Emergency Queue', icon: Siren },
          ]
        },
        {
          id: 'paramedic' as UserRole,
          name: 'Paramedic Field Care',
          icon: HeartPulse,
          color: 'from-teal-600 to-emerald-600',
          textColor: 'text-teal-800',
          bgColor: 'bg-teal-50',
          borderColor: 'border-teal-200',
          badge: 'Golden Hour Care',
          badgeColor: 'bg-emerald-100 text-emerald-800',
          subItems: [
            { id: 'incident', label: 'On-Scene Trauma Incident Assessment', icon: AlertTriangle },
            { id: 'vitals', label: 'Live Telemetry & Golden Hour Vitals', icon: Activity },
            { id: 'interventions', label: 'ACLS Pre-Hospital Interventions', icon: HeartPulse },
            { id: 'handover', label: 'Hospital Emergency Handover', icon: Building2 },
          ]
        }
      ]
    },
    {
      id: 'supplies',
      title: 'Supplies & Logistics',
      items: [
        {
          id: 'pharmacy' as UserRole,
          name: 'Pharmacy Orders & Fulfillment',
          icon: Pill,
          color: 'from-sky-600 to-indigo-600',
          textColor: 'text-sky-800',
          bgColor: 'bg-sky-50',
          borderColor: 'border-sky-200',
          badge: 'CDSCO Validated',
          badgeColor: 'bg-sky-100 text-sky-800',
          subItems: [
            { id: 'orders', label: 'Prescription Orders Queue', icon: FileText },
            { id: 'inventory', label: 'Pharmaceutical Drug Inventory', icon: Package },
            { id: 'logistics', label: 'Delivery Courier Coordination', icon: Truck },
            { id: 'billing', label: 'Billing Records & Tax Invoices', icon: CreditCard },
          ]
        },
        {
          id: 'equipment' as UserRole,
          name: 'Medical Equipment Resource Hub',
          icon: HeartHandshake,
          color: 'from-emerald-600 to-teal-600',
          textColor: 'text-emerald-800',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-200',
          badge: 'Donation & Request',
          badgeColor: 'bg-emerald-100 text-emerald-800',
          subItems: [
            { id: 'dashboard', label: 'Equipment Hub Dashboard', icon: Activity },
            { id: 'catalog', label: 'Available Equipment Catalog', icon: Layers },
            { id: 'donate', label: 'Donate Medical Equipment', icon: PlusCircle },
            { id: 'request', label: 'Request Equipment for Patient/Hospital', icon: Package },
            { id: 'my-donations', label: 'My Listed Donations', icon: FileText },
            { id: 'my-requests', label: 'My Active Requisitions', icon: Clock },
            { id: 'handover', label: 'Pickup & Delivery Logistics', icon: Truck },
            { id: 'admin-inventory', label: 'Hub Inventory Administration', icon: ShieldCheck },
          ]
        }
      ]
    },
    {
      id: 'admin',
      title: 'Governance & Administration',
      items: [
        {
          id: 'admin' as UserRole,
          name: 'System Super Administrator',
          icon: ShieldAlert,
          color: 'from-slate-700 to-slate-900',
          textColor: 'text-slate-800',
          bgColor: 'bg-slate-100',
          borderColor: 'border-slate-300',
          badge: adminAuth.isAuthenticated ? 'Super Admin' : 'Logged Out',
          badgeColor: adminAuth.isAuthenticated ? 'bg-sky-100 text-sky-800' : 'bg-slate-200 text-slate-700',
          subItems: [
            { id: 'dashboard', label: 'System Overview & Platform Vitals', icon: Activity },
            { id: 'doctors', label: 'Doctor NMC License Verification', icon: Stethoscope },
            { id: 'hospitals', label: 'Hospital Facility Accreditation', icon: Building2 },
            { id: 'logs', label: 'HIPAA & ABDM Audit Logs', icon: ShieldCheck },
            { id: 'analytics', label: 'Ecosystem Analytics & Metrics', icon: Layers },
          ]
        },
        {
          id: 'support' as UserRole,
          name: 'Dedicated Support Interface',
          icon: Headphones,
          color: 'from-sky-600 to-teal-600',
          textColor: 'text-sky-800',
          bgColor: 'bg-sky-50',
          borderColor: 'border-sky-200',
          badge: 'All Portals',
          badgeColor: 'bg-sky-100 text-sky-800',
          subItems: [
            { id: 'all', label: 'All Unified Support Tickets', icon: Layers },
            { id: 'patient', label: 'Patient & Citizen Support', icon: User },
            { id: 'doctor', label: 'Doctor Telehealth Support', icon: Stethoscope },
            { id: 'clinic', label: 'Clinic Network Support', icon: Building },
            { id: 'hospital', label: 'Hospital EHR & ABDM Support', icon: Building2 },
            { id: 'sla-policy', label: 'SLA Policy Configuration', icon: Clock },
            { id: 'knowledge-base', label: 'Knowledge Base & FAQs', icon: BookOpen },
          ]
        }
      ]
    }
  ];

  // Filter items if search query is provided
  const matchesSearch = (text: string) => {
    if (!searchQuery.trim()) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex" id="mobile-nav-drawer-root">

      {/* Backdrop with fade-in animation */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in cursor-pointer"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Drawer Container */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Application Navigation Menu"
        className="relative flex flex-col w-[85vw] max-w-[340px] sm:max-w-sm bg-white shadow-2xl h-full z-10 animate-in slide-in-from-left duration-300 ease-out select-none"
      >

        {/* Drawer Top Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 text-white flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-teal-400 text-white flex items-center justify-center shadow-md">
              <Activity className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-white">
                  Prancura
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-sky-500/30 text-sky-200 border border-sky-400/30">
                  Mobile OS
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Integrated Healthcare Ecosystem
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 -mr-1 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            title="Close navigation menu"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active Persona & Auth Strip */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex-shrink-0 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Active User Persona
            </span>
            <span className="text-[10px] font-extrabold text-sky-700 bg-sky-100/70 px-2 py-0.5 rounded-full border border-sky-200">
              {getRoleName(role)}
            </span>
          </div>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
            {role === 'patient' && (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    A
                  </div>
                  <div className="truncate">
                    <p className="font-bold text-slate-900 truncate">{patientAuth.user?.name || 'Arjun Sharma'}</p>
                    <p className="text-[10px] text-slate-500 font-mono truncate">{patientAuth.user?.phone || '+91 98765 43210'}</p>
                  </div>
                </div>
                {patientAuth.isAuthenticated ? (
                  <button
                    onClick={logoutPatient}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Sign Out Patient"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => loginPatient()}
                    className="text-[10px] font-bold text-sky-600 hover:underline cursor-pointer"
                  >
                    Log In
                  </button>
                )}
              </div>
            )}

            {role === 'doctor' && (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    DR
                  </div>
                  <div className="truncate">
                    <p className="font-bold text-slate-900 truncate">{doctorAuth.user?.name || 'Dr. Priya Sharma'}</p>
                    <p className="text-[10px] text-sky-700 truncate">{doctorAuth.user?.specialty || 'Cardiologist'}</p>
                  </div>
                </div>
                {doctorAuth.isAuthenticated ? (
                  <button
                    onClick={logoutDoctor}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Sign Out Doctor"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => loginDoctor()}
                    className="text-[10px] font-bold text-sky-600 hover:underline cursor-pointer"
                  >
                    Log In
                  </button>
                )}
              </div>
            )}

            {role !== 'patient' && role !== 'doctor' && (
              <div className="flex items-center justify-between w-full text-slate-700">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold">
                    {role.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 capitalize">{getRoleName(role)}</p>
                    <p className="text-[10px] text-slate-500">Certified Facility Terminal</p>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            )}
          </div>
        </div>

        {/* Search Within Navigation Drawer */}
        <div className="p-3 border-b border-slate-200 flex-shrink-0 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search departments & portals..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 text-xs text-slate-800 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Navigation Groups */}
        <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-4 overscroll-contain">
          {navigationGroups.map((group) => {
            // Check if any item matches search
            const visibleItems = group.items.filter(item => {
              if (matchesSearch(item.name)) return true;
              return item.subItems.some(sub => matchesSearch(sub.label));
            });

            if (visibleItems.length === 0) return null;

            const isSectionExpanded = expandedSections[group.id] || searchQuery.trim().length > 0;

            return (
              <div key={group.id} className="space-y-1">
                {/* Section Header */}
                <button
                  type="button"
                  onClick={() => toggleSection(group.id)}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <span>{group.title}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isSectionExpanded ? 'rotate-180' : ''}`} />
                </button>

                {/* Section Items */}
                {isSectionExpanded && (
                  <div className="space-y-1 pt-1">
                    {visibleItems.map((item) => {
                      const Icon = item.icon;
                      const isCurrentRole = role === item.id;
                      const isRoleExpanded = expandedRoles[item.id] || searchQuery.trim().length > 0;

                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl border transition-all ${isCurrentRole
                              ? 'border-sky-300 bg-sky-50/70 shadow-xs'
                              : 'border-slate-200/80 bg-white hover:border-slate-300'
                            }`}
                        >
                          {/* Role Top Item Header */}
                          <div
                            onClick={() => handleSelectRole(item.id)}
                            className="flex items-center justify-between p-2.5 cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${item.color} text-white flex items-center justify-center flex-shrink-0 shadow-xs`}>
                                <Icon className="w-4 h-4 stroke-[2.2]" />
                              </div>
                              <div className="min-w-0">
                                <p className={`text-xs font-bold truncate ${isCurrentRole ? 'text-sky-900' : 'text-slate-800'}`}>
                                  {item.name}
                                </p>
                                <span className={`inline-block text-[9px] font-bold px-1.5 py-0.2 rounded ${item.badgeColor}`}>
                                  {item.badge}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1">
                              {isCurrentRole && (
                                <span className="w-2 h-2 rounded-full bg-sky-600 animate-pulse" />
                              )}
                              <button
                                type="button"
                                onClick={(e) => toggleRoleExpand(item.id, e)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                                title="Expand sub-pages"
                              >
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isRoleExpanded ? 'rotate-180' : ''}`} />
                              </button>
                            </div>
                          </div>

                          {/* Nested Department Sub-Links */}
                          {isRoleExpanded && (
                            <div className="px-2 pb-2 pt-1 border-t border-slate-100 space-y-0.5">
                              {item.subItems.map((sub) => {
                                const SubIcon = sub.icon;
                                const isSubActive = (
                                  (item.id === 'patient' && isCurrentRole && patientScreen === sub.id) ||
                                  (item.id === 'doctor' && isCurrentRole && doctorScreen === sub.id) ||
                                  (item.id === 'admin' && isCurrentRole && adminScreen === sub.id)
                                );

                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => handleSelectRole(item.id, sub.id)}
                                    className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[11px] font-semibold text-left transition-colors cursor-pointer min-h-[38px] ${isSubActive
                                        ? 'bg-sky-600 text-white font-bold shadow-xs'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                      }`}
                                  >
                                    <SubIcon className={`w-3.5 h-3.5 flex-shrink-0 ${isSubActive ? 'text-white' : 'text-slate-400'}`} />
                                    <span className="truncate">{sub.label}</span>
                                    {isSubActive && (
                                      <CheckCircle2 className="w-3.5 h-3.5 ml-auto text-white flex-shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Drawer Bottom Controls */}
        <div className="p-3 border-t border-slate-200 bg-slate-50 flex-shrink-0 space-y-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                onClose();
                onOpenGuide();
              }}
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer min-h-[44px]"
            >
              <Info className="w-3.5 h-3.5 text-sky-600" />
              <span>System Guide</span>
            </button>

            <button
              onClick={() => {
                resetAllDemoData();
                onClose();
              }}
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer min-h-[44px]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              <span>Reset Demo</span>
            </button>
          </div>

          <p className="text-[10px] text-center text-slate-400 font-medium">
            Prancura Healthcare OS v2.4 • ABDM Compliant Prototype
          </p>
        </div>

      </div>
    </div>,
    document.body
  );
};
