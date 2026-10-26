import React, { useState } from 'react';
import { ClinicNotification, ClinicScreen } from '../../types/clinic';
import { 
  Bell, 
  CheckCheck, 
  Filter, 
  Calendar, 
  UserPlus, 
  Receipt, 
  Pill, 
  ShieldCheck, 
  Info, 
  CheckCircle, 
  Clock, 
  ChevronRight, 
  X,
  Trash2
} from 'lucide-react';

interface ClinicNotificationCenterProps {
  notifications: ClinicNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onNavigateToScreen?: (screen: ClinicScreen) => void;
}

export const ClinicNotificationCenter: React.FC<ClinicNotificationCenterProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onNavigateToScreen
}) => {
  const [filterType, setFilterType] = useState<'all' | 'unread' | 'appointment' | 'invoice' | 'referral' | 'patient' | 'verification'>('all');
  const [selectedNotification, setSelectedNotification] = useState<ClinicNotification | null>(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const filteredNotifications = notifications.filter(n => {
    if (filterType === 'unread') return !n.isRead;
    if (filterType !== 'all') return n.type === filterType;
    return true;
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'appointment':
        return <Calendar className="w-4 h-4 text-sky-600" />;
      case 'patient':
        return <UserPlus className="w-4 h-4 text-emerald-600" />;
      case 'invoice':
        return <Receipt className="w-4 h-4 text-indigo-600" />;
      case 'referral':
        return <Pill className="w-4 h-4 text-teal-600" />;
      case 'verification':
        return <ShieldCheck className="w-4 h-4 text-amber-600" />;
      default:
        return <Info className="w-4 h-4 text-slate-500" />;
    }
  };

  const getNotificationBadgeColor = (type: string) => {
    switch (type) {
      case 'appointment':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'patient':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'invoice':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'referral':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'verification':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1">
            <Bell className="w-4 h-4" />
            Clinic Operations Hub
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Notification Center</h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500 text-white shadow-xs">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Real-time operational alerts for bookings, walk-ins, lab reports, invoice payments, and clinic verifications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 shadow-xs transition-colors"
            >
              <CheckCheck className="w-4 h-4 text-sky-600" />
              Mark All as Read
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
        {[
          { id: 'all', label: 'All Alerts', count: notifications.length },
          { id: 'unread', label: 'Unread', count: unreadCount },
          { id: 'appointment', label: 'Appointments' },
          { id: 'invoice', label: 'Invoices & Revenue' },
          { id: 'referral', label: 'Pharmacy & Labs' },
          { id: 'patient', label: 'Patients' },
          { id: 'verification', label: 'Compliance & NABH' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id as any)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              filterType === tab.id
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                filterType === tab.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden divide-y divide-slate-100">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <Bell className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p className="font-medium text-slate-600">No notifications found</p>
            <p className="text-xs text-slate-400 mt-1">There are no alerts matching this filter category.</p>
          </div>
        ) : (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                if (!notif.isRead) onMarkAsRead(notif.id);
                setSelectedNotification(notif);
              }}
              className={`p-4 sm:p-5 flex items-start gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer ${
                !notif.isRead ? 'bg-sky-50/30' : ''
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${getNotificationBadgeColor(notif.type)}`}>
                {getNotificationIcon(notif.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className={`text-sm ${!notif.isRead ? 'font-bold text-slate-900' : 'font-medium text-slate-800'}`}>
                      {notif.title}
                    </h3>
                    {!notif.isRead && (
                      <span className="w-2 h-2 rounded-full bg-sky-600 shrink-0"></span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {notif.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                  {notif.message}
                </p>

                <div className="mt-2.5 flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getNotificationBadgeColor(notif.type)}`}>
                    {notif.type.toUpperCase()}
                  </span>

                  {notif.targetScreen && onNavigateToScreen && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!notif.isRead) onMarkAsRead(notif.id);
                        onNavigateToScreen(notif.targetScreen as ClinicScreen);
                      }}
                      className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-0.5"
                    >
                      Open {notif.targetScreen} <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* NOTIFICATION DETAIL MODAL */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${getNotificationBadgeColor(selectedNotification.type)}`}>
                  {getNotificationIcon(selectedNotification.type)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selectedNotification.title}</h3>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" />
                    {selectedNotification.timestamp}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedNotification(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-700 leading-relaxed">
                {selectedNotification.message}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>Alert Category:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getNotificationBadgeColor(selectedNotification.type)}`}>
                  {selectedNotification.type.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              {selectedNotification.targetScreen && onNavigateToScreen ? (
                <button
                  onClick={() => {
                    const scr = selectedNotification.targetScreen as ClinicScreen;
                    setSelectedNotification(null);
                    onNavigateToScreen(scr);
                  }}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                >
                  Go to {selectedNotification.targetScreen}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div></div>
              )}
              <button
                onClick={() => setSelectedNotification(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
