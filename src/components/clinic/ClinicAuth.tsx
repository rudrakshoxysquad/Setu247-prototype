import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Building,
  Lock,
  Mail,
  Phone,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileText,
  Upload,
  ArrowRight,
  Clock,
  MapPin,
  Check,
  Stethoscope,
  Layers
} from 'lucide-react';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';

export const ClinicAuth: React.FC = () => {
  const { loginClinic, showToast } = usePlatform();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('director@careplusclinics.setu247.com');
  const [loginPassword, setLoginPassword] = useState('CarePlus#2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Registration form state
  const [regName, setRegName] = useState('CarePlus Multi-Specialty Clinics & Polyclinics');
  const [regType, setRegType] = useState('Multi-Specialty Polyclinic');
  const [regContactPerson, setRegContactPerson] = useState('Dr. Arvind Mehta');
  const [regEmail, setRegEmail] = useState('director@careplusclinics.setu247.com');
  const [regPhone, setRegPhone] = useState('+91 (022) 4892-1100');
  const [regAddress, setRegAddress] = useState('CarePlus Central Tower, 4th Floor, BKC, Mumbai 400051');
  const [regLicense, setRegLicense] = useState('CLN-2024-MH-8921');
  const [regDoctorsCount, setRegDoctorsCount] = useState('6');
  const [regBranchesCount, setRegBranchesCount] = useState('3');
  const [regHours, setRegHours] = useState('08:00 AM - 09:00 PM');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Outpatient Consultations',
    'Diagnostic ECG & Ultrasound',
    'Minor Day Procedures',
    'Pharmacy Dispensing',
    'Pediatric Immunization'
  ]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableServicesList = [
    'Outpatient Consultations',
    'Diagnostic ECG & Ultrasound',
    'Minor Day Procedures',
    'Pharmacy Dispensing',
    'Pediatric Immunization',
    'Digital Radiology / X-Ray',
    'Physiotherapy & Rehab',
    'Telehealth Consultations'
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier || !loginPassword) {
      showToast('error', 'Authentication Failed', 'Please provide a valid clinic email/phone and password.');
      return;
    }
    loginClinic({
      email: loginIdentifier,
      name: regName
    });
  };

  const handleFillDemo = () => {
    setLoginIdentifier('director@careplusclinics.setu247.com');
    setLoginPassword('CarePlus#2026');
    showToast('info', 'Demo Credentials Loaded', 'Click Sign In to access CarePlus Clinic Management Portal.');
  };

  const handleToggleService = (srv: string) => {
    setSelectedServices(prev => 
      prev.includes(srv) ? prev.filter(s => s !== srv) : [...prev, srv]
    );
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      showToast('warning', 'Terms Required', 'Please accept the Setu247 Clinic Network Healthcare Provider agreement.');
      return;
    }
    setIsSubmitted(true);
    showToast('success', 'Registration Submitted', 'CarePlus registration received. Clinic verification state pending review.');
  };

  const handleFinishRegistrationLogin = () => {
    loginClinic({
      name: regName,
      contactPerson: regContactPerson,
      email: regEmail,
      phone: regPhone,
      licenseNumber: regLicense,
      verificationStatus: 'Pending Verification'
    });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 p-6 text-white text-center relative overflow-hidden">
          <div className="inline-flex items-center justify-center bg-white rounded-2xl px-4 py-2 mx-auto mb-3 shadow-md">
            <img
              src="/setu247-logo.png"
              alt="Setu 247 — Connecting Healthcare | 24*7"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/20 text-white border border-white/20">
              Clinic Suite
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black mt-2 tracking-tight">
            Clinic Management Portal
          </h2>
          <p className="text-xs text-sky-100 mt-1 max-w-md mx-auto">
            Centralized operations, multi-branch appointment workflows, electronic prescriptions, and verified billing.
          </p>
        </div>

        {/* Tab Switcher */}
        {!isSubmitted && (
          <div className="flex border-b border-slate-200 bg-slate-50/60 p-1.5 gap-1.5">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === 'login'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign In to Clinic
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === 'register'
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Register New Clinic Network
            </button>
          </div>
        )}

        <div className="p-6">
          {/* TAB 1: LOGIN */}
          {authMode === 'login' && !isSubmitted && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-sky-900">Pre-configured Demo Account</p>
                  <p className="text-[11px] text-sky-700">CarePlus Multi-Specialty Clinics & Polyclinics (3 Branches)</p>
                </div>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Fill Demo
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Clinic Email or Official Phone
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="e.g. director@careplusclinics.setu247.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    required
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Administrator Password
                  </label>
                  <button
                    type="button"
                    onClick={() => showToast('info', 'Demo Password Assistance', 'Demo password is pre-filled as "CarePlus#2026".')}
                    className="text-xs font-semibold text-sky-600 hover:text-sky-700"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter security password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    required
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-slate-400 hover:text-slate-600 absolute right-3 top-2.5"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-sky-600 focus:ring-sky-500"
                  />
                  <span>Remember this clinic terminal for 30 days</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <span>Sign In to Clinic Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <p className="text-xs text-slate-500">
                  New clinic or healthcare polyclinic group?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className="font-bold text-sky-600 hover:underline"
                  >
                    Register Organization
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* TAB 2: REGISTRATION */}
          {authMode === 'register' && !isSubmitted && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Clinic / Organization Name
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Clinic Specialization Type
                  </label>
                  <select
                    value={regType}
                    onChange={(e) => setRegType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white"
                  >
                    <option>Multi-Specialty Polyclinic</option>
                    <option>Day Care & Ambulatory Surgical Center</option>
                    <option>Cardiovascular & Diabetes Center</option>
                    <option>Pediatric & Maternal Care Clinic</option>
                    <option>Orthopedics & Sports Rehab Center</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Medical Director / Contact Person
                  </label>
                  <input
                    type="text"
                    value={regContactPerson}
                    onChange={(e) => setRegContactPerson(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    State Health License / Registration No.
                  </label>
                  <input
                    type="text"
                    value={regLicense}
                    onChange={(e) => setRegLicense(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Direct Phone Line
                  </label>
                  <input
                    type="text"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Headquarter Address & City
                </label>
                <input
                  type="text"
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Doctors
                  </label>
                  <input
                    type="number"
                    value={regDoctorsCount}
                    onChange={(e) => setRegDoctorsCount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Branches
                  </label>
                  <input
                    type="number"
                    value={regBranchesCount}
                    onChange={(e) => setRegBranchesCount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Hours
                  </label>
                  <input
                    type="text"
                    value={regHours}
                    onChange={(e) => setRegHours(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Services Offered
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {availableServicesList.map(srv => {
                    const isChecked = selectedServices.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => handleToggleService(srv)}
                        className={`p-2 rounded-xl text-left text-xs flex items-center justify-between border transition-all ${
                          isChecked
                            ? 'bg-sky-50 border-sky-300 text-sky-900 font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span className="truncate pr-1">{srv}</span>
                        {isChecked ? <Check className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Upload Placeholder */}
              <div className="p-3.5 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 text-center">
                <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-700">Upload Clinic License & NABH Certificate</p>
                <p className="text-[10px] text-slate-500">PDF, JPG up to 15MB. (Simulated in Prototype Demo)</p>
              </div>

              <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-600 pt-1">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="rounded text-sky-600 focus:ring-sky-500 mt-0.5"
                  required
                />
                <span>
                  I confirm that all medical registrations, doctor credentials, and branch licenses provided are valid and comply with Clinical Establishments Act regulations.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Submit Clinic Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* REGISTRATION CONFIRMATION SCREEN */}
          {isSubmitted && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
                  Status: Pending Verification
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-3">
                  Clinic Application Submitted Successfully!
                </h3>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  Your organization <strong>{regName}</strong> has been enrolled in the Setu247 Network with temporary Demo ID <strong>CLN-DEMO-2026</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Director:</span>
                  <span className="font-semibold text-slate-900">{regContactPerson}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Registered Branches:</span>
                  <span className="font-semibold text-slate-900">{regBranchesCount} Centers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Doctors Count:</span>
                  <span className="font-semibold text-slate-900">{regDoctorsCount} Physicians</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Super Admin Audit:</span>
                  <span className="font-semibold text-amber-600">Pending Council Document Review</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleFinishRegistrationLogin}
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Launch Interactive Clinic Portal Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Pre-Login Need Help & Support Section */}
          <PreLoginHelpSupport
            portalRole="clinic"
            portalName="Clinic & Polyclinic Network"
          />

        </div>
      </div>
    </div>
  );
};
