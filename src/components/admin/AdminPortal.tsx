import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  Users, 
  CreditCard,
  Stethoscope,
  Star,
  LifeBuoy, 
  Settings, 
  ShieldAlert, 
  LogOut, 
  ArrowRight,
  TrendingUp,
  Receipt
} from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { ProviderVerification } from './ProviderVerification';
import { SupportDesk } from './SupportDesk';
import { PlatformSettings } from './PlatformSettings';
import { AdminAuth } from './AdminAuth';
import { UserDirectory } from './UserDirectory';
import { PaymentAudit } from './PaymentAudit';
import { StaffManagement } from './StaffManagement';
import { ReviewModeration } from './ReviewModeration';

export const AdminPortal: React.FC = () => {
  const { 
    adminScreen, 
    setAdminScreen, 
    setRole, 
    doctors, 
    tickets, 
    adminAuth, 
    logoutAdmin,
    registeredUsers,
    staffMembers,
    reviews
  } = usePlatform();

  if (!adminAuth.isAuthenticated) {
    return <AdminAuth />;
  }

  const pendingDocsCount = doctors.filter(d => d.verificationStatus === 'pending').length;
  const openTicketsCount = tickets.filter(t => t.status === 'Open').length;
  const onDutyStaffCount = staffMembers.filter(s => s.status === 'On Duty').length;

  const navItems = [
    { 
      id: 'dashboard' as const, 
      name: 'Executive Dashboard', 
      icon: LayoutDashboard,
      badge: null
    },
    { 
      id: 'users' as const, 
      name: 'Registered Citizens / Users', 
      icon: Users,
      badge: registeredUsers.length,
      badgeColor: 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
    },
    { 
      id: 'payments' as const, 
      name: 'Payments & Revenue Audit', 
      icon: Receipt,
      badge: 'Live',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
    },
    { 
      id: 'staff' as const, 
      name: 'Clinical Staff & Doctors', 
      icon: Stethoscope,
      badge: `${onDutyStaffCount} On Duty`,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
    },
    { 
      id: 'reviews' as const, 
      name: 'Reviews & Doctor Moderation', 
      icon: Star,
      badge: reviews.length,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    },
    { 
      id: 'verifications' as const, 
      name: 'Provider Verification', 
      icon: ShieldCheck,
      badge: pendingDocsCount > 0 ? pendingDocsCount : null,
      badgeColor: 'bg-amber-500 text-white'
    },
    { 
      id: 'support' as const, 
      name: 'Support & SLA Desk', 
      icon: LifeBuoy,
      badge: openTicketsCount > 0 ? openTicketsCount : null,
      badgeColor: 'bg-rose-500 text-white'
    },
    { 
      id: 'settings' as const, 
      name: 'Commissions & Governance', 
      icon: Settings,
      badge: null
    },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row w-full">
      
      {/* Super Admin Sidebar - Responsive Horizontal Tabs on Mobile, Vertical Sidebar on Desktop */}
      <aside className="w-full md:w-72 md:min-w-[280px] md:max-w-[280px] bg-slate-900 text-slate-300 p-3 sm:p-5 flex flex-col justify-between flex-shrink-0 border-b md:border-b-0 md:border-r border-slate-800 shadow-xl md:sticky md:top-16 md:h-[calc(100vh-64px)] md:overflow-y-auto">
        <div className="space-y-3 sm:space-y-6">
          
          {/* Admin User Info Pill */}
          <div className="p-2.5 sm:p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  {adminAuth.user?.accessLevel || 'Super Admin'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="2FA Session Active" />
                {/* Mobile Admin Logout */}
                <button
                  onClick={logoutAdmin}
                  className="md:hidden p-1 text-slate-400 hover:text-rose-400 transition-colors"
                  title="Admin Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-xs font-bold text-slate-200 mt-1 truncate">
              {adminAuth.user?.name || 'Vikram Malhotra'}
            </p>
            <p className="text-[10px] text-slate-400 truncate">
              {adminAuth.user?.roleTitle || 'Compliance & Governance Lead'}
            </p>
          </div>

          {/* Nav Items - Swipeable on mobile (< md), vertical on desktop */}
          <nav className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = adminScreen === item.id;
              return (
                <button
                  key={item.id}
                  id={`admin-nav-${item.id}`}
                  onClick={() => setAdminScreen(item.id)}
                  className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-sm font-bold'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white bg-slate-800/60 md:bg-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {item.badge !== null && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ml-1 flex-shrink-0 ${item.badgeColor || 'bg-slate-700 text-slate-200'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

        </div>

        {/* Bottom Switcher & Lock Actions (Desktop) */}
        <div className="hidden md:block pt-4 border-t border-white/10 mt-6 space-y-2">
          <button
            id="admin-signout-btn"
            onClick={logoutAdmin}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-red-950/70 hover:bg-red-900/80 text-red-200 text-xs font-bold border border-red-800/60 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Admin Logout</span>
          </button>

          <button
            onClick={() => setRole('patient')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs transition-colors cursor-pointer"
          >
            <span>Switch to Citizen App</span>
            <span className="text-sky-400 font-bold">→</span>
          </button>
          <button
            onClick={() => setRole('doctor')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs transition-colors cursor-pointer"
          >
            <span>Switch to Doctor Portal</span>
            <span className="text-teal-400 font-bold">→</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 p-3.5 sm:p-6 overflow-y-auto w-full min-w-0">
        {adminScreen === 'dashboard' && <AdminDashboard />}
        {adminScreen === 'users' && <UserDirectory />}
        {adminScreen === 'payments' && <PaymentAudit />}
        {adminScreen === 'staff' && <StaffManagement />}
        {adminScreen === 'reviews' && <ReviewModeration />}
        {adminScreen === 'verifications' && <ProviderVerification />}
        {adminScreen === 'support' && <SupportDesk />}
        {adminScreen === 'settings' && <PlatformSettings />}
      </main>

    </div>
  );
};
