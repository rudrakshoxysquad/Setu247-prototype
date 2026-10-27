import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Stethoscope, 
  ShieldCheck, 
  Lock, 
  Mail, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  Building, 
  Award, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  Eye,
  EyeOff,
  UserCheck
} from 'lucide-react';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';

export const DoctorAuth: React.FC = () => {
  const { loginDoctor, registerDoctor, showToast } = usePlatform();

  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [loginMethod, setLoginMethod] = useState<'email' | 'regNo'>('email');

  // Sign In inputs
  const [email, setEmail] = useState('dr.priyasharma@prancura.health');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [regNo, setRegNo] = useState('MCI-2010-89421');
  const [council, setCouncil] = useState('National Medical Commission');

  // Registration inputs
  const [docName, setDocName] = useState('');
  const [docEmail, setDocEmail] = useState('');
  const [docPhone, setDocPhone] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('Cardiology');
  const [docRegNo, setDocRegNo] = useState('');
  const [docCouncil, setDocCouncil] = useState('National Medical Commission');
  const [docQual, setDocQual] = useState('MBBS, MD');
  const [docExp, setDocExp] = useState<number>(10);
  const [docFee, setDocFee] = useState<number>(750);
  const [docClinic, setDocClinic] = useState('');
  const [docFileUploaded, setDocFileUploaded] = useState(true);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'email') {
      if (!email) {
        showToast('warning', 'Email Required', 'Please enter your professional doctor email.');
        return;
      }
      loginDoctor({ email });
    } else {
      if (!regNo) {
        showToast('warning', 'Registration Number Required', 'Please enter your Medical Council License number.');
        return;
      }
      loginDoctor({ registrationNo: regNo, council });
    }
  };

  const handleQuickDemoDoctor = () => {
    loginDoctor();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim() || !docEmail.trim() || !docRegNo.trim()) {
      showToast('warning', 'Missing Information', 'Please complete all required doctor credentials.');
      return;
    }

    registerDoctor({
      name: docName.trim(),
      email: docEmail.trim(),
      phone: docPhone.trim() || '+91 98112 00000',
      specialty: docSpecialty,
      registrationNo: docRegNo.trim(),
      council: docCouncil,
      qualification: docQual,
      experienceYears: Number(docExp) || 8,
      consultationFee: Number(docFee) || 750,
      clinicAddress: docClinic.trim() || 'Prancura Telehealth Consultation Suite'
    });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-slate-50 via-sky-50/30 to-slate-100 py-10 px-4 sm:px-6 flex flex-col justify-center items-center animate-in fade-in duration-300">
      
      {/* Brand & Portal Header */}
      <div className="text-center max-w-md mx-auto mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 via-sky-700 to-teal-600 text-white shadow-xl shadow-sky-600/20 mb-3 border border-sky-400/30">
          <Stethoscope className="w-7 h-7 stroke-[2.2]" />
        </div>
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Prancura Provider Portal
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Authorized Clinical Workspace, Telehealth Room & Digital Prescriptions
        </p>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-elevated border border-slate-200/90 max-w-lg w-full">
        
        {/* Tab Toggle: Doctor Login vs Doctor Registration */}
        <div className="flex p-1 bg-slate-100 rounded-2xl mb-6 border border-slate-200/80">
          <button
            type="button"
            id="tab-doctor-login"
            onClick={() => setAuthMode('signin')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              authMode === 'signin'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Doctor Login
          </button>
          <button
            type="button"
            id="tab-doctor-registration"
            onClick={() => setAuthMode('register')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              authMode === 'register'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Doctor Registration
          </button>
        </div>

        {authMode === 'signin' ? (
          <div>
            {/* Login Credential Mode */}
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                  loginMethod === 'email'
                    ? 'bg-sky-50 border-sky-300 text-sky-700 font-bold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Doctor Email</span>
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod('regNo')}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                  loginMethod === 'regNo'
                    ? 'bg-sky-50 border-sky-300 text-sky-700 font-bold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Medical Council Reg. No.</span>
              </button>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              {loginMethod === 'email' ? (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Doctor Email Address
                    </label>
                    <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 px-3 py-2.5 transition-all">
                      <Mail className="w-4 h-4 text-slate-400 mr-2.5" />
                      <input
                        id="doctor-login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="dr.priyasharma@prancura.health"
                        className="w-full text-xs text-slate-900 font-semibold bg-transparent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        Doctor Password
                      </label>
                      <button type="button" className="text-[10px] text-sky-600 font-semibold hover:underline">
                        Reset Password?
                      </button>
                    </div>
                    <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 px-3 py-2.5 transition-all">
                      <Lock className="w-4 h-4 text-slate-400 mr-2.5" />
                      <input
                        id="doctor-login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full text-xs text-slate-900 font-semibold bg-transparent focus:outline-none"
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
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Medical Registration / License No.
                    </label>
                    <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 px-3 py-2.5 transition-all">
                      <Award className="w-4 h-4 text-slate-400 mr-2.5" />
                      <input
                        id="doctor-login-regno"
                        type="text"
                        value={regNo}
                        onChange={(e) => setRegNo(e.target.value)}
                        placeholder="MCI-2010-89421"
                        className="w-full text-xs text-slate-900 font-bold bg-transparent focus:outline-none uppercase"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Medical Council Authority
                    </label>
                    <select
                      value={council}
                      onChange={(e) => setCouncil(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs text-slate-900 font-semibold bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-sky-500 focus:outline-none"
                    >
                      <option value="National Medical Commission">National Medical Commission (NMC / MCI)</option>
                      <option value="Delhi Medical Council">Delhi Medical Council (DMC)</option>
                      <option value="Maharashtra Medical Council">Maharashtra Medical Council (MMC)</option>
                      <option value="Karnataka Medical Council">Karnataka Medical Council (KMC)</option>
                      <option value="General Medical Council">General Medical Council (International)</option>
                    </select>
                  </div>
                </>
              )}

              <button
                id="doctor-signin-submit-btn"
                type="submit"
                className="w-full py-3 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Doctor Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick 1-Click Demo Login */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <button
                id="doctor-quick-demo-login"
                type="button"
                onClick={handleQuickDemoDoctor}
                className="w-full py-2.5 px-3 rounded-2xl bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 hover:from-sky-100 hover:to-teal-100 border border-sky-200/80 text-sky-900 text-xs font-bold flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=120"
                    alt="Dr. Priya Sharma"
                    className="w-8 h-8 rounded-full object-cover border border-sky-300"
                  />
                  <div className="text-left">
                    <span className="block text-[11px] font-extrabold text-slate-900">
                      ⚡ 1-Click Demo Doctor Login: Dr. Priya Sharma
                    </span>
                    <span className="text-[10px] text-sky-700 font-semibold">
                      Cardiology Specialist • Verified Clinical Account
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ) : (
          /* Provider Registration Form */
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-200 flex items-center gap-2.5 text-xs text-sky-900">
              <UserCheck className="w-5 h-5 text-sky-600 flex-shrink-0" />
              <p className="text-[11px] leading-tight">
                New physician applications are routed to the <strong>Super Admin Verification Queue</strong> with license and council audit.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Doctor Full Name *
                </label>
                <input
                  id="doctor-reg-name"
                  type="text"
                  required
                  placeholder="Dr. Rajesh Gupta"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Specialty *
                </label>
                <select
                  value={docSpecialty}
                  onChange={(e) => setDocSpecialty(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                >
                  <option value="Cardiology">Cardiology</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="General Medicine">General Medicine</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Gynecology">Gynecology</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Council License No. *
                </label>
                <input
                  id="doctor-reg-lic"
                  type="text"
                  required
                  placeholder="MCI-2026-99214"
                  value={docRegNo}
                  onChange={(e) => setDocRegNo(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 font-bold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none uppercase"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  State / National Council
                </label>
                <select
                  value={docCouncil}
                  onChange={(e) => setDocCouncil(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                >
                  <option value="National Medical Commission">NMC (National)</option>
                  <option value="Delhi Medical Council">Delhi Medical Council</option>
                  <option value="Maharashtra Medical Council">Maharashtra MC</option>
                  <option value="Karnataka Medical Council">Karnataka MC</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Official Email *
                </label>
                <input
                  id="doctor-reg-email"
                  type="email"
                  required
                  placeholder="doctor@hospital.org"
                  value={docEmail}
                  onChange={(e) => setDocEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Experience (Years)
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={docExp}
                  onChange={(e) => setDocExp(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Qualifications
                </label>
                <input
                  type="text"
                  placeholder="MBBS, MD, DM"
                  value={docQual}
                  onChange={(e) => setDocQual(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Consultation Fee (₹)
                </label>
                <input
                  type="number"
                  min={100}
                  step={50}
                  value={docFee}
                  onChange={(e) => setDocFee(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs text-slate-900 font-bold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Document Verification Proof Simulated Upload */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Medical License Proof (Simulated Upload)
              </label>
              <div className="p-3 border-2 border-dashed border-sky-300 rounded-2xl bg-sky-50/50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white text-sky-600 flex items-center justify-center border border-sky-200 shadow-2xs">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 text-[11px]">Medical_Council_License_Certificate.pdf</span>
                    <span className="block text-[10px] text-emerald-600 font-semibold">✓ Verified OCR Format Ready</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-white text-slate-600 px-2.5 py-1 rounded-lg border border-slate-200">
                  Ready
                </span>
              </div>
            </div>

            <button
              id="doctor-register-submit-btn"
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Complete Doctor Registration</span>
            </button>
          </form>
        )}

        {/* Pre-Login Need Help & Support Section */}
        <PreLoginHelpSupport
          portalRole="doctor"
          portalName="Medical Practitioner & Specialist"
        />

      </div>

      {/* Trust & Regulations */}
      <div className="mt-5 text-center text-[10px] text-slate-500 flex items-center gap-3">
        <span className="flex items-center gap-1 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          Telemedicine Practice Guidelines 2020 Compliant
        </span>
        <span>•</span>
        <span>MCI / NMC Verified Gateway</span>
      </div>

    </div>
  );
};
