import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar, 
  FlaskConical, 
  ShieldCheck, 
  ArrowLeft, 
  XCircle,
  FileCheck2
} from 'lucide-react';

export const MedicalRecords: React.FC = () => {
  const { setPatientScreen } = usePlatform();

  const [activeTab, setActiveTab] = useState<'prescriptions' | 'labs' | 'scans'>('prescriptions');
  const [viewingReport, setViewingReport] = useState<string | null>(null);

  return (
    <div className="space-y-4 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('home')}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">Digital Health Locker</h2>
            <p className="text-[11px] text-slate-500">ABHA & FHIR Compliant Medical Records</p>
          </div>
        </div>
        <button
          onClick={() => setPatientScreen('share-settings')}
          className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold border border-sky-200 flex items-center gap-1.5 transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Share Settings</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
        <button
          onClick={() => setActiveTab('prescriptions')}
          className={`flex-1 py-2 rounded-lg transition-all ${
            activeTab === 'prescriptions' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          Prescriptions (2)
        </button>
        <button
          onClick={() => setActiveTab('labs')}
          className={`flex-1 py-2 rounded-lg transition-all ${
            activeTab === 'labs' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          Lab Reports (1)
        </button>
        <button
          onClick={() => setActiveTab('scans')}
          className={`flex-1 py-2 rounded-lg transition-all ${
            activeTab === 'scans' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          Scans (1)
        </button>
        <button
          onClick={() => setPatientScreen('payments')}
          className="flex-1 py-2 rounded-lg transition-all text-sky-700 hover:bg-white font-bold"
        >
          Invoices →
        </button>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {activeTab === 'prescriptions' && (
          <>
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Dr. Ayesha Siddiqui</h4>
                    <p className="text-[11px] text-sky-700 font-semibold">Acute Viral URI • 3 Medicines</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Issued: 02 Oct 2026 • 11:00 AM</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewingReport('rx-siddiqui')}
                  className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 text-xs font-bold hover:bg-sky-100"
                >
                  View
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Dr. Priya Sharma</h4>
                    <p className="text-[11px] text-sky-700 font-semibold">Preventive Cardiology Screening</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Issued: 15 Sep 2026</p>
                  </div>
                </div>
                <button
                  onClick={() => alert('Opening Dr. Priya Sharma past e-prescription...')}
                  className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 text-xs font-bold hover:bg-sky-100"
                >
                  View
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'labs' && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center flex-shrink-0">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Comprehensive Lipid & Metabolic Panel</h4>
                  <p className="text-[11px] text-tealbrand-700 font-semibold">Metropolis Certified Lab</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Collected: 10 Oct 2026 • Verified by Pathologist</p>
                </div>
              </div>
              <button
                onClick={() => setViewingReport('lipid-panel')}
                className="px-3 py-1.5 rounded-xl bg-tealbrand-50 text-tealbrand-700 text-xs font-bold hover:bg-tealbrand-100"
              >
                View
              </button>
            </div>
          </div>
        )}

        {activeTab === 'scans' && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Chest X-Ray (PA View Digital)</h4>
                  <p className="text-[11px] text-indigo-700 font-semibold">Mahajan Imaging Center</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Impression: Clear lung fields, normal cardiothoracic ratio.</p>
                </div>
              </div>
              <button
                onClick={() => alert('Radiology DICOM report preview loaded.')}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold hover:bg-indigo-100"
              >
                View
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Report Modal */}
      {viewingReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-5 space-y-4 animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-2 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Metropolis Diagnostic Report</h3>
                <p className="text-[10px] text-slate-400">Barcode: MET-849102-BL</p>
              </div>
              <button onClick={() => setViewingReport(null)} className="text-slate-400 p-1">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 flex justify-between">
                <span>Total Cholesterol</span>
                <span className="font-bold text-emerald-600">182 mg/dL (Normal &lt; 200)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 flex justify-between">
                <span>Triglycerides</span>
                <span className="font-bold text-emerald-600">138 mg/dL (Normal &lt; 150)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 flex justify-between">
                <span>HbA1c Glycated Hb</span>
                <span className="font-bold text-emerald-600">5.5% (Non-diabetic)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 flex justify-between">
                <span>Fasting Glucose</span>
                <span className="font-bold text-emerald-600">92 mg/dL (Normal 70-99)</span>
              </div>
            </div>

            <button
              onClick={() => {
                alert('PDF report downloaded to device storage.');
                setViewingReport(null);
              }}
              className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Signed Lab PDF</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
