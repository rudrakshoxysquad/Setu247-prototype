import React, { useState } from 'react';
import { useImaging } from '../../hooks/useImaging';
import { RadiologyUser } from '../../types/imaging';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import {
  Scan,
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
  CheckCircle2,
  Layers,
  Radio,
  Zap,
  Activity,
  Check
} from 'lucide-react';

interface RadiologyAuthProps {
  onSuccess?: () => void;
}

export const RadiologyAuth: React.FC<RadiologyAuthProps> = ({ onSuccess }) => {
  const { currentUser, login, register, logout } = useImaging();
  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [loginMethod, setLoginMethod] = useState<'email' | 'license'>('email');

  // Sign In inputs
  const [email, setEmail] = useState('radiology.head@setu247.health');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [licenseNo, setLicenseNo] = useState('MCI-RAD-2009-4821');

  // Register inputs
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<RadiologyUser['role']>('Chief Radiologist');
  const [facilityName, setFacilityName] = useState('Setu247 Central Imaging Pavilion & Diagnostic Wing');
  const [regLicense, setRegLicense] = useState('');
  const [aerbCode, setAerbCode] = useState('');

  // Status message
  const [notice, setNotice] = useState<string | null>(null);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'email' && !email.trim()) {
      setNotice('Please enter your registered institutional email.');
      return;
    }
    if (loginMethod === 'license' && !licenseNo.trim()) {
      setNotice('Please enter your Medical Council Registration number.');
      return;
    }

    login({
      email: loginMethod === 'email' ? email : 'radiology.head@setu247.health',
      licenseNo: loginMethod === 'license' ? licenseNo : 'MCI-RAD-2009-4821',
      role: 'Chief Radiologist'
    });

    setNotice('Welcome back! Verified session authenticated.');
    if (onSuccess) onSuccess();
  };

  const handleQuickDemo = (roleChoice: 'radiologist' | 'technologist' | 'sonologist' | 'billing') => {
    let r: RadiologyUser['role'] = 'Chief Radiologist';
    let mail = 'radiology.head@setu247.health';
    let lic = 'MCI-RAD-2009-4821';

    if (roleChoice === 'technologist') {
      r = 'CT/MRI Lead Technologist';
      mail = 'mri.lead@setu247.health';
      lic = 'AERB-RT-2015-9921';
    } else if (roleChoice === 'sonologist') {
      r = 'Ultrasound Sonologist';
      mail = 'usg.lead@setu247.health';
      lic = 'MCI-DMRD-2012-7714';
    } else if (roleChoice === 'billing') {
      r = 'Imaging Receptionist & Billing';
      mail = 'billing.imaging@setu247.health';
      lic = 'STAFF-ADM-2022-019';
    }

    login({ email: mail, licenseNo: lic, role: r });
    setNotice(`Signed in as demo ${r}.`);
    if (onSuccess) onSuccess();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNotice('Please provide your full professional name.');
      return;
    }
    if (!regEmail.trim()) {
      setNotice('Institutional email address is required.');
      return;
    }

    register({
      name,
      role,
      email: regEmail,
      licenseNo: regLicense || 'MCI-RAD-2026-PENDING',
      facilityName,
      aerbRegistrationNo: aerbCode || 'AERB/MED/2026/PENDING'
    });

    setNotice(`Account registered successfully for ${name}.`);
    if (onSuccess) onSuccess();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Active Session Card if user is already authenticated */}
      {currentUser.isAuthenticated && (
        <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-card border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl border-2 border-sky-200 object-cover shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Authenticated Session
                </span>
                <span className="text-xs text-slate-500">
                  AERB: <strong className="text-slate-900">{currentUser.aerbRegistrationNo}</strong>
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{currentUser.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {currentUser.role} • {currentUser.facilityName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => logout()}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-all cursor-pointer"
            >
              Sign Out
            </button>
            <button
              onClick={() => {
                setAuthMode('signin');
                handleQuickDemo('radiologist');
              }}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer"
            >
              Switch Role
            </button>
          </div>
        </div>
      )}

      {/* Main Authentication Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header Banner */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-600 text-white flex items-center justify-center shadow-md shadow-sky-600/20">
              <Scan className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Radiology & Imaging Staff Portal
              </h1>
              <p className="text-xs text-slate-500">
                AERB Radiation Safety & NABH Accredited Diagnostic Console
              </p>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center bg-slate-200/80 p-1 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setAuthMode('signin')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${authMode === 'signin'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Staff Sign In
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${authMode === 'register'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Register Facility / Staff
            </button>
          </div>
        </div>

        {/* Notice feedback */}
        {notice && (
          <div className="m-6 mb-0 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        <div className="p-6">
          {authMode === 'signin' ? (
            /* Sign In Mode */
            <div className="space-y-6">
              {/* Quick Preset Selector for Easy Demo Testing */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                  Quick Demo 1-Click Role Login:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('radiologist')}
                    className="p-2.5 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 text-slate-900 text-left transition-all cursor-pointer hover:shadow-xs group"
                  >
                    <span className="font-bold text-xs block text-sky-700">Chief Radiologist</span>
                    <span className="text-[10px] text-slate-500 block truncate">Dr. Vikramaditya Sen</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemo('technologist')}
                    className="p-2.5 rounded-xl border border-purple-200 bg-white hover:bg-purple-50 text-purple-950 text-left transition-all cursor-pointer hover:shadow-xs group"
                  >
                    <span className="font-bold text-xs block text-purple-700">CT/MRI Lead Tech</span>
                    <span className="text-[10px] text-slate-500 block truncate">Naveen Kumar</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemo('sonologist')}
                    className="p-2.5 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-950 text-left transition-all cursor-pointer hover:shadow-xs group"
                  >
                    <span className="font-bold text-xs block text-emerald-700">Sonologist</span>
                    <span className="text-[10px] text-slate-500 block truncate">Dr. M. Sundaram</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemo('billing')}
                    className="p-2.5 rounded-xl border border-amber-200 bg-white hover:bg-amber-50 text-amber-950 text-left transition-all cursor-pointer hover:shadow-xs group"
                  >
                    <span className="font-bold text-xs block text-amber-700">Billing & Reception</span>
                    <span className="text-[10px] text-slate-500 block truncate">Anita Rao</span>
                  </button>
                </div>
              </div>

              {/* Login Method Toggle */}
              <div className="flex items-center gap-4 border-b border-slate-100 pb-2">
                <button
                  type="button"
                  onClick={() => setLoginMethod('email')}
                  className={`text-xs font-bold pb-1 cursor-pointer transition-colors ${loginMethod === 'email' ? 'text-sky-600 border-b-2 border-sky-600' : 'text-slate-500 hover:text-slate-800'
                    }`}
                >
                  Sign in with Institutional Email
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMethod('license')}
                  className={`text-xs font-bold pb-1 cursor-pointer transition-colors ${loginMethod === 'license' ? 'text-sky-600 border-b-2 border-sky-600' : 'text-slate-500 hover:text-slate-800'
                    }`}
                >
                  Sign in with Medical Council Reg / AERB ID
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSignIn} className="space-y-4 max-w-xl">
                {loginMethod === 'email' ? (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-sky-600" />
                      Institutional Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="e.g. radiology.head@setu247.health"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-sky-600" />
                      Medical Registration No. / AERB Safety Code
                    </label>
                    <input
                      type="text"
                      value={licenseNo}
                      onChange={e => setLicenseNo(e.target.value)}
                      placeholder="e.g. MCI-RAD-2009-4821"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-mono"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-sky-600" />
                    Workstation Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-indigo-500 hover:to-sky-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all cursor-pointer"
                >
                  Authenticate & Open Diagnostic Workstation
                </button>
              </form>
            </div>
          ) : (
            /* Registration Mode */
            <form onSubmit={handleRegister} className="space-y-4 max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Full Professional Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Dr. Rajeshwari Varma, MD"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Department Role *</label>
                  <select
                    value={role}
                    onChange={e => setRole(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-semibold"
                  >
                    <option value="Chief Radiologist">Chief Radiologist</option>
                    <option value="Senior Consultant Radiologist">Senior Consultant Radiologist</option>
                    <option value="CT/MRI Lead Technologist">CT/MRI Lead Technologist</option>
                    <option value="Ultrasound Sonologist">Ultrasound Sonologist</option>
                    <option value="Imaging Receptionist & Billing">Imaging Receptionist & Billing</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Institutional Email *</label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={e => setRegEmail(e.target.value)}
                    placeholder="e.g. r.varma@setu247.health"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Contact Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Medical Council Reg No.</label>
                  <input
                    type="text"
                    value={regLicense}
                    onChange={e => setRegLicense(e.target.value)}
                    placeholder="e.g. MCI-RAD-2026-9014"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">AERB Radiation Safety Code</label>
                  <input
                    type="text"
                    value={aerbCode}
                    onChange={e => setAerbCode(e.target.value)}
                    placeholder="e.g. AERB/MED/RAD-2026/8941"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Associated Imaging Center / Hospital Facility</label>
                <input
                  type="text"
                  value={facilityName}
                  onChange={e => setFacilityName(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-indigo-500 hover:to-sky-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all cursor-pointer mt-2"
              >
                Register & Initialize Department Profile
              </button>
            </form>
          )}

          {/* Pre-Login Need Help & Support Section */}
          <PreLoginHelpSupport
            portalRole="radiology"
            portalName="Radiology & Advanced Imaging Center"
          />
        </div>
      </div>
    </div>
  );
};
