import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { useImaging } from '../../hooks/useImaging';
import { ImagingServiceItem, ImagingOrder, ImagingAppointment, ImagingDoctorReferral } from '../../types/imaging';
import { ImagingDashboard } from './ImagingDashboard';
import { ImagingServiceCatalog } from './ImagingServiceCatalog';
import { CreateImagingOrder } from './CreateImagingOrder';
import { ImagingScheduleCalendar } from './ImagingScheduleCalendar';
import { ImagingWorklist } from './ImagingWorklist';
import { ImagingBillingPayment } from './ImagingBillingPayment';
import { ImagingDoctorReferrals } from './ImagingDoctorReferrals';
import { RadiologyAuth } from './RadiologyAuth';
import {
  LayoutDashboard,
  Layers,
  PlusCircle,
  Calendar,
  FileText,
  Receipt,
  Stethoscope,
  UserCheck,
  Scan,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
  RotateCcw,
  LogOut,
  Lock,
  ChevronRight,
  Activity,
  LifeBuoy
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';

export type RadiologyTab =
  | 'dashboard'
  | 'catalog'
  | 'create-order'
  | 'schedule'
  | 'worklist'
  | 'billing'
  | 'referrals'
  | 'auth'
  | 'support';

export const RadiologyPortal: React.FC = () => {
  const { setRole, showToast } = usePlatform();
  const { stats, currentUser, logout, resetToDefault } = useImaging();
  const [activeTab, setActiveTab] = useState<RadiologyTab>('dashboard');

  // Inter-tab state passing
  const [preselectedServiceForOrder, setPreselectedServiceForOrder] = useState<ImagingServiceItem | null>(null);
  const [selectedOrderForWorklist, setSelectedOrderForWorklist] = useState<ImagingOrder | null>(null);

  const handleSelectServiceForOrder = (service: ImagingServiceItem) => {
    setPreselectedServiceForOrder(service);
    setActiveTab('create-order');
  };

  const handleSelectOrderFromDashboard = (order: ImagingOrder) => {
    setSelectedOrderForWorklist(order);
    setActiveTab('worklist');
  };

  const handleBookReferral = (referral: ImagingDoctorReferral) => {
    setActiveTab('create-order');
  };

  const handleLogout = () => {
    logout();
    showToast('info', 'Radiology Console Locked', 'Logged out of diagnostic workstation.');
  };

  // Sidebar navigation items
  const navItems = [
    { id: 'dashboard' as const, name: 'Worklist & KPIs', icon: LayoutDashboard },
    { id: 'catalog' as const, name: 'Modality Catalog', icon: Layers, badge: '8 Modalities' },
    { id: 'create-order' as const, name: 'Create Imaging Order', icon: PlusCircle },
    { id: 'schedule' as const, name: 'Appointment Schedule', icon: Calendar, count: stats.scheduledExaminations },
    { id: 'worklist' as const, name: 'Worklist & Reports', icon: FileText, count: stats.reportsPending, countLabel: 'Pending' },
    { id: 'billing' as const, name: 'Payment & Billing', icon: Receipt, count: stats.pendingInvoicesCount, countLabel: 'Due' },
    { id: 'referrals' as const, name: 'Doctor Referrals', icon: Stethoscope, count: stats.activeDoctorReferralsCount },
    { id: 'auth' as const, name: 'Login & Registration', icon: UserCheck },
    { id: 'support' as const, name: 'Support & Helpdesk', icon: LifeBuoy }
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row">

      {/* Left Sidebar Navigation - Responsive Horizontal Tabs on Mobile, Vertical Sidebar on Desktop */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200/90 p-3 sm:p-5 flex flex-col justify-between flex-shrink-0 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:self-start md:overflow-y-auto no-scrollbar">
        <div className="space-y-3 sm:space-y-5">

          {/* Active Radiology Staff Profile Pill */}
          <div className="p-2.5 sm:p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100 shadow-2xs">
            <div className="flex items-center justify-between md:justify-start gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200"}
                  alt={currentUser?.name || "Radiology Staff"}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl object-cover border border-sky-200 shadow-xs flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-black text-slate-900 truncate">
                    {currentUser?.name || 'Dr. Vikramaditya Sen, MD'}
                  </h3>
                  <p className="text-[11px] text-sky-700 font-bold truncate">
                    {currentUser?.role || 'Chief Radiologist'}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>AERB & PACS Online</span>
                  </div>
                </div>
              </div>

              {/* Mobile Logout Quick Trigger */}
              <button
                onClick={handleLogout}
                className="md:hidden p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                title="Lock Workstation"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sidebar Navigation Links */}
          <nav className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
            <span className="hidden md:block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 px-3.5 mb-1.5">
              Diagnostic Imaging Suite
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
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <Icon className="w-4 h-4 stroke-[2.2] flex-shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {item.badge && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ml-1 flex-shrink-0 ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                      {item.badge}
                    </span>
                  )}

                  {typeof item.count === 'number' && item.count > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ml-1 flex-shrink-0 ${isActive
                        ? 'bg-white/20 text-white'
                        : item.id === 'worklist'
                          ? 'bg-amber-100 text-amber-800'
                          : item.id === 'billing'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-sky-100 text-sky-800'
                      }`}>
                      {item.count} {item.countLabel || ''}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Actions (Desktop) */}
        <div className="hidden md:block pt-4 border-t border-slate-100 mt-6 space-y-2">
          {stats.urgentQueueCount > 0 && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
                <span>Urgent Queue</span>
              </span>
              <span className="font-extrabold px-1.5 py-0.2 bg-rose-200 text-rose-900 rounded-full text-[10px]">
                {stats.urgentQueueCount}
              </span>
            </div>
          )}

          <button
            onClick={() => resetToDefault()}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Demo Data</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Workstation</span>
          </button>

          <button
            onClick={() => setRole('hospital')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-medium cursor-pointer"
          >
            <span>Jump to Hospital EHR</span>
            <span className="text-[10px] text-teal-600 font-bold">Hospital →</span>
          </button>

          <button
            onClick={() => setRole('laboratory')}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-medium cursor-pointer"
          >
            <span>Jump to Laboratory</span>
            <span className="text-[10px] text-purple-600 font-bold">Lab →</span>
          </button>
        </div>
      </aside>

      {/* Main Diagnostic Imaging Workspace */}
      <main className="flex-1 p-3.5 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* 1. Department Dashboard */}
        {activeTab === 'dashboard' && (
          <ImagingDashboard
            onNavigateTab={(tab) => setActiveTab(tab as any)}
            onSelectOrder={handleSelectOrderFromDashboard}
            onSelectAppointment={() => setActiveTab('schedule')}
          />
        )}

        {/* 2. Service Catalog */}
        {activeTab === 'catalog' && (
          <ImagingServiceCatalog
            onSelectServiceForOrder={handleSelectServiceForOrder}
          />
        )}

        {/* 3. Create Imaging Order */}
        {activeTab === 'create-order' && (
          <CreateImagingOrder
            initialService={preselectedServiceForOrder}
            onOrderCreated={() => { }}
            onNavigateTab={(tab) => setActiveTab(tab as any)}
          />
        )}

        {/* 4. Appointment Scheduling */}
        {activeTab === 'schedule' && (
          <ImagingScheduleCalendar
            onNavigateTab={(tab) => setActiveTab(tab as any)}
          />
        )}

        {/* 5. Worklist & Reports */}
        {activeTab === 'worklist' && (
          <ImagingWorklist
            onNavigateTab={(tab) => setActiveTab(tab as any)}
            selectedOrderProp={selectedOrderForWorklist}
          />
        )}

        {/* 6. Payment & Billing Records */}
        {activeTab === 'billing' && (
          <ImagingBillingPayment />
        )}

        {/* 7. Doctor Referral Management */}
        {activeTab === 'referrals' && (
          <ImagingDoctorReferrals
            onNavigateToOrder={handleBookReferral}
          />
        )}

        {/* 8. Staff Login & Facility Registration */}
        {activeTab === 'auth' && (
          <RadiologyAuth
            onSuccess={() => setActiveTab('dashboard')}
          />
        )}

        {/* 9. Support & Helpdesk */}
        {activeTab === 'support' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
            <UserSupportCenter userRole="radiology" />
          </div>
        )}
      </main>
    </div>
  );
};
