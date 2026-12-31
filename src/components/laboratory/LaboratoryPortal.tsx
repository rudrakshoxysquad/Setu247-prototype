import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  LayoutDashboard,
  Barcode,
  FlaskConical,
  FileCheck2,
  Tag,
  Calendar,
  Stethoscope,
  FileText,
  CreditCard,
  Settings,
  Printer,
  ChevronRight,
  ShieldCheck,
  User,
  LogOut,
  Building2,
  Activity,
  Bell,
  Lock,
  LifeBuoy
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { LabDashboard } from './LabDashboard';
import { LabAuth } from './LabAuth';
import { LabPackagesPricing } from './LabPackagesPricing';
import { LabAppointmentScheduling } from './LabAppointmentScheduling';
import { LabDoctorReferrals } from './LabDoctorReferrals';
import { LabBillingPayment } from './LabBillingPayment';
import { LabReportsCenter } from './LabReportsCenter';
import { LabReportPreview } from './LabReportPreview';
import { LabSampleReceiving } from './LabSampleReceiving';
import { LabResultEntry } from './LabResultEntry';
import { LabPathologistVerification } from './LabPathologistVerification';
import { LabTestCatalogAdmin } from './LabTestCatalogAdmin';
import { labService } from '../../services/labService';

export type LaboratoryTab =
  | 'dashboard'
  | 'sample-receiving'
  | 'result-entry'
  | 'verification'
  | 'packages-pricing'
  | 'appointments'
  | 'doctor-referrals'
  | 'reports'
  | 'billing-payments'
  | 'admin-catalog'
  | 'report-preview'
  | 'support';

export const LaboratoryPortal: React.FC = () => {
  const { setRole, showToast } = usePlatform();
  const [authStatus, setAuthStatus] = useState(labService.getAuthStatus());
  const [activeTab, setActiveTab] = useState<LaboratoryTab>('dashboard');
  const [selectedOrderId, setSelectedOrderId] = useState<string>('ORD-2026-8801');

  useEffect(() => {
    const unsub = labService.subscribe(() => {
      setAuthStatus(labService.getAuthStatus());
    });
    return () => unsub();
  }, []);

  const handleLogout = () => {
    labService.logoutLab();
    showToast('info', 'Laboratory Console Locked', 'Logged out of diagnostic workstation.');
  };

  // If not logged in, show clinical LabAuth screen
  if (!authStatus.isAuthenticated) {
    return <LabAuth onSuccess={() => setAuthStatus(labService.getAuthStatus())} />;
  }

  const currentUser = authStatus.user;

  const navItems = [
    { id: 'dashboard' as const, name: 'Worklist & KPIs', icon: LayoutDashboard },
    { id: 'packages-pricing' as const, name: 'Packages & Pricing', icon: Tag },
    { id: 'appointments' as const, name: 'Appointments & Phlebotomy', icon: Calendar },
    { id: 'doctor-referrals' as const, name: 'Doctor Referrals', icon: Stethoscope },
    { id: 'reports' as const, name: 'Diagnostic Reports', icon: FileText },
    { id: 'billing-payments' as const, name: 'Billing & Invoices', icon: CreditCard },
    { id: 'sample-receiving' as const, name: 'Sample Intake / Scan', icon: Barcode },
    { id: 'result-entry' as const, name: 'Result Entry & Flagging', icon: FlaskConical },
    { id: 'verification' as const, name: 'Pathologist Verification', icon: FileCheck2 },
    { id: 'admin-catalog' as const, name: 'Test Catalog & Ranges', icon: Settings },
    { id: 'support' as const, name: 'Support & Helpdesk', icon: LifeBuoy },
  ];

  const handleSelectOrder = (
    orderId: string,
    targetScreen?: 'sample-receiving' | 'result-entry' | 'verification' | 'report-preview'
  ) => {
    setSelectedOrderId(orderId);
    if (targetScreen) {
      if (targetScreen === 'report-preview') {
        setActiveTab('reports');
      } else {
        setActiveTab(targetScreen);
      }
    }
  };

  const selectedOrder = labService.getOrderById(selectedOrderId) || labService.getOrders()[0];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row">

      {/* Laboratory Sidebar Navigation - Responsive Horizontal Tabs on Mobile, Vertical Sidebar on Desktop */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200/90 p-3 sm:p-5 flex flex-col justify-between flex-shrink-0 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:self-start md:overflow-y-auto no-scrollbar">
        <div className="space-y-3 sm:space-y-5">

          {/* Active Lab Staff Profile Pill */}
          <div className="p-2.5 sm:p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100 shadow-2xs">
            <div className="flex items-center justify-between md:justify-start gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1594824813583-05452f4ce2fa?auto=format&fit=crop&q=80&w=200"}
                  alt={currentUser?.name || "Lab Staff"}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl object-cover border border-sky-200 shadow-xs flex-shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-xs font-black text-slate-900 truncate">
                    {currentUser?.name || 'Dr. Meenakshi Iyer, MD'}
                  </h3>
                  <p className="text-[11px] text-sky-700 font-bold truncate">
                    {currentUser?.role || 'Chief Pathologist'}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>NABL Authorized</span>
                  </div>
                </div>
              </div>

              {/* Mobile Logout Quick Trigger */}
              <button
                onClick={handleLogout}
                className="md:hidden p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                title="Lock Lab Session"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
            <span className="hidden md:block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 px-3.5 mb-1.5">
              Laboratory Operating Suite
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer whitespace-nowrap md:whitespace-normal ${isActive
                      ? 'bg-sky-600 text-white shadow-xs font-bold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                    }`}
                >
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <Icon className="w-4 h-4 stroke-[2.2] flex-shrink-0" />
                    <span>{item.name}</span>
                  </div>
                  {item.id === 'verification' && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ml-1.5 flex-shrink-0 ${isActive ? 'bg-white/20 text-white' : 'bg-sky-100 text-sky-800'
                      }`}>
                      {labService.getDashboardStats().awaitingVerification}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

        </div>

        {/* Bottom Actions: Sign Out & Role Switchers (Desktop) */}
        <div className="hidden md:block pt-4 border-t border-slate-100 mt-6 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Lab Session</span>
          </button>

          <button
            onClick={() => setRole('doctor')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-medium cursor-pointer"
          >
            <span>Jump to Doctor Portal</span>
            <span className="text-[10px] text-sky-600 font-bold">Doctor →</span>
          </button>

          <button
            onClick={() => setRole('patient')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-medium cursor-pointer"
          >
            <span>Jump to Patient App</span>
            <span className="text-[10px] text-teal-600 font-bold">Patient →</span>
          </button>
        </div>
      </aside>

      {/* Main Laboratory Workspace */}
      <main className="flex-1 p-3.5 sm:p-6 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* 1. Dashboard Worklist */}
        {activeTab === 'dashboard' && (
          <LabDashboard
            onSelectOrder={handleSelectOrder}
            onNavigateTab={(tab) => setActiveTab(tab as LaboratoryTab)}
          />
        )}

        {/* 2. Packages & Pricing */}
        {activeTab === 'packages-pricing' && <LabPackagesPricing />}

        {/* 3. Appointment Scheduling */}
        {activeTab === 'appointments' && <LabAppointmentScheduling />}

        {/* 4. Doctor Referral Management */}
        {activeTab === 'doctor-referrals' && <LabDoctorReferrals />}

        {/* 5. Diagnostic Reports Center */}
        {activeTab === 'reports' && <LabReportsCenter />}

        {/* 6. Payment & Billing Records */}
        {activeTab === 'billing-payments' && <LabBillingPayment />}

        {/* 7. Report Preview Direct */}
        {activeTab === 'report-preview' && (
          <LabReportPreview
            order={selectedOrder}
            onClose={() => setActiveTab('dashboard')}
          />
        )}

        {/* 8. Sample Intake / Scan */}
        {activeTab === 'sample-receiving' && (
          <LabSampleReceiving
            onOrderProcessed={(orderId, nextAction) => {
              setSelectedOrderId(orderId);
              if (nextAction === 'result-entry') {
                setActiveTab('result-entry');
              } else {
                setActiveTab('dashboard');
              }
            }}
          />
        )}

        {/* 9. Result Entry & Auto-Flagging */}
        {activeTab === 'result-entry' && (
          <LabResultEntry
            initialOrderId={selectedOrderId}
            onSubmitSuccess={(orderId) => {
              setSelectedOrderId(orderId);
              setActiveTab('verification');
            }}
          />
        )}

        {/* 10. Pathologist Verification */}
        {activeTab === 'verification' && (
          <LabPathologistVerification
            onVerificationComplete={(orderId) => {
              setSelectedOrderId(orderId);
              setActiveTab('reports');
            }}
          />
        )}

        {/* 11. Test Catalog & Reference Ranges Admin */}
        {activeTab === 'admin-catalog' && <LabTestCatalogAdmin />}

        {/* 12. Support & Helpdesk */}
        {activeTab === 'support' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
            <UserSupportCenter userRole="laboratory" />
          </div>
        )}
      </main>

    </div>
  );
};
