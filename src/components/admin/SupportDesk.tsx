import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  LifeBuoy, 
  Clock, 
  CheckCircle2, 
  ArrowLeft, 
  AlertCircle, 
  Filter, 
  Search, 
  User, 
  XCircle 
} from 'lucide-react';
import { SupportTicket } from '../../types';

export const SupportDesk: React.FC = () => {
  const { tickets, resolveTicket, setAdminScreen } = usePlatform();

  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');

  const filteredTickets = tickets.filter(t => 
    filterCategory === 'All' || t.category === filterCategory
  );

  const handleResolve = () => {
    if (!selectedTicket) return;
    resolveTicket(selectedTicket.id, resolutionNote || 'Resolved by Super Admin Desk with refund approval.');
    setSelectedTicket(null);
    setResolutionNote('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAdminScreen('dashboard')}
            className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Support Operations & SLA Desk</h2>
            <p className="text-xs text-slate-500">Patient disputes, billing reconciliation & technical escalations (Slide 15 & 20)</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex bg-slate-200/70 p-1 rounded-2xl max-w-xl text-xs font-bold overflow-x-auto no-scrollbar">
        {['All', 'Billing & Refund', 'Provider Dispute', 'Technical'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
              filterCategory === cat ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Ticket List Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="divide-y divide-slate-100 text-xs">
          {filteredTickets.map((t) => (
            <div
              key={t.id}
              className="py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-slate-50/70 p-3 rounded-2xl transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <img
                  src={t.userAvatar}
                  alt={t.userName}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{t.ticketNumber}</span>
                    <span className="text-[10px] uppercase font-bold text-sky-700 bg-sky-50 px-2 py-0.2 rounded border border-sky-200">
                      {t.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.2 rounded-full uppercase ${
                        t.priority === 'Urgent'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {t.priority}
                    </span>
                  </div>

                  <p className="font-semibold text-slate-800 mt-1">{t.subject}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{t.description}</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Submitted by {t.userName} ({t.userRole}) • {t.createdAt} • Assigned: {t.assignedTo}
                  </p>
                </div>
              </div>

              {/* Status and Action */}
              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <div className="text-right">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      t.status === 'Resolved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-sky-50 text-sky-700 border border-sky-200'
                    }`}
                  >
                    {t.status}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">SLA: {t.slaRemainingMinutes}m left</p>
                </div>

                {t.status !== 'Resolved' ? (
                  <button
                    onClick={() => setSelectedTicket(t)}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs"
                  >
                    Manage Ticket
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Resolved
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolution Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase text-sky-600">
                  {selectedTicket.ticketNumber} • {selectedTicket.priority} Priority
                </span>
                <h3 className="font-bold text-slate-900 text-sm mt-0.5">{selectedTicket.subject}</h3>
              </div>
              <button onClick={() => setSelectedTicket(null)} className="text-slate-400 p-1">
                ✕
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <p><strong>User:</strong> {selectedTicket.userName} ({selectedTicket.userRole})</p>
              <p className="mt-1"><strong>Details:</strong> {selectedTicket.description}</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Internal Resolution Note / Action Taken
              </label>
              <textarea
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
                rows={3}
                placeholder="e.g. Duplicate transaction verified with gateway. Refund of ₹850 credited to user UPI."
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setSelectedTicket(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleResolve}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark as Resolved</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
