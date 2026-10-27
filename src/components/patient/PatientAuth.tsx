import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Activity, 
  Smartphone, 
  Mail, 
  Lock, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  KeyRound, 
  User, 
  Droplet, 
  CheckCircle2, 
  Eye, 
  EyeOff,
  HeartPulse,
  IdCard,
  QrCode
} from 'lucide-react';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';

export const PatientAuth: React.FC = () => {
  const { loginPatient, registerPatient, showToast } = usePlatform();

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [loginMethod, setLoginMethod] = useState<'otp' | 'password' | 'abha'>('otp');

  // Sign In State
  const [phone, setPhone] = useState('9876543210');
  const [email, setEmail] = useState('arjun.sharma@prancura.in');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [abhaId, setAbhaId] = useState('91-8849-2011-4029');
  
  // OTP flow simulation
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['8', '8', '4', '9']);
  const [countdown, setCountdown] = useState(45);

  // Sign Up State
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regBlood, setRegBlood] = useState('O+');
  const [regAge, setRegAge] = useState<number>(30);
  const [regGender, setRegGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [regPassword, setRegPassword] = useState('');
  const [linkAbha, setLinkAbha] = useState(true);

  // Handlers
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      showToast('warning', 'Invalid Mobile Number', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpSent(true);
    showToast('info', 'OTP Sent', `Verification code sent to +91 ${phone}. Use demo code: 8849.`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    loginPatient({
      phone: `+91 ${phone}`,
    });
  };

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('warning', 'Email Required', 'Please enter your registered email address.');
      return;
    }
    loginPatient({ email });
  };

  const handleAbhaLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!abhaId) {
      showToast('warning', 'ABHA ID Required', 'Please enter your 14-digit ABHA Number.');
      return;
    }
    loginPatient({ abhaId });
  };

  const handleQuickDemoLogin = () => {
    loginPatient();
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regPhone.trim() || !regEmail.trim()) {
      showToast('warning', 'Missing Details', 'Please complete all required fields.');
      return;
    }
    registerPatient({
      name: regName.trim(),
      phone: regPhone.startsWith('+91') ? regPhone : `+91 ${regPhone}`,
      email: regEmail.trim(),
      bloodGroup: regBlood,
      age: Number(regAge) || 28,
      gender: regGender,
      abhaId: linkAbha ? `91-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}` : undefined
    });
  };

  return (
    <div className="min-h-full py-4 px-3 sm:px-6 flex flex-col justify-center animate-in fade-in duration-300">
      
      {/* Brand Header */}
      <div className="text-center mb-5">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white shadow-lg shadow-sky-500/25 mb-2.5">
          <Activity className="w-6 h-6 stroke-[2.2]" />
        </div>
        <div className="flex items-center justify-center gap-1.5">
          <h1 className="font-extrabold text-2xl tracking-tight text-slate-900">
            Prancura
          </h1>
          <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 border border-sky-200">
            Care
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          User Health Portal & Ayushman Bharat Gateway
        </p>
      </div>

      {/* Main Card Container */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-elevated border border-slate-200/90 max-w-md mx-auto w-full">
        
        {/* Toggle Mode: User Login vs User Registration */}
        <div className="flex p-1 bg-slate-100 rounded-2xl mb-5 border border-slate-200/80">
          <button
            type="button"
            id="tab-user-login"
            onClick={() => { setAuthMode('signin'); setOtpSent(false); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              authMode === 'signin'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            id="tab-user-registration"
            onClick={() => setAuthMode('signup')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              authMode === 'signup'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Registration
          </button>
        </div>

        {authMode === 'signin' ? (
          <div>
            {/* Login Method Pills */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-50 rounded-xl mb-4 border border-slate-100 text-[11px] font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => { setLoginMethod('otp'); setOtpSent(false); }}
                className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1 ${
                  loginMethod === 'otp' ? 'bg-sky-600 text-white shadow-2xs font-bold' : 'hover:bg-slate-200/60'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile OTP</span>
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod('password')}
                className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1 ${
                  loginMethod === 'password' ? 'bg-sky-600 text-white shadow-2xs font-bold' : 'hover:bg-slate-200/60'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Password</span>
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod('abha')}
                className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1 ${
                  loginMethod === 'abha' ? 'bg-sky-600 text-white shadow-2xs font-bold' : 'hover:bg-slate-200/60'
                }`}
              >
                <IdCard className="w-3.5 h-3.5" />
                <span>ABHA ID</span>
              </button>
            </div>

            {/* Method 1: Mobile Number OTP */}
            {loginMethod === 'otp' && (
              <div>
                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Registered Mobile Number
                      </label>
                      <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 transition-all overflow-hidden">
                        <span className="px-3 py-2.5 text-xs font-bold text-slate-600 bg-slate-100/80 border-r border-slate-200">
                          🇮🇳 +91
                        </span>
                        <input
                          id="patient-login-phone"
                          type="tel"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          placeholder="98765 43210"
                          className="flex-1 px-3 py-2.5 text-xs text-slate-900 font-semibold bg-transparent focus:outline-none"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">
                        We'll send a 4-digit verification code to this phone
                      </p>
                    </div>

                    <button
                      id="patient-send-otp-btn"
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <span>Send Verification Code</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in">
                    <div className="text-center">
                      <p className="text-xs text-slate-600">
                        Code sent to <span className="font-bold text-slate-900">+91 {phone}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="text-[10px] text-sky-600 font-bold hover:underline mt-0.5 inline-block"
                      >
                        Change Phone Number
                      </button>
                    </div>

                    {/* 4 Digit OTP boxes */}
                    <div className="flex justify-center gap-2.5 my-2">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => {
                            const val = e.target.value.slice(-1);
                            const copy = [...otpDigits];
                            copy[idx] = val;
                            setOtpDigits(copy);
                          }}
                          className="w-12 h-12 text-center text-lg font-extrabold rounded-2xl bg-slate-50 border-2 border-sky-400 focus:bg-white focus:outline-none text-sky-700 shadow-xs"
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-[11px] px-1">
                      <span className="text-slate-400">Resend code in {countdown}s</span>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpDigits(['8', '8', '4', '9']);
                          showToast('info', 'Demo OTP Filled', 'Code 8849 automatically populated.');
                        }}
                        className="text-sky-600 font-bold hover:underline"
                      >
                        Use Demo OTP (8849)
                      </button>
                    </div>

                    <button
                      id="patient-verify-otp-btn"
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Verify & User Login</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Method 2: Email & Password */}
            {loginMethod === 'password' && (
              <form onSubmit={handlePasswordLogin} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 transition-all px-3 py-2">
                    <Mail className="w-4 h-4 text-slate-400 mr-2" />
                    <input
                      id="patient-login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="arjun.sharma@prancura.in"
                      className="w-full text-xs text-slate-900 bg-transparent focus:outline-none font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                      Password
                    </label>
                    <button type="button" className="text-[10px] text-sky-600 hover:underline">
                      Forgot?
                    </button>
                  </div>
                  <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 transition-all px-3 py-2">
                    <Lock className="w-4 h-4 text-slate-400 mr-2" />
                    <input
                      id="patient-login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full text-xs text-slate-900 bg-transparent focus:outline-none font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <button
                  id="patient-login-submit-btn"
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-1"
                >
                  <span>User Login with Password</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            {/* Method 3: ABHA Health ID */}
            {loginMethod === 'abha' && (
              <form onSubmit={handleAbhaLogin} className="space-y-3">
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
                  <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IdCard className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold">Ayushman Bharat Digital Health Mission</span>
                    <p className="text-[10px] text-amber-800 leading-tight mt-0.5">
                      Fast, passwordless authentication using your National 14-digit ABHA card number.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    ABHA Number / ABHA Address
                  </label>
                  <input
                    id="patient-login-abha"
                    type="text"
                    value={abhaId}
                    onChange={(e) => setAbhaId(e.target.value)}
                    placeholder="91-8849-2011-4029"
                    className="w-full px-3 py-2.5 text-xs text-slate-900 font-bold bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <button
                  id="patient-login-abha-btn"
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>User Login via ABHA Gateway</span>
                </button>
              </form>
            )}

            {/* One Click Instant Demo Sign-In */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <button
                id="patient-quick-demo-login"
                type="button"
                onClick={handleQuickDemoLogin}
                className="w-full py-2.5 px-3 rounded-2xl bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 hover:from-sky-100 hover:to-teal-100 border border-sky-200/80 text-sky-800 text-xs font-bold flex items-center justify-between transition-all group shadow-2xs"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-[11px] font-extrabold text-slate-900">
                      ⚡ 1-Click Demo User Login: Arjun Sharma
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Pre-loaded with visits, medical records & insurance
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ) : (
          /* Create Account / Sign Up Form */
          <form onSubmit={handleSignUpSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Legal Name *
              </label>
              <input
                id="patient-reg-name"
                type="text"
                required
                placeholder="e.g. Pooja Verma"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile Number *
                </label>
                <input
                  id="patient-reg-phone"
                  type="tel"
                  required
                  placeholder="9876543210"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Blood Group
                </label>
                <select
                  value={regBlood}
                  onChange={(e) => setRegBlood(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                >
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Age
                </label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={regAge}
                  onChange={(e) => setRegAge(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Gender
                </label>
                <select
                  value={regGender}
                  onChange={(e) => setRegGender(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address *
              </label>
              <input
                id="patient-reg-email"
                type="email"
                required
                placeholder="pooja.verma@example.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Create Secure Password
              </label>
              <input
                type="password"
                placeholder="Minimum 8 characters"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={linkAbha}
                onChange={(e) => setLinkAbha(e.target.checked)}
                className="mt-0.5 rounded text-sky-600 focus:ring-sky-500"
              />
              <span className="text-[11px] text-slate-600 leading-tight">
                Automatically generate & link Ayushman Bharat Health Account (ABHA ID) for electronic health records.
              </span>
            </label>

            <button
              id="patient-register-submit-btn"
              type="submit"
              className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Complete User Registration</span>
            </button>
          </form>
        )}

        {/* Pre-Login Need Help & Support Section */}
        <PreLoginHelpSupport
          portalRole="patient"
          portalName="Citizen & Patient"
        />

      </div>

      {/* Trust & Compliance Badge */}
      <div className="mt-4 flex items-center justify-center gap-3 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          256-Bit SSL Encrypted
        </span>
        <span>•</span>
        <span>ABDM Compliant</span>
        <span>•</span>
        <span>HIPAA Aligned</span>
      </div>

    </div>
  );
};
