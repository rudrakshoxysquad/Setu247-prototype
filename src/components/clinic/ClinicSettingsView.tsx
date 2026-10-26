import React, { useState } from 'react';
import { 
  Settings, 
  RotateCcw, 
  ShieldCheck, 
  Bell, 
  Calendar, 
  Receipt, 
  Globe, 
  Database, 
  Lock, 
  CheckCircle2, 
  Building 
} from 'lucide-react';

interface ClinicSettingsViewProps {
  onResetDemoData: () => void;
}

export const ClinicSettingsView: React.FC<ClinicSettingsViewProps> = ({ onResetDemoData }) => {
  const [slotDuration, setSlotDuration] = useState<'15' | '20' | '30'>('20');
  const [enableWhatsAppReminders, setEnableWhatsAppReminders] = useState(true);
  const [enableAutoInvoicing, setEnableAutoInvoicing] = useState(true);
  const [enableABDMIntegration, setEnableABDMIntegration] = useState(true);
  const [enableRxWatermark, setEnableRxWatermark] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1">
            <Settings className="w-4 h-4" />
            System Preferences & Configurations
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinic Portal Settings</h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure outpatient appointment slots, national ABDM compliance, automated reminders, and demo prototype controls.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm rounded-xl shadow-xs transition-colors"
        >
          Save Preferences
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Clinic settings and schedule rules saved successfully in prototype state.</span>
        </div>
      )}

      {/* Appointment & Scheduling Rules */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Appointment & Slot Duration</h2>
            <p className="text-xs text-slate-500">Default time interval per consultation slot across all branches</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: '15', title: '15 Minutes', desc: 'High-throughput outpatient / follow-ups' },
            { value: '20', title: '20 Minutes (Standard)', desc: 'Balanced initial & routine consults' },
            { value: '30', title: '30 Minutes', desc: 'Specialized deep clinical evaluations' }
          ].map((opt) => (
            <label
              key={opt.value}
              className={`p-4 rounded-2xl border text-left cursor-pointer transition-colors ${
                slotDuration === opt.value
                  ? 'border-sky-500 bg-sky-50/50 text-sky-950 ring-1 ring-sky-500'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <input
                type="radio"
                name="slotDur"
                value={opt.value}
                checked={slotDuration === opt.value}
                onChange={() => setSlotDuration(opt.value as any)}
                className="sr-only"
              />
              <span className="block text-sm font-bold">{opt.title}</span>
              <span className="block text-xs text-slate-500 mt-1">{opt.desc}</span>
            </label>
          ))}
        </div>
      </div>

      {/* ABDM & National Health Interoperability */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">ABDM Level 4 Gateway Sync</h2>
            <p className="text-xs text-slate-500">Ayushman Bharat Digital Mission (M1, M2, M3 certified health repository)</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">ABHA Linking & Health Records Gateway</span>
              <span className="text-xs text-slate-500">
                Allow patients to link 14-digit ABHA ID and sync e-prescriptions to their PHR app.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableABDMIntegration}
              onChange={(e) => setEnableABDMIntegration(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">Digital Prescription Watermark & QR Verification</span>
              <span className="text-xs text-slate-500">
                Embed anti-tamper QR code and clinic security watermark on printable prescription PDFs.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableRxWatermark}
              onChange={(e) => setEnableRxWatermark(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Automated Notifications & Invoicing */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Automation & Patient Communication</h2>
            <p className="text-xs text-slate-500">Automated notifications and billing generation rules</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">WhatsApp / SMS Appointment Confirmations</span>
              <span className="text-xs text-slate-500">
                Send instant confirmation messages and reminders 2 hours prior to scheduled consultation.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableWhatsAppReminders}
              onChange={(e) => setEnableWhatsAppReminders(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">Auto-Draft Outpatient Invoice upon Consultation</span>
              <span className="text-xs text-slate-500">
                Automatically generate an invoice draft when an appointment is marked 'In Consultation' or 'Completed'.
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableAutoInvoicing}
              onChange={(e) => setEnableAutoInvoicing(e.target.checked)}
              className="w-5 h-5 text-sky-600 rounded focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Demo Prototype Reset Section (Requirement 18) */}
      <div className="bg-white rounded-3xl border border-rose-200/80 shadow-card p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Reset Demo Prototype Data</h2>
            <p className="text-xs text-slate-500">Restore all clinic appointments, patients, doctors, and invoices to initial state</p>
          </div>
        </div>
        <p className="text-xs text-slate-600 mt-2 mb-4">
          If you have added test doctors, booked test appointments, or generated custom invoices during the presentation, you can restore the factory demo records anytime.
        </p>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to reset all clinic demo data to the initial state?')) {
              onResetDemoData();
              alert('Clinic demo state successfully restored.');
            }
          }}
          className="flex items-center gap-2 px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl border border-rose-200 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All Demo Data
        </button>
      </div>
    </div>
  );
};
