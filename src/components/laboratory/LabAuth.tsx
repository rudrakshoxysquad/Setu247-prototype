import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabUser } from '../../types/laboratory';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import {
  FlaskConical,
  ShieldCheck,
  Lock,
  Mail,
  FileText,
  ArrowRight,
  Sparkles,
  Building2,
  Award,
  Eye,
  EyeOff,
  UserCheck,
  Microscope,
  CheckCircle2,
  Check
} from 'lucide-react';

interface LabAuthProps {
  onSuccess?: () => void;
}

export const LabAuth: React.FC<LabAuthProps> = ({ onSuccess }) => {
  const { showToast } = usePlatform();
  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [loginMethod, setLoginMethod] = useState<'email' | 'license'>('email');

  // Sign In inputs
  const [email, setEmail] = useState('pathology.head@setu247.health');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [licenseNo, setLicenseNo] = useState('MCI-PATH-2008-3921');
  const [nablCode, setNablCode] = useState('NABL-MED-2026-0914');

  // Register inputs
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<LabUser['role']>('Chief Pathologist');
  const [facilityName, setFacilityName] = useState('Setu247 Central NABL Diagnostic Laboratory');
  const [regLicense, setRegLicense] = useState('');
  const [regNabl, setRegNabl] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'email' && !email.trim()) {
      showToast('warning', 'Email Required', 'Please enter your registered laboratory email.');
      return;
    }
    if (loginMethod === 'license' && !licenseNo.trim()) {
      showToast('warning', 'License Required', 'Please enter your professional Medical Council License number.');
      return;
    }

    const user = labService.loginLab({
      email: loginMethod === 'email' ? email : 'pathology.head@setu247.health',
      licenseNo: loginMethod === 'license' ? licenseNo : 'MCI-PATH-2008-3921'
    });

    showToast('success', `Welcome Back, ${user.name}!`, `${user.role} session authenticated under ${user.facilityName}.`);
    if (onSuccess) onSuccess();
  };

  const handleQuickDemo = (roleChoice: 'pathologist' | 'technician' | 'director') => {
    let overrides: Partial<LabUser> = {};
    if (roleChoice === 'pathologist') {
      overrides = {
        name: 'Dr. Meenakshi Iyer, MD',
        role: 'Chief Pathologist',
        email: 'pathology.head@setu247.health',
        licenseNo: 'MCI-PATH-2008-3921'
      };
    } else if (roleChoice === 'technician') {
      overrides = {
        name: 'Suresh Patil (Senior MLT)',
        role: 'Senior Lab Technician',
        email: 'suresh.patil@setu247.health',
        licenseNo: 'AIMS-TECH-4819'
      };
    } else {
      overrides = {
        name: 'Dr. Anand Sen, PhD',
        role: 'Lab Operations Director',
        email: 'lab.director@setu247.health',
        licenseNo: 'NABL-DIR-2026-102'
      };
    }

    const user = labService.loginLab(overrides);
    showToast('success', `Signed In as ${user.name}`, `Access granted to clinical laboratory operating suite.`);
    if (onSuccess) onSuccess();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !regEmail.trim() || !regLicense.trim()) {
      showToast('warning', 'Missing Details', 'Please fill in your name, professional email, and license number.');
      return;
    }

    const user = labService.registerLab({
      name: name.trim().startsWith('Dr.') || role !== 'Chief Pathologist' ? name.trim() : `Dr. ${name.trim()}`,
      email: regEmail.trim(),
      phone: phone.trim() || '+91 98000 11223',
      role,
      facilityName: facilityName.trim() || 'Setu247 Central Diagnostic Facility',
      licenseNo: regLicense.trim(),
      nablAccreditationNo: regNabl.trim() || 'NABL-MED-2026-991'
    });

    showToast('success', 'Laboratory Registration Complete', `Account created for ${user.name}. Accreditation audit logged.`);
    if (onSuccess) onSuccess();
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-slate-50 via-purple-50/30 to-slate-100 py-10 px-4 sm:px-6 flex flex-col justify-center items-center animate-fadeIn">
      
      {/* Brand Header */}
      <div className="text-center max-w-md mx-auto mb-6">
        <div className="flex items-center justify-center mb-3">
          <img
            src="/setu247-logo.png"
            alt="Setu 247 — Connecting Healthcare | 24*7"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </div>
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Diagnostic Laboratory Suite
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1 font-medium">
          ISO-15189 Accredited Pathologist & Technician Clinical Portal
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative">
        
        {/* Toggle Mode: Sign In vs Register */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => setAuthMode('signin')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              authMode === 'signin'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Staff Login
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('register')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              authMode === 'register'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Facility Onboarding / Register
          </button>
        </div>

        {authMode === 'signin' ? (
          <div>
            {/* Login Method Toggle */}
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-4 pb-2 border-b border-slate-100">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-extrabold">Login Credentials</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLoginMethod('email')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    loginMethod === 'email' ? 'bg-sky-100 text-sky-800' : 'hover:text-slate-900'
                  }`}
                >
                  Work Email
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMethod('license')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    loginMethod === 'license' ? 'bg-sky-100 text-sky-800' : 'hover:text-slate-900'
                  }`}
                >
                  NABL / Council ID
                </button>
              </div>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              {loginMethod === 'email' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Laboratory Work Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. pathologist@setu247.health"
                      className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Pathologist / Medical Council License
                    </label>
                    <div className="relative">
                      <Award className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={licenseNo}
                        onChange={(e) => setLicenseNo(e.target.value)}
                        placeholder="MCI-PATH-2008-XXXX"
                        className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium uppercase font-mono"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      NABL Center Accreditation Ref
                    </label>
                    <input
                      type="text"
                      value={nablCode}
                      onChange={(e) => setNablCode(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-700"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Secure Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Authorize & Unlock Lab Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Quick Demo Logins */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block mb-2 text-center">
                Instant Demo Access (Single Click)
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo('pathologist')}
                  className="p-2 rounded-xl border border-sky-200 bg-sky-50/60 hover:bg-sky-100/70 text-sky-900 text-left transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-black uppercase text-sky-700 block">Chief Pathologist</span>
                  <span className="text-[11px] font-bold text-slate-800 truncate block">Dr. M. Iyer</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('technician')}
                  className="p-2 rounded-xl border border-teal-200 bg-teal-50/60 hover:bg-teal-100/70 text-teal-900 text-left transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-black uppercase text-teal-700 block">Senior MLT</span>
                  <span className="text-[11px] font-bold text-slate-800 truncate block">S. Patil</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('director')}
                  className="p-2 rounded-xl border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/70 text-indigo-900 text-left transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-black uppercase text-indigo-700 block">Lab Director</span>
                  <span className="text-[11px] font-bold text-slate-800 truncate block">Dr. A. Sen</span>
                </button>
              </div>
            </div>

          </div>
        ) : (
          /* Registration Form */
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name with Title
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Rohan Saxena, MD"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Professional Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
                >
                  <option value="Chief Pathologist">Chief Pathologist</option>
                  <option value="Senior Lab Technician">Senior MLT</option>
                  <option value="Lab Operations Director">Lab Director</option>
                  <option value="Phlebotomy Lead">Phlebotomy Lead</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contact Mobile
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Institutional Email
              </label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="lab@setu247.health"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Clinical Facility / Diagnostic Center Name
              </label>
              <input
                type="text"
                value={facilityName}
                onChange={(e) => setFacilityName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Medical Council / MLT License
                </label>
                <input
                  type="text"
                  value={regLicense}
                  onChange={(e) => setRegLicense(e.target.value)}
                  placeholder="MCI-XXXX-XXXX"
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  NABL Accreditation ID
                </label>
                <input
                  type="text"
                  value={regNabl}
                  onChange={(e) => setRegNabl(e.target.value)}
                  placeholder="NABL-MED-XXXX"
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 mt-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer"
            >
              Complete Registration & Enter Lab
            </button>
          </form>
        )}

        <PreLoginHelpSupport
          portalRole="laboratory"
          portalName="Diagnostic Laboratory & Pathology"
        />
      </div>

      {/* Accreditation Footer */}
      <div className="flex items-center gap-4 text-[11px] text-slate-400 mt-6">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
          <span>ISO 15189:2022 Validated</span>
        </span>
        <span>•</span>
        <span>NABH & CAP Aligned Quality Assurance</span>
      </div>

    </div>
  );
};
