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
  Menu
} from 'lucide-react';
import { MobileNavigationDrawer } from './MobileNavigationDrawer';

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
    logoutPatient,
    logoutDoctor,
    logoutAdmin,
    loginPatient,
    loginDoctor,
    loginAdmin
  } = usePlatform();

  const [showNotifications, setShowNotifications] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;
  const pendingDocsCount = doctors.filter(d => d.verificationStatus === 'pending').length;
  const openTicketsCount = tickets.filter(t => t.status === 'Open').length;

  const getRoleBadgeInfo = () => {
    switch (role) {
      case 'patient':
        return { label: 'User App', icon: User, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'doctor':
        return { label: 'Doctor', icon: Stethoscope, color: 'text-sky-700 bg-sky-50 border-sky-200' };
      case 'hospital':
        return { label: 'Hospital EHR', icon: Building2, color: 'text-teal-700 bg-teal-50 border-teal-200' };
      case 'laboratory':
        return { label: 'Laboratory', icon: FlaskConical, color: 'text-purple-700 bg-purple-50 border-purple-200' };
      case 'radiology':
        return { label: 'Imaging', icon: Scan, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' };
      case 'pharmacy':
        return { label: 'Pharmacy', icon: Pill, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' };
      case 'bloodbank':
        return { label: 'Blood Bank', icon: Droplet, color: 'text-rose-700 bg-rose-50 border-rose-200' };
      case 'ambulance':
        return { label: 'Ambulance', icon: Siren, color: 'text-amber-800 bg-amber-50 border-amber-200' };
      case 'paramedic':
        return { label: 'Paramedic', icon: HeartPulse, color: 'text-teal-700 bg-teal-50 border-teal-200' };
      case 'equipment':
        return { label: 'Equipment Hub', icon: HeartHandshake, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
      case 'admin':
        return { label: 'Super Admin', icon: ShieldAlert, color: 'text-slate-800 bg-slate-100 border-slate-300' };
      default:
        return { label: 'Prancura', icon: Activity, color: 'text-sky-700 bg-sky-50 border-sky-200' };
    }
  };

  const currentBadge = getRoleBadgeInfo();
  const CurrentBadgeIcon = currentBadge.icon;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
          
          {/* Left: Mobile Hamburger + Logo + Compact Active Portal Badge */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Hamburger Button (☰) on Mobile & Tablets (< xl) */}
            <button
              id="mobile-drawer-toggle-btn"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="xl:hidden min-w-[44px] min-h-[44px] p-2.5 rounded-xl text-slate-700 hover:text-sky-700 hover:bg-slate-100/90 active:bg-slate-200/80 transition-colors flex items-center justify-center cursor-pointer flex-shrink-0"
              aria-label="Open portal navigation menu"
              title="Open Navigation Menu (☰)"
            >
              <Menu className="w-5 h-5 stroke-[2.4]" />
            </button>

            {/* Logo & Platform Name */}
            <div 
              onClick={() => setIsMobileDrawerOpen(true)}
              className="flex items-center gap-2 cursor-pointer select-none flex-shrink-0"
              title="Open Navigation Menu"
            >
              <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white shadow-md shadow-sky-500/20">
                <Activity className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
              </div>
              <div className="hidden xs:block">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 bg-clip-text text-transparent">
                    Prancura
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 hidden md:inline-block">
                    Prototype
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 hidden lg:block">
                  Unified Healthcare Ecosystem
                </p>
              </div>
            </div>

            {/* Compact Current Portal Badge on Mobile (< xl) */}
            <button
              id="mobile-active-portal-badge"
              onClick={() => setIsMobileDrawerOpen(true)}
              className={`xl:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer truncate max-w-[130px] sm:max-w-[200px] shadow-2xs ${currentBadge.color}`}
              title="Current portal. Tap to switch departments."
            >
              <CurrentBadgeIcon className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{currentBadge.label}</span>
              <ChevronRight className="w-3 h-3 opacity-60 flex-shrink-0" />
            </button>
          </div>

          {/* Central Role Switcher with Auth Indicators (Desktop xl+) */}
          <div className="hidden xl:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              id="role-btn-patient"
              onClick={() => setRole('patient')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'patient'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>User App</span>
              {patientAuth.isAuthenticated ? (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5" title="User Logged In" />
              ) : (
                <span title="User Logged Out" className="inline-flex items-center">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>

            <button
              id="role-btn-doctor"
              onClick={() => setRole('doctor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'doctor'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Doctor Portal</span>
              {doctorAuth.isAuthenticated ? (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5" title="Doctor Logged In" />
              ) : (
                <span title="Doctor Logged Out" className="inline-flex items-center">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>

            <button
              id="role-btn-hospital"
              onClick={() => setRole('hospital')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'hospital'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Hospital Interface</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 ml-0.5" title="Hospital EHR Portal" />
            </button>

            <button
              id="role-btn-laboratory"
              onClick={() => setRole('laboratory')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'laboratory'
                  ? 'bg-white text-purple-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5 text-purple-600" />
              <span>Laboratory</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse ml-0.5" title="Clinical Lab Suite Ready" />
            </button>

            <button
              id="role-btn-radiology"
              onClick={() => setRole('radiology')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'radiology'
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Scan className="w-3.5 h-3.5 text-indigo-600" />
              <span>Diagnostic Imaging</span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse ml-0.5" title="Radiology & Imaging Suite Active" />
            </button>

            <button
              id="role-btn-pharmacy"
              onClick={() => setRole('pharmacy')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'pharmacy'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Pill className="w-3.5 h-3.5 text-indigo-600" />
              <span>Pharmacy Portal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 ml-0.5" title="Pharmacy Portal Ready" />
            </button>

            <button
              id="role-btn-bloodbank"
              onClick={() => setRole('bloodbank')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'bloodbank'
                  ? 'bg-white text-rose-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Droplet className="w-3.5 h-3.5 text-rose-600 fill-rose-500/20" />
              <span>Blood Bank</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse ml-0.5" title="Blood Bank Operational" />
            </button>

            <button
              id="role-btn-ambulance"
              onClick={() => setRole('ambulance')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'ambulance'
                  ? 'bg-white text-amber-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Siren className="w-3.5 h-3.5 text-amber-600" />
              <span>Ambulance</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 ml-0.5" title="Ambulance Service Ready" />
            </button>

            <button
              id="role-btn-paramedic"
              onClick={() => setRole('paramedic')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'paramedic'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5 text-teal-600" />
              <span>Paramedic</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse ml-0.5" title="Paramedic Mobile Interface Active" />
            </button>

            <button
              id="role-btn-equipment"
              onClick={() => setRole('equipment')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'equipment'
                  ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
              <span>Equipment Hub</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5" title="Medical Equipment Hub Active" />
            </button>

            <button
              id="role-btn-admin"
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'admin'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Super Admin</span>
              {adminAuth.isAuthenticated ? (
                pendingDocsCount > 0 ? (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-white">
                    {pendingDocsCount}
                  </span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5" title="Admin Logged In" />
                )
              ) : (
                <span title="Admin Logged Out" className="inline-flex items-center">
                  <Lock className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                </span>
              )}
            </button>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            
            {/* View Mode Toggle when Patient role is active */}
            {role === 'patient' && (
              <div className="hidden md:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs text-slate-600">
                <button
                  onClick={() => setPatientViewMode('mobile-frame')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                    patientViewMode === 'mobile-frame'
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
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                    patientViewMode === 'responsive'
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
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-xl text-xs">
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

            {/* Ecosystem Guide Modal Button */}
            <button
              onClick={onOpenGuide}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
              title="View Ecosystem Architecture & User Journeys"
            >
              <Info className="w-3.5 h-3.5 text-sky-600" />
              <span className="hidden sm:inline">Guide</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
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
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200 transition-colors"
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
    </header>
  );
};
