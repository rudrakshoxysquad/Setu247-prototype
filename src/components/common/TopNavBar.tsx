import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Activity,
  Smartphone,
  Monitor,
  ShieldAlert,
  Stethoscope,
  User,
  RotateCcw,
  Bell,
  Info,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  Lock,
  LogOut,
  LogIn,
  Building2,
  Pill,
  Droplet,
  Siren,
  HeartPulse,
  FlaskConical,
  Scan,
  HeartHandshake,
  Menu,
  Building,
  Headphones
} from 'lucide-react';
import { MobileNavigationDrawer } from './MobileNavigationDrawer';
import { GlobalSupportModal } from './GlobalSupportModal';

interface TopNavBarProps {
  onOpenGuide: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ onOpenGuide }) => {
  const {
    role,
    setRole,
    patientViewMode,
    setPatientViewMode,
    notifications,
    markNotificationAsRead,
    resetAllDemoData,
    appointments,
    doctors,
    tickets,
    patientAuth,
    doctorAuth,
    adminAuth,
    clinicAuth,
    logoutPatient,
    logoutDoctor,
    logoutAdmin,
    logoutClinic,
    loginPatient,
    loginDoctor,
    loginAdmin,
    loginClinic
  } = usePlatform();

  const [showNotifications, setShowNotifications] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;
  const pendingDocsCount = doctors.filter(d => d.verificationStatus === 'pending').length;
  const openTicketsCount = tickets.filter(t => t.status === 'Open').length;

  const getRoleBadgeInfo = () => {
    switch (role) {
      case 'patient':
        return { label: 'User App', icon: User, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'doctor':
        return { label: 'Doctor', icon: Stethoscope, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'clinic':
        return { label: 'Clinic Portal', icon: Building, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'hospital':
        return { label: 'Hospital EHR', icon: Building2, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'laboratory':
        return { label: 'Laboratory', icon: FlaskConical, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'radiology':
        return { label: 'Imaging', icon: Scan, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'pharmacy':
        return { label: 'Pharmacy', icon: Pill, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'bloodbank':
        return { label: 'Blood Bank', icon: Droplet, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'ambulance':
        return { label: 'Ambulance', icon: Siren, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'paramedic':
        return { label: 'Paramedic', icon: HeartPulse, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'equipment':
        return { label: 'Equipment Hub', icon: HeartHandshake, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'admin':
        return { label: 'Super Admin', icon: ShieldAlert, color: 'text-slate-800 bg-slate-100 border-slate-300' };
      case 'support':
        return { label: 'Dedicated Support', icon: Headphones, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      default:
        return { label: 'Prancura', icon: Activity, color: 'text-sky-700 bg-sky-50 border-sky-200' };
    }
  };

  const currentBadge = getRoleBadgeInfo();
  const CurrentBadgeIcon = currentBadge.icon;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm w-full">
      <div className="w-full max-w-[1920px] mx-auto px-2.5 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3 w-full">

          {/* Left: Mobile Hamburger + Logo + Compact Active Portal Badge */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0 min-w-0">
            {/* Hamburger Button (☰) on Mobile, Tablets & Laptops (< 2xl) */}
            <button
              id="mobile-drawer-toggle-btn"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="2xl:hidden min-w-[38px] min-h-[38px] sm:min-w-[42px] sm:min-h-[42px] p-2 rounded-xl text-slate-700 hover:text-sky-700 hover:bg-slate-100/90 active:bg-slate-200/80 transition-colors flex items-center justify-center cursor-pointer flex-shrink-0"
              aria-label="Open portal navigation menu"
              title="Open Navigation Menu (☰)"
            >
              <Menu className="w-5 h-5 stroke-[2.4]" />
            </button>

            {/* Logo & Platform Name - Guaranteed flex-shrink-0 */}
            <div
              onClick={() => setIsMobileDrawerOpen(true)}
              className="flex items-center gap-1.5 sm:gap-2.5 cursor-pointer select-none flex-shrink-0 group"
              title="Open Navigation Menu"
            >
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white shadow-md shadow-sky-500/20 group-hover:shadow-sky-500/40 transition-all flex-shrink-0">
                <Activity className="w-4 h-4 sm:w-6 sm:h-6 stroke-[2.2]" />
              </div>
              <div className="flex flex-col flex-shrink-0">
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="font-extrabold text-base sm:text-xl tracking-tight bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 bg-clip-text text-transparent">
                    Prancura
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 hidden sm:inline-block">
                    Prototype
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 hidden xl:block leading-none">
                  Unified Healthcare Ecosystem
                </p>
              </div>
            </div>

            {/* Compact Current Portal Badge on Screens (< 2xl) */}
            <button
              id="mobile-active-portal-badge"
              onClick={() => setIsMobileDrawerOpen(true)}
              className={`2xl:hidden flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-bold border transition-all cursor-pointer truncate max-w-[90px] xs:max-w-[120px] sm:max-w-[190px] shadow-2xs flex-shrink-0 ${currentBadge.color}`}
              title="Current portal. Tap to switch departments."
            >
              <CurrentBadgeIcon className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{currentBadge.label}</span>
              <ChevronRight className="w-3 h-3 opacity-60 flex-shrink-0 hidden xs:inline" />
            </button>
          </div>

          {/* Central Role Switcher with Auth Indicators (Desktop 2xl+) */}
          <div className="hidden 2xl:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 flex-shrink min-w-0 overflow-x-auto no-scrollbar max-w-fit mx-2">
            <button
              id="role-btn-patient"
              onClick={() => setRole('patient')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'patient'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <User className="w-3.5 h-3.5 flex-shrink-0" />
              <span>User App</span>
              {patientAuth.isAuthenticated ? (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5 flex-shrink-0" title="User Logged In" />
              ) : (
                <span title="User Logged Out" className="inline-flex items-center flex-shrink-0">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>

            <button
              id="role-btn-doctor"
              onClick={() => setRole('doctor')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'doctor'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Stethoscope className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Doctor</span>
              {doctorAuth.isAuthenticated ? (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5 flex-shrink-0" title="Doctor Logged In" />
              ) : (
                <span title="Doctor Logged Out" className="inline-flex items-center flex-shrink-0">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>

            <button
              id="role-btn-clinic"
              onClick={() => setRole('clinic')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'clinic'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Building className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Clinic Portal</span>
              {clinicAuth.isAuthenticated ? (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5 flex-shrink-0" title="Clinic Logged In" />
              ) : (
                <span title="Clinic Logged Out" className="inline-flex items-center flex-shrink-0">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>

            <button
              id="role-btn-hospital"
              onClick={() => setRole('hospital')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'hospital'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Hospital</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Hospital EHR Portal" />
            </button>

            <button
              id="role-btn-laboratory"
              onClick={() => setRole('laboratory')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'laboratory'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <FlaskConical className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Laboratory</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Clinical Lab Suite Ready" />
            </button>

            <button
              id="role-btn-radiology"
              onClick={() => setRole('radiology')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'radiology'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Scan className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Diagnostic centre</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Radiology & Imaging Suite Active" />
            </button>

            <button
              id="role-btn-pharmacy"
              onClick={() => setRole('pharmacy')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'pharmacy'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Pill className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Pharmacy</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Pharmacy Portal Ready" />
            </button>

            <button
              id="role-btn-bloodbank"
              onClick={() => setRole('bloodbank')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'bloodbank'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Droplet className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Blood Bank</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Blood Bank Operational" />
            </button>

            <button
              id="role-btn-ambulance"
              onClick={() => setRole('ambulance')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'ambulance'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Siren className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Ambulance</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 ml-0.5 flex-shrink-0" title="Ambulance Service Ready" />
            </button>

            <button
              id="role-btn-paramedic"
              onClick={() => setRole('paramedic')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'paramedic'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <HeartPulse className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Paramedic</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Paramedic Mobile Interface Active" />
            </button>

            <button
              id="role-btn-equipment"
              onClick={() => setRole('equipment')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'equipment'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <HeartHandshake className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Equipment</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5 flex-shrink-0" title="Medical Equipment Hub Active" />
            </button>

            <button
              id="role-btn-admin"
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'admin'
                ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Super Admin</span>
              {adminAuth.isAuthenticated ? (
                pendingDocsCount > 0 ? (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-white flex-shrink-0">
                    {pendingDocsCount}
                  </span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5 flex-shrink-0" title="Admin Logged In" />
                )
              ) : (
                <span title="Admin Logged Out" className="inline-flex items-center flex-shrink-0">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>

            <button
              id="role-btn-support"
              onClick={() => setRole('support')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${role === 'support'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Headphones className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Dedicated Support</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 ml-0.5 flex-shrink-0">
                {tickets.length}
              </span>
            </button>
          </div>

          {/* Right Action Controls - Guaranteed flex-shrink-0 */}
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">

            {/* View Mode Toggle when Patient role is active */}
            {role === 'patient' && (
              <div className="hidden md:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs text-slate-600 flex-shrink-0">
                <button
                  onClick={() => setPatientViewMode('mobile-frame')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${patientViewMode === 'mobile-frame'
                    ? 'bg-white text-sky-700 font-semibold shadow-xs'
                    : 'hover:text-slate-900'
                    }`}
                  title="Mobile Device Mockup Frame"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </button>
                <button
                  onClick={() => setPatientViewMode('responsive')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${patientViewMode === 'responsive'
                    ? 'bg-white text-sky-700 font-semibold shadow-xs'
                    : 'hover:text-slate-900'
                    }`}
                  title="Fluid Responsive View"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Fluid</span>
                </button>
              </div>
            )}

            {/* Active Persona Auth Status Pill */}
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-xl text-xs flex-shrink-0">
              {role === 'patient' && (
                patientAuth.isAuthenticated ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={patientAuth.user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100"}
                      alt="User"
                      className="w-5 h-5 rounded-full object-cover border border-sky-300"
                    />
                    <span className="font-bold text-slate-800 text-[11px] truncate max-w-[100px]">
                      {patientAuth.user?.name}
                    </span>
                    <button
                      id="nav-logout-patient-btn"
                      onClick={logoutPatient}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="User Logout"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[11px] font-bold text-slate-600">User Logged Out</span>
                    <button
                      id="nav-quick-login-patient"
                      onClick={() => loginPatient()}
                      className="text-[10px] font-extrabold text-sky-600 hover:underline ml-1 cursor-pointer"
                    >
                      User Login
                    </button>
                  </div>
                )
              )}

              {role === 'doctor' && (
                doctorAuth.isAuthenticated ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={doctorAuth.user?.avatar || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100"}
                      alt="Doctor"
                      className="w-5 h-5 rounded-full object-cover border border-sky-300"
                    />
                    <span className="font-bold text-slate-800 text-[11px] truncate max-w-[110px]">
                      {doctorAuth.user?.name}
                    </span>
                    <button
                      id="nav-logout-doctor-btn"
                      onClick={logoutDoctor}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="Doctor Logout"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[11px] font-bold text-slate-600">Doctor Logged Out</span>
                    <button
                      id="nav-quick-login-doctor"
                      onClick={() => loginDoctor()}
                      className="text-[10px] font-extrabold text-sky-600 hover:underline ml-1 cursor-pointer"
                    >
                      Doctor Login
                    </button>
                  </div>
                )
              )}

              {role === 'admin' && (
                adminAuth.isAuthenticated ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-sky-600 text-white flex items-center justify-center text-[9px] font-bold">
                      A
                    </div>
                    <span className="font-bold text-slate-800 text-[11px] truncate max-w-[110px]">
                      {adminAuth.user?.name}
                    </span>
                    <button
                      id="nav-logout-admin-btn"
                      onClick={logoutAdmin}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="Admin Logout"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-red-500" />
                    <span className="text-[11px] font-bold text-slate-600">Admin Logged Out</span>
                    <button
                      id="nav-quick-login-admin"
                      onClick={() => loginAdmin()}
                      className="text-[10px] font-extrabold text-sky-600 hover:underline ml-1 cursor-pointer"
                    >
                      Admin Login
                    </button>
                  </div>
                )
              )}
            </div>

            {/* Universal Support & Help Desk Button */}
            <button
              id="global-top-support-btn"
              onClick={() => setIsSupportModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors flex-shrink-0 cursor-pointer shadow-2xs"
              title="Open 24/7 Support & Help Desk (All Interfaces)"
            >
              <Headphones className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
              <span className="hidden sm:inline">Help Desk</span>
              {openTicketsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-sky-600 text-white flex-shrink-0">
                  {openTicketsCount}
                </span>
              )}
            </button>

            {/* Ecosystem Guide Modal Button */}
            <button
              onClick={onOpenGuide}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors flex-shrink-0 cursor-pointer"
              title="View Ecosystem Architecture & User Journeys"
            >
              <Info className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
              <span className="hidden sm:inline">Guide</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative flex-shrink-0">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors flex-shrink-0 cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-floating border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Demo Notifications
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {unreadCount} unread
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 my-1">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationAsRead(n.id)}
                        className={`p-2.5 rounded-xl cursor-pointer transition-colors ${n.unread ? 'bg-sky-50/60' : 'hover:bg-slate-50'}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-900">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Reset Demo State Button */}
            <button
              onClick={resetAllDemoData}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200 transition-colors flex-shrink-0 cursor-pointer"
              title="Reset Demo Data to Initial State"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>

      {/* Slide-In Mobile Navigation Drawer */}
      <MobileNavigationDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onOpenGuide={onOpenGuide}
      />

      {/* Universal Support & Help Desk Modal */}
      <GlobalSupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />
    </header>
  );
};
