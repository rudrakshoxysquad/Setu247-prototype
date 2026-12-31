import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentItem } from '../../types/equipment';
import { EquipmentWelcomeAuth } from './EquipmentWelcomeAuth';
import { EquipmentDashboard } from './EquipmentDashboard';
import { EquipmentCatalog } from './EquipmentCatalog';
import { DonateEquipmentWorkflow } from './DonateEquipmentWorkflow';
import { RequestEquipmentWorkflow } from './RequestEquipmentWorkflow';
import { MyDonationsView } from './MyDonationsView';
import { MyRequestsView } from './MyRequestsView';
import { AdminManagementView } from './AdminManagementView';
import { HandoverLogisticsView } from './HandoverLogisticsView';
import { MessagesNotificationsView } from './MessagesNotificationsView';
import { ProfileSettingsView } from './ProfileSettingsView';
import {
  LayoutDashboard,
  Layers,
  Heart,
  FileText,
  PackageCheck,
  ShieldCheck,
  Truck,
  Bell,
  UserCheck,
  RotateCcw,
  Sparkles,
  Building2,
  Users,
  ChevronRight,
  LogOut,
  User,
  HeartHandshake,
  BarChart3,
  PlusCircle,
  LifeBuoy
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';

export type EquipmentTab =
  | 'dashboard'
  | 'catalog'
  | 'donate'
  | 'my-donations'
  | 'request'
  | 'my-requests'
  | 'admin-inventory'
  | 'admin-donations'
  | 'admin-requests'
  | 'admin-analytics'
  | 'handover'
  | 'messages'
  | 'profile'
  | 'auth'
  | 'support';

export const EquipmentHubPortal: React.FC = () => {
  const { showToast } = usePlatform();
  const {
    currentUser,
    stats,
    notifications,
    switchDemoUser,
    logout,
    resetToDefault
  } = useEquipmentHub();

  const [activeTab, setActiveTab] = useState<EquipmentTab>('dashboard');
  const [selectedItemForDetails, setSelectedItemForDetails] = useState<EquipmentItem | null>(null);

  const unreadAlerts = notifications.filter(n => !n.read).length;
  const isAdmin = currentUser.role === 'admin';
  const isDonor = currentUser.role === 'donor';
  const isRequester = currentUser.role === 'requester';
  const isOrg = currentUser.role === 'hospital' || currentUser.role === 'ngo' || currentUser.role === 'provider';

  const handleSelectItemForDetails = (item: EquipmentItem) => {
    setSelectedItemForDetails(item);
    setActiveTab('catalog');
  };

  const handleResetData = () => {
    resetToDefault();
    showToast('info', 'Prototype Reset', 'Equipment Hub demo data refreshed to initial state.');
  };

  const handleLogout = () => {
    logout();
    setActiveTab('auth');
    showToast('info', 'Session Ended', 'Logged out of Equipment Hub.');
  };

  // Sidebar navigation tailored by role
  const navItems = [
    { id: 'dashboard' as const, name: 'Overview', icon: LayoutDashboard },
    { id: 'catalog' as const, name: 'Browse Equipment', icon: Layers, badge: `${stats.availableEquipment} units` },

    // Donor / Org specific
    ...((isDonor || isOrg || isAdmin) ? [
      { id: 'donate' as const, name: 'Donate Equipment', icon: PlusCircle },
      { id: 'my-donations' as const, name: 'My Donations', icon: Heart }
    ] : []),

    // Requester / Org specific
    ...((isRequester || isOrg || isAdmin) ? [
      { id: 'request' as const, name: 'Request Equipment', icon: FileText },
      { id: 'my-requests' as const, name: 'My Requests', icon: PackageCheck, count: stats.requestsAwaitingAction }
    ] : []),

    // Admin exclusive
    ...(isAdmin ? [
      { id: 'admin-inventory' as const, name: 'Inventory Management', icon: PackageCheck },
      { id: 'admin-donations' as const, name: 'Donation Review & QA', icon: ShieldCheck, count: stats.donationsAwaitingReview, alert: stats.donationsAwaitingReview > 0 },
      { id: 'admin-requests' as const, name: 'Request Matching', icon: Sparkles },
      { id: 'admin-analytics' as const, name: 'Reports & Analytics', icon: BarChart3 }
    ] : []),

    // Shared operational tabs
    { id: 'handover' as const, name: 'Logistics & Handover', icon: Truck },
    { id: 'messages' as const, name: 'Alerts & Messages', icon: Bell, count: unreadAlerts },
    { id: 'profile' as const, name: 'Profile & Settings', icon: User },
    { id: 'auth' as const, name: 'Account / Demo Access', icon: UserCheck },
    { id: 'support' as const, name: 'Support & Helpdesk', icon: LifeBuoy }
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row">

      {/* LEFT SIDEBAR NAVIGATION - Responsive Horizontal Tabs on Mobile, Vertical Sidebar on Desktop */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200/90 p-3 sm:p-5 flex flex-col justify-between flex-shrink-0 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:self-start md:overflow-y-auto no-scrollbar">
        <div className="space-y-3 sm:space-y-5">

          {/* Active User Profile Pill */}
          <div className="p-2.5 sm:p-3.5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 shadow-2xs">
            <div className="flex items-center justify-between md:justify-start gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl object-cover border border-emerald-300 shadow-xs flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-black text-slate-900 truncate">
                    {currentUser.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.2 rounded-full capitalize truncate">
                      {currentUser.role === 'admin' ? 'Hub Administrator' : currentUser.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile Logout Quick Trigger */}
              <button
                onClick={handleLogout}
                className="md:hidden p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Switch Persona helper */}
            <div className="mt-2 pt-2 border-t border-emerald-100/80 flex items-center justify-between text-[11px]">
              <span className="text-emerald-900/70 font-medium">Persona:</span>
              <button
                onClick={() => setActiveTab('auth')}
                className="font-bold text-emerald-700 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <span>Switch Role</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Nav List - Swipeable on mobile (< md), vertical on desktop */}
          <nav className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  id={`nav-equipment-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== 'catalog') {
                      setSelectedItemForDetails(null);
                    }
                  }}
                  className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${isActive
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 bg-slate-50 md:bg-transparent'
                    }`}
                >
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {item.count !== undefined && item.count > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ml-1 flex-shrink-0 ${item.alert
                          ? 'bg-amber-400 text-slate-900'
                          : isActive
                            ? 'bg-emerald-700 text-white'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                    >
                      {item.count}
                    </span>
                  )}

                  {item.badge && !item.count && (
                    <span
                      className={`text-[10px] font-semibold ml-1 flex-shrink-0 ${isActive ? 'text-emerald-100' : 'text-slate-400'
                        }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Controls (Desktop) */}
        <div className="hidden md:block space-y-2 pt-4 border-t border-slate-100 mt-4">
          <button
            onClick={handleResetData}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Reset prototype state"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset Demo Data</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-slate-400" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN VIEWPORT */}
      <main className="flex-1 p-3.5 sm:p-6 lg:p-8 overflow-y-auto">

        {/* Fast Persona Quick Switcher Banner (allows instant switching from any screen) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-black text-slate-900">
              Medical Equipment Resource Hub
            </span>
            <span className="text-[10px] font-bold text-slate-400 hidden sm:inline">|</span>
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              Viewing as: <strong className="text-slate-800">{currentUser.name}</strong> ({currentUser.role})
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1 hidden lg:inline">
              Switch Persona:
            </span>
            <button
              id="quick-switch-donor"
              onClick={() => {
                switchDemoUser('donor');
                showToast('success', 'Perspective Switched', 'Viewing Hub as Individual Donor (Ramesh Sharma)');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${isDonor
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              Donor
            </button>

            <button
              id="quick-switch-requester"
              onClick={() => {
                switchDemoUser('requester');
                showToast('success', 'Perspective Switched', 'Viewing Hub as Requester / Caregiver (Priya Patel)');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${isRequester
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              Requester
            </button>

            <button
              id="quick-switch-org"
              onClick={() => {
                switchDemoUser('organization');
                showToast('success', 'Perspective Switched', 'Viewing Hub as Hospital Partner (St. Jude Clinic)');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${isOrg
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              Hospital / NGO
            </button>

            <button
              id="quick-switch-admin"
              onClick={() => {
                switchDemoUser('admin');
                showToast('success', 'Perspective Switched', 'Viewing Hub as Administrator (Dr. Ananya Roy)');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${isAdmin
                  ? 'bg-amber-500 text-slate-900 font-black shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              Hub Admin
            </button>
          </div>
        </div>

        {/* Dynamic Tab Body */}
        {activeTab === 'dashboard' && (
          <EquipmentDashboard
            onNavigateTab={(tab) => setActiveTab(tab)}
            onSelectItemForDetails={handleSelectItemForDetails}
          />
        )}

        {activeTab === 'catalog' && (
          <EquipmentCatalog
            onNavigateTab={(tab) => setActiveTab(tab)}
            selectedItemForModal={selectedItemForDetails}
            onClearSelectedItemModal={() => setSelectedItemForDetails(null)}
          />
        )}

        {activeTab === 'donate' && (
          <DonateEquipmentWorkflow
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'request' && (
          <RequestEquipmentWorkflow
            onNavigateTab={(tab) => setActiveTab(tab)}
            onSelectItemForDetails={handleSelectItemForDetails}
          />
        )}

        {activeTab === 'my-donations' && (
          <MyDonationsView
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'my-requests' && (
          <MyRequestsView
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'admin-inventory' && (
          <AdminManagementView
            onNavigateTab={(tab) => setActiveTab(tab)}
            initialSubTab="inventory"
          />
        )}

        {activeTab === 'admin-donations' && (
          <AdminManagementView
            onNavigateTab={(tab) => setActiveTab(tab)}
            initialSubTab="donations"
          />
        )}

        {activeTab === 'admin-requests' && (
          <AdminManagementView
            onNavigateTab={(tab) => setActiveTab(tab)}
            initialSubTab="requests"
          />
        )}

        {activeTab === 'admin-analytics' && (
          <AdminManagementView
            onNavigateTab={(tab) => setActiveTab(tab)}
            initialSubTab="analytics"
          />
        )}

        {activeTab === 'handover' && (
          <HandoverLogisticsView
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'messages' && (
          <MessagesNotificationsView
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileSettingsView />
        )}

        {activeTab === 'auth' && (
          <EquipmentWelcomeAuth
            onAuthenticated={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'support' && (
          <UserSupportCenter userRole="equipment" />
        )}

      </main>

    </div>
  );
};
