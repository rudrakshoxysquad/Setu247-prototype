import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ShieldAlert, 
  ShieldCheck, 
  KeyRound, 
  Lock, 
  Mail, 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Server, 
  Fingerprint,
  Eye,
  EyeOff,
  Cpu,
  AlertTriangle
} from 'lucide-react';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';

export const AdminAuth: React.FC = () => {
  const { loginAdmin, showToast } = usePlatform();

  const [email, setEmail] = useState('compliance@prancura.health');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  
  // 2FA TOTP code
  const [twoFactorCode, setTwoFactorCode] = useState(['8', '8', '4', '9', '2', '0']);
  const [requires2FA, setRequires2FA] = useState(false);

  const handleStepOne = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('warning', 'Admin ID Required', 'Please enter your authorized administrative email.');
      return;
    }
    setRequires2FA(true);
    showToast('info', '2FA Prompt Initiated', 'Time-based Authenticator code required. Use demo code 884920.');
  };

  const handleStepTwoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin({
      email,
      twoFactorEnabled: true
    });
  };

  const handleQuickDemoAdmin = () => {
    loginAdmin();
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 text-slate-800 py-10 px-4 sm:px-6 flex flex-col justify-center items-center relative overflow-hidden animate-in fade-in duration-300">
      
      {/* Background Decorative Tech Subtle Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl pointer-events-none" />

      {/* Admin Security Header */}
      <div className="text-center max-w-md mx-auto mb-6 relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 via-sky-700 to-indigo-700 text-white shadow-xl shadow-sky-600/20 mb-3 border border-sky-400/30">
          <ShieldAlert className="w-7 h-7 stroke-[2.2]" />
        </div>
        
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Prancura Super Admin Login
          </h1>
          <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
            2FA Protected
          </span>
        </div>
        
        <p className="text-xs text-slate-500 mt-1">
          Ecosystem Governance, Provider Licensure & Compliance Audit Center
        </p>
      </div>

      {/* Terminal Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200 max-w-md w-full relative z-10 text-slate-800">
        
        {/* Compliance Warning Banner */}
        <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 mb-5 flex items-start gap-2.5 text-xs text-sky-900">
          <Terminal className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-slate-700">
            <strong>Restricted Access:</strong> All doctor approvals, system overrides, and commission adjustments are permanently recorded in the ISO-27001 audit ledger.
          </p>
        </div>

        {!requires2FA ? (
          /* Step 1: Admin Email & Master Key */
          <form onSubmit={handleStepOne} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Authorized Executive Email
              </label>
              <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 px-3 py-2.5 transition-all">
                <Mail className="w-4 h-4 text-slate-400 mr-2.5" />
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="compliance@prancura.health"
                  className="w-full text-xs text-slate-900 font-medium bg-transparent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Master Security Password
                </label>
                <span className="text-[10px] text-slate-400 font-mono">256-bit AES</span>
              </div>
              <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 px-3 py-2.5 transition-all">
                <Lock className="w-4 h-4 text-slate-400 mr-2.5" />
                <input
                  id="admin-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs text-slate-900 font-medium bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <button
              id="admin-proceed-2fa-btn"
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-1"
            >
              <Fingerprint className="w-4 h-4" />
              <span>Verify Password & Request 2FA</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </form>
        ) : (
          /* Step 2: 2FA TOTP Code Screen */
          <form onSubmit={handleStepTwoSubmit} className="space-y-4 animate-in fade-in">
            <div className="text-center space-y-1">
              <div className="inline-flex p-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 mb-1">
                <KeyRound className="w-5 h-5 animate-pulse" />
              </div>
              <p className="text-xs font-bold text-slate-900">Enter 6-Digit Authenticator Code</p>
              <p className="text-[11px] text-slate-500">
                Generated from your registered hardware authenticator for <span className="text-sky-700 font-semibold">{email}</span>
              </p>
            </div>

            {/* 6 Digit TOTP input grid */}
            <div className="flex justify-center gap-2 my-3">
              {twoFactorCode.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const copy = [...twoFactorCode];
                    copy[idx] = e.target.value.slice(-1);
                    setTwoFactorCode(copy);
                  }}
                  className="w-10 h-12 text-center text-lg font-mono font-extrabold rounded-xl bg-slate-50 border border-slate-200 text-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] px-1 text-slate-500">
              <button
                type="button"
                onClick={() => setRequires2FA(false)}
                className="hover:text-slate-800 underline cursor-pointer"
              >
                ← Back to Password
              </button>
              <button
                type="button"
                onClick={() => {
                  setTwoFactorCode(['8', '8', '4', '9', '2', '0']);
                  showToast('info', 'Demo 2FA Populated', 'Code 884920 auto-filled.');
                }}
                className="text-sky-600 font-bold hover:underline cursor-pointer"
              >
                Use Demo 2FA (884920)
              </button>
            </div>

            <button
              id="admin-verify-2fa-btn"
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-600 via-sky-500 to-teal-500 hover:from-sky-700 hover:to-teal-600 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Complete Admin Login</span>
            </button>
          </form>
        )}

        {/* 1-Click Instant Demo Access */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <button
            id="admin-quick-demo-login"
            type="button"
            onClick={handleQuickDemoAdmin}
            className="w-full py-2.5 px-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left flex items-center justify-between transition-all group cursor-pointer shadow-2xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center border border-sky-200">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[11px] font-extrabold text-slate-900">
                  ⚡ 1-Click Demo Admin Login: Vikram Malhotra
                </span>
                <span className="text-[10px] text-slate-500">
                  Chief Compliance Officer • Root Access
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-600 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Pre-Login Need Help & Support Section */}
        <PreLoginHelpSupport
          portalRole="admin"
          portalName="Super Admin & Compliance"
        />

      </div>

      {/* Security Accreditation Badges */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[10px] text-slate-500 relative z-10">
        <span className="flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5 text-emerald-600" />
          SOC-2 Type II Certified
        </span>
        <span>•</span>
        <span className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-sky-600" />
          ABDM Sandbox Production Ready
        </span>
        <span>•</span>
        <span>Zero-Trust Architecture</span>
      </div>

    </div>
  );
};
