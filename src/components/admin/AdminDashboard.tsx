import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Users, 
  Stethoscope, 
  Building2, 
  DollarSign, 
  ShieldCheck, 
  Siren, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';
import { Receipt, Star } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { doctors, appointments, tickets, setAdminScreen, registeredUsers, staffMembers, reviews } = usePlatform();

  const pendingDocs = doctors.filter(d => d.verificationStatus === 'pending');
  const openTickets = tickets.filter(t => t.status === 'Open' || t.status === 'In Progress');

  return (
    <div className="space-y-6">

      {/* Quick Launchpad Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={() => setAdminScreen('users')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:bg-sky-50/50 shadow-xs flex items-center justify-between text-left transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Citizens & Users</p>
              <p className="text-[10px] text-slate-500">{registeredUsers.length} Active Records</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-sky-600 transition-colors" />
        </button>

        <button
          onClick={() => setAdminScreen('payments')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/50 shadow-xs flex items-center justify-between text-left transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Receipt className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Payments Audit</p>
              <p className="text-[10px] text-emerald-600 font-semibold">100% Tax Invoiced</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors" />
        </button>

        <button
          onClick={() => setAdminScreen('staff')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/50 shadow-xs flex items-center justify-between text-left transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Staff & Doctors</p>
              <p className="text-[10px] text-slate-500">{staffMembers.length} Clinical Roster</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition-colors" />
        </button>

        <button
          onClick={() => setAdminScreen('reviews')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-amber-300 hover:bg-amber-50/50 shadow-xs flex items-center justify-between text-left transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Doctor Reviews</p>
              <p className="text-[10px] text-amber-600 font-semibold">{reviews.length} Patient Reviews</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-amber-600 transition-colors" />
        </button>
      </div>
      
      {/* Top Welcome & KPI Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div 
          onClick={() => setAdminScreen('users')}
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Registered Patients</span>
            <span className="p-2 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">24,850</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <span>View All {registeredUsers.length} Citizens</span>
            <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>

        <div 
          onClick={() => setAdminScreen('staff')}
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Clinical Staff & Doctors</span>
            <span className="p-2 rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
              <Stethoscope className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">1,420</p>
          <p className="text-[11px] text-slate-500 font-medium mt-1 flex items-center gap-1">
            <span>Inspect Staff Roster</span>
            <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>

        <div 
          onClick={() => setAdminScreen('reviews')}
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Doctor Feedback & Quality</span>
            <span className="p-2 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Star className="w-4 h-4 fill-amber-400" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">4.88 ★</p>
          <p className="text-[11px] text-amber-600 font-semibold mt-1 flex items-center gap-1">
            <span>Moderate {reviews.length} Reviews</span>
            <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>

        <div 
          onClick={() => setAdminScreen('payments')}
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Platform Revenue (10% GMV)</span>
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">₹14.8 Lakhs</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <span>Audit All Transactions</span>
            <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>

      </div>

      {/* Verification Queue Alert Banner if any pending */}
      {pendingDocs.length > 0 && (
        <div className="p-4 rounded-3xl bg-amber-50/80 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-amber-950">
                Action Required: {pendingDocs.length} Healthcare Provider Registration(s) Pending
              </h4>
              <p className="text-[11px] text-amber-800">
                Dr. Vikramaditya Rao & Dr. Ananya Mukherjee submitted medical licenses for verification.
              </p>
            </div>
          </div>
          <button
            onClick={() => setAdminScreen('verifications')}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors whitespace-nowrap"
          >
            Review Credentials
          </button>
        </div>
      )}

      {/* Analytics Visual Section: Consultation Volume & Specialty Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Weekly Consultation Volume Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Consultation Volume & Growth</h3>
              <p className="text-xs text-slate-500">Daily appointment distribution (Telehealth vs In-Clinic)</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-md bg-sky-500" /> Telehealth (68%)
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-md bg-tealbrand-500" /> In-Clinic (32%)
              </span>
            </div>
          </div>

          {/* Bar Chart Visualization */}
          <div className="mt-6 flex items-end justify-between h-44 gap-3 px-2">
            {[
              { day: 'Mon', tele: 65, clinic: 30, total: '950' },
              { day: 'Tue', tele: 72, clinic: 34, total: '1,060' },
              { day: 'Wed', tele: 80, clinic: 38, total: '1,180' },
              { day: 'Thu', tele: 88, clinic: 42, total: '1,300' },
              { day: 'Fri', tele: 95, clinic: 45, total: '1,400' },
              { day: 'Sat', tele: 60, clinic: 55, total: '1,150' },
              { day: 'Sun', tele: 45, clinic: 20, total: '650' },
            ].map((bar) => (
              <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {bar.total}
                </div>
                <div className="w-full max-w-[40px] flex flex-col gap-1 items-center">
                  <div
                    style={{ height: `${bar.tele * 1.1}px` }}
                    className="w-full rounded-t-lg bg-sky-500 group-hover:bg-sky-600 transition-all"
                  />
                  <div
                    style={{ height: `${bar.clinic * 1.1}px` }}
                    className="w-full rounded-b-lg bg-tealbrand-500 group-hover:bg-tealbrand-600 transition-all"
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-500">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Specialty Share Pie / Breakdown */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
          <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
            Specialty Share
          </h3>
          <div className="mt-4 space-y-3 text-xs">
            {[
              { name: 'Cardiology', pct: '28%', color: 'bg-sky-500' },
              { name: 'General Medicine', pct: '24%', color: 'bg-tealbrand-500' },
              { name: 'Dermatology', pct: '18%', color: 'bg-indigo-500' },
              { name: 'Pediatrics', pct: '15%', color: 'bg-amber-500' },
              { name: 'Orthopedics & Neuro', pct: '15%', color: 'bg-violet-500' },
            ].map((sp) => (
              <div key={sp.name} className="space-y-1">
                <div className="flex justify-between text-slate-700">
                  <span className="font-semibold">{sp.name}</span>
                  <span className="font-bold">{sp.pct}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: sp.pct }}
                    className={`h-full rounded-full ${sp.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span>Avg Emergency Response:</span>
            <span className="font-bold text-rose-600">7.2 Mins</span>
          </div>
        </div>

      </div>

      {/* Support Desk Snapshot */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Support Operations & SLA Desk</h3>
            <p className="text-xs text-slate-500">Slide 20 Support System Tickets</p>
          </div>
          <button
            onClick={() => setAdminScreen('support')}
            className="text-xs font-bold text-sky-600 hover:underline"
          >
            Open Support Desk ({openTickets.length} Active) →
          </button>
        </div>

        <div className="divide-y divide-slate-100 mt-2 text-xs">
          {tickets.slice(0, 3).map((t) => (
            <div key={t.id} className="py-3 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{t.ticketNumber}</span>
                  <span className="text-[10px] uppercase font-bold text-sky-700 bg-sky-50 px-2 py-0.2 rounded border border-sky-200">
                    {t.category}
                  </span>
                </div>
                <p className="text-slate-600 mt-0.5">{t.subject}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">By {t.userName} • {t.createdAt}</p>
              </div>

              <div className="text-right">
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    t.priority === 'Urgent'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {t.priority} Priority
                </span>
                <p className="text-[10px] text-slate-500 mt-1">SLA: {t.slaRemainingMinutes}m left</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
