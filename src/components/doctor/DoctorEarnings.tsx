import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  DollarSign, 
  ArrowLeft, 
  Download, 
  TrendingUp, 
  CreditCard, 
  Calendar, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';

export const DoctorEarnings: React.FC = () => {
  const { setDoctorScreen } = usePlatform();

  const payouts = [
    { id: 'pay-901', date: '2026-10-14', amount: 18400, consultations: 22, status: 'Settled to HDFC Bank ****9012' },
    { id: 'pay-900', date: '2026-10-07', amount: 32600, consultations: 39, status: 'Settled to HDFC Bank ****9012' },
    { id: 'pay-899', date: '2026-09-30', amount: 28900, consultations: 34, status: 'Settled to HDFC Bank ****9012' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDoctorScreen('dashboard')}
            className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Earnings & Financial Settlements</h2>
            <p className="text-xs text-slate-500">Transparent consultation payouts with automated commission deductions</p>
          </div>
        </div>

        <button
          onClick={() => alert('Financial statement PDF downloaded for Dr. Priya Sharma.')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export GST Statement</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
          <span className="text-xs text-slate-500">October 2026 Total Earnings</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">₹1,42,850</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">↑ 18% vs September</p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
          <span className="text-xs text-slate-500">Upcoming Settlement (Tomorrow)</span>
          <p className="text-2xl font-extrabold text-sky-700 mt-2">₹18,500</p>
          <p className="text-[11px] text-slate-400 mt-1">Auto-credited via IMPS/NEFT</p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
          <span className="text-xs text-slate-500">Platform Commission Rate</span>
          <p className="text-2xl font-extrabold text-slate-700 mt-2">10%</p>
          <p className="text-[11px] text-slate-400 mt-1">Covers HD WebRTC, EHR, & Insurance TPA</p>
        </div>
      </div>

      {/* Settlement History */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Weekly Bank Payout History
        </h3>

        <div className="divide-y divide-slate-100 text-xs">
          {payouts.map((p) => (
            <div key={p.id} className="py-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">₹{p.amount.toLocaleString()}</p>
                <p className="text-[11px] text-slate-500">{p.consultations} Consultations • Payout ID #{p.id}</p>
              </div>
              <div className="text-right">
                <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {p.status}
                </span>
                <p className="text-[10px] text-slate-400 mt-0.5">{p.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
