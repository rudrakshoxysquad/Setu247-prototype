import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Settings, 
  ArrowLeft, 
  CheckCircle2, 
  DollarSign, 
  ShieldCheck, 
  Sliders, 
  Database,
  Lock 
} from 'lucide-react';

export const PlatformSettings: React.FC = () => {
  const { setAdminScreen, showToast } = usePlatform();

  const [docCommission, setDocCommission] = useState(10);
  const [labCommission, setLabCommission] = useState(8);
  const [pharmacyMargin, setPharmacyMargin] = useState(5);
  const [ambulanceFee, setAmbulanceFee] = useState(100);

  const [autoOcr, setAutoOcr] = useState(true);
  const [safetyFilter, setSafetyFilter] = useState(true);

  const handleSave = () => {
    showToast('success', 'Platform Parameters Saved', 'Commission rates and operational rules propagated to ecosystem payment gateways.');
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
            <h2 className="text-lg font-bold text-slate-900">Platform Governance & Commission Controls</h2>
            <p className="text-xs text-slate-500">Global revenue parameters & healthcare compliance settings (Slide 22)</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20"
        >
          Save Configuration
        </button>
      </div>

      {/* Financial Commission Rates */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 mb-4">
          <DollarSign className="w-4 h-4 text-emerald-600" />
          <h3 className="text-sm font-bold text-slate-900">Ecosystem Commission & Take Rates</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-800">Doctor Consultation Cut</label>
              <span className="font-mono font-extrabold text-sky-700">{docCommission}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              value={docCommission}
              onChange={(e) => setDocCommission(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
            <p className="text-[10px] text-slate-500">Platform share of Telehealth and in-clinic consultation bookings.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-800">Diagnostics & Labs Take Rate</label>
              <span className="font-mono font-extrabold text-tealbrand-700">{labCommission}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={20}
              value={labCommission}
              onChange={(e) => setLabCommission(Number(e.target.value))}
              className="w-full accent-tealbrand-600"
            />
            <p className="text-[10px] text-slate-500">Commission on home sample collection and walk-in diagnostic packages.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-800">E-Pharmacy Marketplace Fee</label>
              <span className="font-mono font-extrabold text-indigo-700">{pharmacyMargin}%</span>
            </div>
            <input
              type="range"
              min={2}
              max={15}
              value={pharmacyMargin}
              onChange={(e) => setPharmacyMargin(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <p className="text-[10px] text-slate-500">Cut on medicine delivery fulfilled through partner pharmacies.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-800">Emergency Ambulance SOS Fee</label>
              <span className="font-mono font-extrabold text-rose-700">₹{ambulanceFee}</span>
            </div>
            <input
              type="range"
              min={0}
              max={250}
              step={25}
              value={ambulanceFee}
              onChange={(e) => setAmbulanceFee(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
            <p className="text-[10px] text-slate-500">Fixed platform dispatch surcharge for GPS telemetry and priority hospital triage.</p>
          </div>
        </div>
      </div>

      {/* Compliance & AI Safety Governance (Slide 22 & 23) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 mb-4">
          <ShieldCheck className="w-4 h-4 text-sky-600" />
          <h3 className="text-sm font-bold text-slate-900">Compliance & AI Clinical Guardrails</h3>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
            <div>
              <p className="font-bold text-slate-900">AI Clinical Disclaimer & Non-Autonomous Diagnosis (Slide 23)</p>
              <p className="text-[11px] text-slate-500">Mandate safety notice on all chatbot outputs and trigger emergency escalation for acute terms.</p>
            </div>
            <input
              type="checkbox"
              checked={safetyFilter}
              onChange={(e) => setSafetyFilter(e.target.checked)}
              className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
            <div>
              <p className="font-bold text-slate-900">National Medical Commission (NMC) License Auto-OCR</p>
              <p className="text-[11px] text-slate-500">Automatically cross-check practitioner license numbers with government councils.</p>
            </div>
            <input
              type="checkbox"
              checked={autoOcr}
              onChange={(e) => setAutoOcr(e.target.checked)}
              className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

    </div>
  );
};
