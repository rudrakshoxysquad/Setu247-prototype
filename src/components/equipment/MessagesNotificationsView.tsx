import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentNotification, EquipmentMessage } from '../../types/equipment';
import {
  Bell,
  MessageSquare,
  CheckCircle2,
  Clock,
  Sparkles,
  Send,
  User,
  ShieldCheck,
  CheckCheck,
  ArrowRight,
  X
} from 'lucide-react';

interface MessagesNotificationsViewProps {
  onNavigateTab: (tab: any) => void;
}

export const MessagesNotificationsView: React.FC<MessagesNotificationsViewProps> = ({ onNavigateTab }) => {
  const {
    notifications,
    messages,
    currentUser,
    markNotificationAsRead,
    markAllNotificationsRead,
    sendMessage
  } = useEquipmentHub();

  const [activeTab, setActiveTab] = useState<'notifications' | 'messages'>('notifications');
  const [selectedNotification, setSelectedNotification] = useState<EquipmentNotification | null>(null);

  // Message compose state
  const [replyText, setReplyText] = useState('');
  const [selectedThread, setSelectedThread] = useState<string>('TH-001');

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    sendMessage(
      selectedThread,
      'Logistics & Inspection Update',
      replyText.trim(),
      'Hub Coordination Desk'
    );
    setReplyText('');
  };

  const currentThreadMessages = messages.filter(m => m.threadId === selectedThread);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-1">
            <Bell className="w-4 h-4 text-emerald-600" />
            <span>Communications & Alerts Center</span>
          </div>
          <h1 className="text-xl font-black text-slate-900">Notifications & Inquiries</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time updates on donation approvals, match proposals, and direct coordinator inquiries.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab('notifications')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'notifications'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Alerts</span>
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.2 bg-emerald-600 text-white rounded-full text-[10px] font-extrabold">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'messages'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Direct Messages</span>
            <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded-full text-[10px] font-bold">
              {messages.length}
            </span>
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS TAB */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-sm font-black text-slate-900">
              System Notifications ({notifications.length})
            </h2>
            {unreadCount > 0 && (
              <button
                onClick={() => markAllNotificationsRead()}
                className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark All as Read</span>
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  markNotificationAsRead(n.id);
                  setSelectedNotification(n);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  !n.read
                    ? 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      !n.read ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-slate-900">{n.title}</h4>
                      {!n.read && (
                        <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1.5">
                      <span>{n.timestamp}</span>
                      {n.relatedReference && (
                        <span className="font-mono font-bold text-slate-600">
                          Ref: {n.relatedReference}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-slate-400 flex-shrink-0 pt-1">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MESSAGES TAB */}
      {activeTab === 'messages' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Thread List */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Enquiry Threads
            </h3>

            <div className="space-y-2">
              <button
                onClick={() => setSelectedThread('TH-001')}
                className={`w-full p-3.5 rounded-2xl text-left transition-all border cursor-pointer ${
                  selectedThread === 'TH-001'
                    ? 'bg-emerald-50 border-emerald-300 shadow-xs'
                    : 'bg-slate-50 border-slate-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-900">Dr. Ananya Roy</span>
                  <span className="text-[10px] text-slate-400">10:45 AM</span>
                </div>
                <p className="text-xs text-slate-600 truncate">
                  Biomedical certification completed for oxygen units.
                </p>
                <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md mt-2 inline-block">
                  #TH-001
                </span>
              </button>
            </div>
          </div>

          {/* Active Conversation Feed & Reply Box */}
          <div className="md:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between min-h-[420px]">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                    DR
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-slate-900">Coordinator Inquiry: Hub Dispatch</h3>
                    <p className="text-[10px] text-slate-500">Thread ID: {selectedThread}</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Active
                </span>
              </div>

              {/* Message bubbles */}
              <div className="space-y-3 max-h-[260px] overflow-y-auto pr-2">
                {currentThreadMessages.map((msg) => {
                  const isSender = msg.senderId === currentUser.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isSender ? 'items-end' : 'items-start'}`}
                    >
                      <div className="text-[10px] text-slate-400 mb-0.5 px-1">
                        {msg.senderName} • {msg.timestamp}
                      </div>
                      <div
                        className={`p-3.5 rounded-2xl max-w-sm text-xs leading-relaxed ${
                          isSender
                            ? 'bg-emerald-600 text-white rounded-tr-xs'
                            : 'bg-slate-100 text-slate-800 rounded-tl-xs'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reply Input */}
            <form onSubmit={handleSendReply} className="pt-4 border-t border-slate-100 flex items-center gap-2">
              <input
                id="message-reply-input"
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your message or enquiry to coordinator..."
                className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                id="send-reply-btn"
                type="submit"
                className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer flex-shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Notification Details Modal */}
      {selectedNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <button
                onClick={() => setSelectedNotification(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="text-base font-black text-slate-900">{selectedNotification.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{selectedNotification.timestamp}</p>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              {selectedNotification.message}
            </p>

            {selectedNotification.relatedReference && (
              <div className="text-xs text-slate-600">
                Related Reference: <span className="font-mono font-bold text-slate-900">{selectedNotification.relatedReference}</span>
              </div>
            )}

            <button
              onClick={() => setSelectedNotification(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
