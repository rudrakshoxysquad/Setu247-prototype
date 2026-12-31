import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentUserRole } from '../../types/equipment';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import {
  HeartHandshake,
  ShieldCheck,
  PackageCheck,
  Users,
  LogIn,
  UserPlus,
  Sparkles,
  Building2,
  Heart,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowRight,
  Truck,
  RotateCcw
} from 'lucide-react';

interface EquipmentWelcomeAuthProps {
  onAuthenticated: () => void;
}

export const EquipmentWelcomeAuth: React.FC<EquipmentWelcomeAuthProps> = ({ onAuthenticated }) => {
  const { stats, switchDemoUser, login, register } = useEquipmentHub();
  const [authMode, setAuthMode] = useState<'welcome' | 'login' | 'register'>('welcome');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordSubmitted, setForgotPasswordSubmitted] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('ananya.roy@setu247-hub.org');
  const [loginPassword, setLoginPassword] = useState('demo1234');
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');

  // Register form state
  const [regData, setRegData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'requester' as EquipmentUserRole,
    organizationName: '',
    city: 'Bangalore',
    state: 'Karnataka',
    address: '',
    acceptTerms: false
  });
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const handleDemoSwitch = (role: 'admin' | 'donor' | 'requester' | 'organization') => {
    switchDemoUser(role);
    onAuthenticated();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail.trim()) {
      setLoginError('Please enter your email address.');
      return;
    }
    if (!loginPassword) {
      setLoginError('Please enter your password.');
      return;
    }
    const success = login(loginEmail);
    if (success) {
      onAuthenticated();
    } else {
      setLoginError('Account not found with this email. You can register or use demo accounts below.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!regData.name.trim()) errors.name = 'Full name is required';
    if (!regData.email.trim()) errors.email = 'Valid email is required';
    if (!regData.phone.trim()) errors.phone = 'Phone number is required';
    if (!regData.password || regData.password.length < 6) errors.password = 'Password must be at least 6 characters';
    if (regData.password !== regData.confirmPassword) errors.confirmPassword = 'Passwords do not match';
    if ((regData.role === 'hospital' || regData.role === 'ngo' || regData.role === 'provider') && !regData.organizationName.trim()) {
      errors.organizationName = 'Organization name is required for institutional accounts';
    }
    if (!regData.acceptTerms) errors.acceptTerms = 'You must accept the terms and privacy notice';

    if (Object.keys(errors).length > 0) {
      setRegErrors(errors);
      return;
    }

    let accountType = 'Individual Requester / Patient Caregiver';
    if (regData.role === 'donor') accountType = 'Individual Donor';
    else if (regData.role === 'hospital') accountType = 'Hospital or Clinic';
    else if (regData.role === 'ngo') accountType = 'Healthcare NGO / Nonprofit';
    else if (regData.role === 'provider') accountType = 'Medical Equipment Provider';

    register({
      name: regData.name,
      email: regData.email,
      phone: regData.phone,
      accountType,
      organizationName: regData.organizationName || undefined,
      city: regData.city,
      state: regData.state,
      address: regData.address || undefined
    });

    setRegisterSuccess(true);
    setTimeout(() => {
      onAuthenticated();
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Banner & Demo Accounts Bar */}
      <div className="max-w-4xl mx-auto w-full mb-6">
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-semibold tracking-wide">
                <HeartHandshake className="w-4 h-4 text-emerald-300" />
                <span>Setu247 Healthcare Ecosystem</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Medical Equipment Resource Hub
              </h1>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Connecting vital medical equipment with patients, caregivers, clinics, and non-profit healthcare organizations. Facilitating transparent donation, clinical inspection, and equitable distribution.
              </p>
            </div>

            {/* Impact Metric Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-shrink-0">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 text-center">
                <div className="text-2xl font-black text-white">{stats.availableEquipment}</div>
                <div className="text-[11px] font-medium text-emerald-200">Available Units</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 text-center">
                <div className="text-2xl font-black text-emerald-200">{stats.requestsFulfilled}</div>
                <div className="text-[11px] font-medium text-emerald-200">Fulfilled Requests</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 text-center col-span-2 sm:col-span-1">
                <div className="text-2xl font-black text-teal-200">{stats.totalDonations}</div>
                <div className="text-[11px] font-medium text-emerald-200">Donations Received</div>
              </div>
            </div>
          </div>

          {/* 1-Click Demo Persona Fast-Access Strip */}
          <div className="mt-6 pt-5 border-t border-white/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <span className="text-xs font-extrabold text-emerald-100 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                Instant Demo Access (Switch Perspective With 1 Click)
              </span>
              <span className="text-[11px] text-emerald-200">No registration needed to evaluate</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                id="demo-user-donor"
                onClick={() => handleDemoSwitch('donor')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 transition-all text-left cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/30 flex items-center justify-center text-emerald-200 group-hover:scale-105 transition-transform">
                  <Heart className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">Ramesh Sharma</div>
                  <div className="text-[10px] text-emerald-200">Individual Donor</div>
                </div>
              </button>

              <button
                id="demo-user-requester"
                onClick={() => handleDemoSwitch('requester')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 transition-all text-left cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-500/30 flex items-center justify-center text-sky-200 group-hover:scale-105 transition-transform">
                  <Users className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">Priya Patel</div>
                  <div className="text-[10px] text-sky-200">Patient Caregiver</div>
                </div>
              </button>

              <button
                id="demo-user-org"
                onClick={() => handleDemoSwitch('organization')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 transition-all text-left cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/30 flex items-center justify-center text-purple-200 group-hover:scale-105 transition-transform">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">St. Jude Clinic</div>
                  <div className="text-[10px] text-purple-200">Hospital / NGO</div>
                </div>
              </button>

              <button
                id="demo-user-admin"
                onClick={() => handleDemoSwitch('admin')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border-2 border-amber-300/60 transition-all text-left cursor-pointer group shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/30 flex items-center justify-center text-amber-200 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">Dr. Ananya Roy</div>
                  <div className="text-[10px] text-amber-200 font-semibold">Hub Administrator</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Authentication Card */}
      <div className="max-w-md mx-auto w-full bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50/70 p-1.5 m-3 rounded-2xl">
          <button
            onClick={() => setAuthMode('welcome')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${authMode === 'welcome'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
              }`}
          >
            How It Works
          </button>
          <button
            id="tab-btn-login"
            onClick={() => setAuthMode('login')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${authMode === 'login'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
              }`}
          >
            Log In
          </button>
          <button
            id="tab-btn-register"
            onClick={() => setAuthMode('register')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${authMode === 'register'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
              }`}
          >
            Create Account
          </button>
        </div>

        {/* Tab 1: Welcome & How It Works */}
        {authMode === 'welcome' && (
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-black text-slate-900">How the Resource Hub Works</h2>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">Donate Equipment</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Submit new or pre-owned equipment with photos and maintenance records.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100">
                  <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">Clinical Safety Inspection</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Hub biomedical specialists verify functionality, sanitation, and calibration before listing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
                  <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">Request & Handover</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Patients, hospitals, and clinics request items and coordinate seamless pickup or delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                id="welcome-login-btn"
                onClick={() => setAuthMode('login')}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Log In</span>
              </button>
              <button
                id="welcome-register-btn"
                onClick={() => setAuthMode('register')}
                className="flex-1 py-3 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-300 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Account</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Login Screen */}
        {authMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            <div>
              <h2 className="text-lg font-black text-slate-900">Account Log In</h2>
              <p className="text-xs text-slate-500">Sign in to manage your donations or equipment requests</p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  id="login-email-input"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <input
                    id="login-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setShowForgotPasswordModal(true)}
                  className="text-emerald-700 font-bold hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <button
              id="submit-login-btn"
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Log In to Hub</span>
            </button>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-500">Don't have an account yet? </span>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                Create Account
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Registration Screen */}
        {authMode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div>
              <h2 className="text-lg font-black text-slate-900">Create an Account</h2>
              <p className="text-xs text-slate-500">Register as a donor, healthcare institution, or requester</p>
            </div>

            {registerSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-bold animate-pulse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Account registered successfully! Redirecting to dashboard...</span>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Account Type *</label>
                <select
                  value={regData.role}
                  onChange={(e) => setRegData({ ...regData, role: e.target.value as EquipmentUserRole })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                >
                  <option value="donor">Individual Equipment Donor</option>
                  <option value="requester">Individual Requester / Patient Caregiver</option>
                  <option value="hospital">Hospital or Clinical Center</option>
                  <option value="ngo">Healthcare NGO / Charitable Trust</option>
                  <option value="provider">Medical Equipment Provider / Distributor</option>
                </select>
              </div>

              {(regData.role === 'hospital' || regData.role === 'ngo' || regData.role === 'provider') && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Organization Name *</label>
                  <input
                    type="text"
                    value={regData.organizationName}
                    onChange={(e) => setRegData({ ...regData, organizationName: e.target.value })}
                    placeholder="e.g., St. Jude Community Health Trust"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                  {regErrors.organizationName && <p className="text-[11px] text-rose-600 mt-1">{regErrors.organizationName}</p>}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={regData.name}
                  onChange={(e) => setRegData({ ...regData, name: e.target.value })}
                  placeholder="e.g., Rajesh Kumar"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
                {regErrors.name && <p className="text-[11px] text-rose-600 mt-1">{regErrors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={regData.email}
                    onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                  {regErrors.email && <p className="text-[11px] text-rose-600 mt-1">{regErrors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={regData.phone}
                    onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                  {regErrors.phone && <p className="text-[11px] text-rose-600 mt-1">{regErrors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    value={regData.city}
                    onChange={(e) => setRegData({ ...regData, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">State *</label>
                  <input
                    type="text"
                    value={regData.state}
                    onChange={(e) => setRegData({ ...regData, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
                  <input
                    type="password"
                    value={regData.password}
                    onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                    placeholder="Min 6 characters"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                  {regErrors.password && <p className="text-[11px] text-rose-600 mt-1">{regErrors.password}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    value={regData.confirmPassword}
                    onChange={(e) => setRegData({ ...regData, confirmPassword: e.target.value })}
                    placeholder="Re-enter password"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                  {regErrors.confirmPassword && <p className="text-[11px] text-rose-600 mt-1">{regErrors.confirmPassword}</p>}
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={regData.acceptTerms}
                    onChange={(e) => setRegData({ ...regData, acceptTerms: e.target.checked })}
                    className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>
                    I accept the prototype's Terms of Service and acknowledge that all donations undergo formal clinical inspection before redistribution.
                  </span>
                </label>
                {regErrors.acceptTerms && <p className="text-[11px] text-rose-600 mt-1">{regErrors.acceptTerms}</p>}
              </div>
            </div>

            <button
              id="submit-register-btn"
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer mt-4"
            >
              <UserPlus className="w-4 h-4" />
              <span>Complete Registration</span>
            </button>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-500">Already have an account? </span>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                Log In
              </button>
            </div>
          </form>
        )}

        {/* Pre-Login Need Help & Support Section */}
        <div className="px-6 pb-6">
          <PreLoginHelpSupport
            portalRole="equipment"
            portalName="Medical Equipment Resource Hub"
          />
        </div>
      </div>

      {/* Forgot Password Simulated Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Simulated Password Reset</h3>
            <p className="text-xs text-slate-600 mb-4">
              Enter your email to receive a prototype password recovery link.
            </p>

            {forgotPasswordSubmitted ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span>Simulated reset link sent to {forgotEmail || 'your email'}. Check your demo inbox.</span>
                </div>
                <button
                  onClick={() => {
                    setShowForgotPasswordModal(false);
                    setForgotPasswordSubmitted(false);
                    setForgotEmail('');
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                >
                  Return to Login
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowForgotPasswordModal(false)}
                    className="flex-1 py-2 rounded-xl border border-slate-300 text-xs text-slate-700 font-bold hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setForgotPasswordSubmitted(true)}
                    className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                  >
                    Send Reset Link
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
