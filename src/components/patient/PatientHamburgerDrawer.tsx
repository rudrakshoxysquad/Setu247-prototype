import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  X,
  User,
  CreditCard,
  Calendar,
  FileText,
  ShieldCheck,
  Shield,
  LifeBuoy,
  Settings,
  LogOut,
  ChevronRight,
  CheckCircle2,
  Phone,
  RotateCcw,
  ExternalLink,
  ShieldAlert,
  Gift,
  Sparkles
} from 'lucide-react';

interface PatientHamburgerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PatientHamburgerDrawer: React.FC<PatientHamburgerDrawerProps> = ({ isOpen, onClose }) => {
  const {
    setPatientScreen,
    setIsAiDrawerOpen,
    paymentRecords,
    appointments,
    serviceBookings,
    showToast,
    setRole,
    patientAuth,
    logoutPatient,
    patientRewardPoints,
    patientViewMode
  } = usePlatform();

  if (!isOpen) return null;

  const handleNav = (screen: any) => {
    setPatientScreen(screen);
    onClose();
  };

  const handleLogout = () => {
    logoutPatient();
    onClose();
  };

  return (
    <div className="absolute inset-0 z-50 flex overflow-hidden animate-in fade-in duration-200">

      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      {/* Slide-out Drawer from Left */}
      <div className="relative w-[82%] max-w-[310px] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">

        {/* Drawer Header / Patient Profile Info */}
        <div className={`p-4 bg-white border-b border-slate-200 text-slate-900 relative ${patientViewMode === 'mobile-frame' ? 'pt-7' : 'pt-5'
          }`}>
          <div className="flex items-start justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={patientAuth.user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                  alt={patientAuth.user?.name || "Patient Profile"}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-sky-200 shadow-sm"
                />
                <div className="absolute -bottom-1 -right-1 p-0.5 bg-emerald-500 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-sm text-slate-900 leading-tight">
                  {patientAuth.user?.name || 'Arjun Sharma'}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {patientAuth.user?.email || 'arjun.sharma@prancura.in'}
                </p>
                <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-600">
                  <span className="font-bold text-rose-700 bg-rose-50 px-1.5 py-0.2 rounded border border-rose-200">
                    {patientAuth.user?.bloodGroup || 'O+'} Positive
                  </span>
                  <span>•</span>
                  <span>ABHA: {patientAuth.user?.abhaId || '91-8849-2011'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => handleNav('profile')}
            className="mt-3.5 w-full py-1.5 px-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-slate-700 hover:text-sky-700 text-[11px] font-bold flex items-center justify-between transition-colors cursor-pointer"
          >
            <span>View Full Patient Profile</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">

          {/* Main Account & Records */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 block mb-1.5">
              My Healthcare Hub
            </span>
            <div className="space-y-1">
              <button
                id="drawer-nav-profile"
                onClick={() => handleNav('profile')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-sky-600" />
                  <span>My Profile & Family</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <button
                id="drawer-nav-payments"
                onClick={() => handleNav('payments')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  <span>Payment Records & Invoices</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                  {paymentRecords.length}
                </span>
              </button>

              <button
                id="drawer-nav-referrals"
                onClick={() => handleNav('referrals')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-amber-500" />
                  <span>Refer & Earn (Health Rewards)</span>
                </div>
                <span className="text-[10px] font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                  {patientRewardPoints} pts
                </span>
              </button>

              <button
                id="drawer-nav-services"
                onClick={() => handleNav('services')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  <span>Services Provided by Us</span>
                </div>
                <span className="text-[10px] font-bold bg-sky-50 text-sky-700 px-2 py-0.5 rounded-full border border-sky-200">
                  12 Services
                </span>
              </button>

              <button
                id="drawer-nav-appointments"
                onClick={() => handleNav('appointments')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  <span>Consultations & Bookings</span>
                </div>
                <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
                  {appointments.length + serviceBookings.length}
                </span>
              </button>

              <button
                id="drawer-nav-records"
                onClick={() => handleNav('records')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-violet-600" />
                  <span>Digital Health Locker (EHR)</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <button
                id="drawer-nav-consent"
                onClick={() => handleNav('share-settings')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  <span>Data Sharing & Consent</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                  Privacy
                </span>
              </button>

              <button
                id="drawer-nav-insurance"
                onClick={() => handleNav('insurance')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-tealbrand-600" />
                  <span>Insurance & Cashless TPA</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600">Active</span>
              </button>

              <button
                id="drawer-nav-support"
                onClick={() => handleNav('support')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <LifeBuoy className="w-4 h-4 text-sky-600" />
                  <span>Help &amp; Support Desk</span>
                </div>
                <span className="text-[10px] font-bold bg-sky-50 text-sky-700 px-2 py-0.5 rounded-full border border-sky-200">
                  24/7 SLA
                </span>
              </button>
            </div>
          </div>

          {/* Switch Role Quick Shortcuts */}
          <div className="pt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 block mb-1.5">
              Switch Prototype Portal
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => {
                  setRole('doctor');
                  onClose();
                }}
                className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-bold text-slate-700 text-center"
              >
                Doctor →
              </button>
              <button
                onClick={() => {
                  setRole('hospital');
                  onClose();
                }}
                className="p-2 rounded-xl bg-teal-50 border border-teal-200 hover:bg-teal-100 text-[10px] font-bold text-teal-800 text-center"
              >
                Hospital →
              </button>
              <button
                onClick={() => {
                  setRole('admin');
                  onClose();
                }}
                className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-bold text-slate-700 text-center"
              >
                Admin →
              </button>
            </div>
          </div>

        </div>

        {/* Drawer Footer with Logout Action */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button
            id="patient-logout-btn"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>User Logout</span>
          </button>
        </div>

      </div>

    </div>
  );
};
