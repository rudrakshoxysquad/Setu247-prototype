import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  LayoutDashboard, 
  Video, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  User, 
  LogOut, 
  CheckCircle2, 
  Bell,
  Building2
} from 'lucide-react';
import { DoctorDashboard } from './DoctorDashboard';
import { DoctorConsultationRoom } from './DoctorConsultationRoom';
import { DoctorSchedule } from './DoctorSchedule';
import { DoctorEarnings } from './DoctorEarnings';
import { DoctorPharmacyReferrals } from './DoctorPharmacyReferrals';
import { DoctorAuth } from './DoctorAuth';

export const DoctorPortal: React.FC = () => {
  const { doctorScreen, setDoctorScreen, setRole, doctorAuth, logoutDoctor, doctorRewardPoints } = usePlatform();

  if (!doctorAuth.isAuthenticated) {
    return <DoctorAuth />;
  }

  const navItems = [
    { id: 'dashboard' as const, name: 'Patient Queue & Stats', icon: LayoutDashboard },
    { id: 'consultation' as const, name: 'Telehealth Consultation', icon: Video },
    { id: 'pharmacy-referrals' as const, name: 'Pharmacy Referrals & Points', icon: Building2, badge: `${doctorRewardPoints} pts` },
    { id: 'schedule' as const, name: 'Availability & Slots', icon: Calendar },
    { id: 'earnings' as const, name: 'Earnings & Payouts', icon: DollarSign },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row">
      
      {/* Doctor Portal Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200/90 p-5 flex flex-col justify-between flex-shrink-0">
        <div className="space-y-6">
          
          {/* Doctor Info Pill */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-sky-50/70 border border-sky-100">
            <img
              src={doctorAuth.user?.avatar || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200"}
              alt={doctorAuth.user?.name || "Doctor"}
              className="w-12 h-12 rounded-2xl object-cover border border-sky-200"
            />
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-slate-900 truncate">
                {doctorAuth.user?.name || 'Dr. Priya Sharma'}
              </h3>
              <p className="text-[11px] text-sky-700 font-semibold truncate">
                {doctorAuth.user?.specialty || 'Cardiology Specialist'}
              </p>
              {doctorAuth.user?.verificationStatus === 'pending' ? (
                <div className="flex items-center gap-1 text-[10px] text-amber-600 font-bold mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span>Pending NMC Audit</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Verified Online</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = doctorScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setDoctorScreen(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 stroke-[2.2]" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800 border border-amber-200'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

        </div>

        {/* Bottom Actions: Sign Out & Role Switcher */}
        <div className="pt-4 border-t border-slate-100 mt-6 space-y-2">
          <button
            id="doctor-signout-btn"
            onClick={logoutDoctor}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Doctor Logout</span>
          </button>

          <button
            onClick={() => setRole('admin')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-medium cursor-pointer"
          >
            <span>Jump to Super Admin</span>
            <span className="text-[10px] text-sky-600 font-bold">Admin →</span>
          </button>
        </div>
      </aside>

      {/* Main Doctor Workspace */}
      <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
        {doctorScreen === 'dashboard' && <DoctorDashboard />}
        {doctorScreen === 'consultation' && <DoctorConsultationRoom />}
        {doctorScreen === 'pharmacy-referrals' && <DoctorPharmacyReferrals />}
        {doctorScreen === 'schedule' && <DoctorSchedule />}
        {doctorScreen === 'earnings' && <DoctorEarnings />}
      </main>

    </div>
  );
};
