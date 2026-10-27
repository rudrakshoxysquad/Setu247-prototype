import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Home,
  Calendar,
  FileText,
  Sparkles,
  Wifi,
  Battery,
  Signal,
  Stethoscope,
  Pill,
  FlaskConical,
  Siren
} from 'lucide-react';
import { PatientHome } from './PatientHome';
import { DoctorSearch } from './DoctorSearch';
import { DoctorDetail } from './DoctorDetail';
import { AppointmentList } from './AppointmentList';
import { ServicesProvided } from './ServicesProvided';
import { TelehealthRoom } from './TelehealthRoom';
import { LabRadiologyDiscovery } from './LabRadiologyDiscovery';
import { PharmacyDiscovery } from './PharmacyDiscovery';
import { EmergencyHub } from './EmergencyHub';
import { MedicalRecords } from './MedicalRecords';
import { PatientProfile } from './PatientProfile';
import { PatientInsurance } from './PatientInsurance';
import { PatientPayments } from './PatientPayments';
import { ParamedicalServices } from './ParamedicalServices';
import { ClinicsHospitalsDiscovery } from './ClinicsHospitalsDiscovery';
import { AIChatbotDrawer } from './AIChatbotDrawer';
import { PatientHamburgerDrawer } from './PatientHamburgerDrawer';
import { PatientAuth } from './PatientAuth';
import { PatientReferralRewards } from './PatientReferralRewards';
import { ShareSettings } from './ShareSettings';
import { UserSupportCenter } from '../support/UserSupportCenter';

export const PatientApp: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    patientScreen,
    setPatientScreen,
    patientViewMode,
    setIsAiDrawerOpen,
    appointments,
    serviceBookings,
    patientAuth
  } = usePlatform();

  const confirmedCount = appointments.filter(a => a.status === 'confirmed').length;
  const activeServiceCount = serviceBookings.filter(b => b.status === 'confirmed' || b.status === 'in-progress').length;
  const totalActiveBookingsCount = confirmedCount + activeServiceCount;

  const renderScreen = () => {
    switch (patientScreen) {
      case 'home':
        return <PatientHome />;
      case 'services':
        return <ServicesProvided />;
      case 'doctors':
        return <DoctorSearch />;
      case 'doctor-detail':
        return <DoctorDetail />;
      case 'appointments':
        return <AppointmentList />;
      case 'telehealth':
        return <TelehealthRoom />;
      case 'lab-radiology':
        return <LabRadiologyDiscovery />;
      case 'pharmacy':
        return <PharmacyDiscovery />;
      case 'emergency':
        return <EmergencyHub initialTab="ambulance" />;
      case 'blood-bank':
        return <EmergencyHub initialTab="blood-need" />;
      case 'paramedical':
        return <ParamedicalServices />;
      case 'clinics':
        return <ClinicsHospitalsDiscovery />;
      case 'records':
        return <MedicalRecords />;
      case 'payments':
        return <PatientPayments />;
      case 'insurance':
        return <PatientInsurance />;
      case 'profile':
        return <PatientProfile />;
      case 'referrals':
        return <PatientReferralRewards />;
      case 'share-settings':
        return <ShareSettings />;
      case 'support':
        return <UserSupportCenter userRole="patient" onBack={() => setPatientScreen('profile')} />;
      default:
        return <PatientHome />;
    }
  };

  const content = (
    <div className={`relative flex flex-col bg-slate-50 text-slate-800 ${patientViewMode === 'mobile-frame' ? 'h-full overflow-hidden' : 'min-h-[780px]'
      }`}>

      {/* Mobile Top Status Bar (Only in phone mockup frame on tablets/desktop) */}
      {patientViewMode === 'mobile-frame' && (
        <div className="hidden sm:flex pt-3 px-6 pb-2 items-center justify-between text-slate-800 text-xs font-semibold select-none flex-shrink-0 bg-white">
          <span>9:41</span>
          <div className="w-20 h-4 bg-slate-900 rounded-full mx-auto" />
          <div className="flex items-center gap-1.5 text-slate-700">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Patient App Header with Quick Profile */}
      <div className="px-4 py-2.5 bg-white border-b border-slate-200/90 flex items-center justify-between z-30 shadow-2xs flex-shrink-0">
        <div
          onClick={() => setPatientScreen('home')}
          className="flex items-center gap-1.5 cursor-pointer select-none"
        >
          <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">
            Prancura
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-sky-50 text-sky-700 border border-sky-200">
            Care
          </span>
        </div>

        {patientAuth.isAuthenticated ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPatientScreen('emergency')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors shadow-2xs cursor-pointer"
            >
              <Siren className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
              <span>SOS</span>
            </button>

            <button
              id="patient-avatar-header-btn"
              onClick={() => setIsMenuOpen(true)}
              className="w-8 h-8 rounded-full border-2 border-sky-200 overflow-hidden hover:ring-2 hover:ring-sky-400 transition-all flex-shrink-0 cursor-pointer"
              title="Open Account Menu"
            >
              <img
                src={patientAuth.user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                alt={patientAuth.user?.name || "Patient Profile"}
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-xs text-sky-700 font-bold bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-200">
            <span>Secure User Login</span>
          </div>
        )}
      </div>

      {/* Main Screen Body: Show PatientAuth if not logged in, otherwise regular screens */}
      {!patientAuth.isAuthenticated ? (
        <main className={`flex-1 p-2 sm:p-4 ${patientViewMode === 'mobile-frame' ? 'overflow-y-auto min-h-0 overscroll-contain' : ''
          }`}>
          <PatientAuth />
        </main>
      ) : (
        <>
          <main className={`flex-1 p-3.5 sm:p-4 ${patientViewMode === 'mobile-frame' ? 'overflow-y-auto min-h-0 overscroll-contain' : ''
            }`}>
            {renderScreen()}
          </main>

          {/* Floating AI Assistant Trigger Button (Bottom right inside mobile screen or viewport) */}
          {patientScreen !== 'telehealth' && patientScreen !== 'share-settings' && (
            <button
              onClick={() => setIsAiDrawerOpen(true)}
              className={`${patientViewMode === 'mobile-frame'
                ? 'absolute bottom-16 right-4'
                : 'fixed bottom-6 right-6 sm:bottom-8 sm:right-8'
                } z-40 p-2.5 sm:p-3 rounded-full bg-gradient-to-tr from-sky-600 to-teal-500 text-white shadow-floating hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 group cursor-pointer`}
              title="Open Prancura AI Assistant"
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              <span className="text-[11px] font-bold pr-0.5">Ask AI</span>
            </button>
          )}

          {/* Bottom Navigation Bar */}
          <nav className="flex-shrink-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-1 py-1.5 flex items-center justify-around shadow-sm overflow-x-auto no-scrollbar">
            <button
              onClick={() => setPatientScreen('home')}
              className={`flex-1 min-w-0 flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'home' ? 'text-sky-600 font-bold' : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <Home className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] truncate">Home</span>
            </button>

            <button
              onClick={() => setPatientScreen('doctors')}
              className={`flex-1 min-w-0 flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'doctors' || patientScreen === 'doctor-detail'
                ? 'text-sky-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <Stethoscope className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] truncate">Doctors</span>
            </button>

            <button
              id="nav-patient-bookings"
              onClick={() => setPatientScreen('appointments')}
              className={`flex-1 min-w-0 relative flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'appointments' || patientScreen === 'telehealth'
                ? 'text-sky-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <Calendar className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] truncate">Bookings</span>
              {totalActiveBookingsCount > 0 && (
                <span className="absolute top-0 right-2 px-1 min-w-[15px] h-3.5 rounded-full bg-emerald-500 text-[9px] font-extrabold text-white flex items-center justify-center animate-pulse">
                  {totalActiveBookingsCount}
                </span>
              )}
            </button>

            <button
              id="nav-emergency"
              onClick={() => setPatientScreen('emergency')}
              className={`flex-1 min-w-0 relative flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'emergency' || patientScreen === 'blood-bank'
                ? 'text-rose-600 font-bold'
                : 'text-slate-400 hover:text-rose-600'
                }`}
            >
              <div className="relative">
                <Siren className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              </div>
              <span className="text-[9px] sm:text-[10px] truncate">Emergency</span>
            </button>

            <button
              onClick={() => setPatientScreen('lab-radiology')}
              className={`flex-1 min-w-0 flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'lab-radiology' ? 'text-sky-600 font-bold' : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <FlaskConical className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] truncate">Labs</span>
            </button>

            <button
              onClick={() => setPatientScreen('pharmacy')}
              className={`flex-1 min-w-0 flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'pharmacy' ? 'text-sky-600 font-bold' : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <Pill className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] truncate">Pharmacy</span>
            </button>

            <button
              onClick={() => setPatientScreen('records')}
              className={`flex-1 min-w-0 flex flex-col items-center gap-0.5 p-1 rounded-xl transition-colors ${patientScreen === 'records' ? 'text-sky-600 font-bold' : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <FileText className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] truncate">Records</span>
            </button>
          </nav>
        </>
      )}

      {/* AI Chatbot Drawer Component */}
      <AIChatbotDrawer />

      {/* Patient Hamburger Navigation Drawer */}
      <PatientHamburgerDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </div>
  );

  if (patientViewMode === 'mobile-frame') {
    return (
      <div className="h-[calc(100vh-64px)] w-full flex flex-col items-center justify-center bg-slate-100 sm:bg-slate-200/50 p-0 sm:p-3 overflow-hidden select-none">

        {/* Device frame container - Seamless edge-to-edge on small mobile, framed simulator on tablet/desktop */}
        <div className="w-full h-full sm:max-w-[410px] sm:max-h-[760px] sm:rounded-[48px] sm:bg-slate-900 sm:p-2.5 sm:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] sm:border-4 sm:border-slate-800 flex flex-col flex-shrink-0">
          <div className="w-full h-full sm:rounded-[38px] overflow-hidden bg-slate-50 sm:border sm:border-slate-700/40 relative flex flex-col">
            {content}
          </div>
        </div>

        <p className="text-[11px] text-slate-500 mt-1.5 text-center hidden sm:block flex-shrink-0">
          📱 <strong>Interactive Mobile Simulator</strong> — Scroll directly inside the phone screen.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <div className="bg-white rounded-3xl shadow-card border border-slate-200 overflow-hidden">
        {content}
      </div>
    </div>
  );
};
