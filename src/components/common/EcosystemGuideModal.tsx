import React from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Stethoscope, User, Zap, Sparkles, Building } from 'lucide-react';

interface EcosystemGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EcosystemGuideModal: React.FC<EcosystemGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 md:p-8 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Stakeholder Demo Architecture</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Prancura Healthcare Ecosystem Prototype
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Derived from the 39-slide Prancura Feature Listing specification.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 mt-6 text-sm text-slate-600">
          
          {/* Persona Overview - 4 Primary Interfaces */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-sky-50/60 border border-sky-100">
              <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center mb-2">
                <User className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">1. Patient Mobile App</h4>
              <p className="text-[11px] text-slate-600 mt-1">
                Doctor discovery, lab booking, pharmacy ordering, 1-tap SOS emergency & AI symptom check.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-tealbrand-50/60 border border-tealbrand-100">
              <div className="w-8 h-8 rounded-xl bg-tealbrand-600 text-white flex items-center justify-center mb-2">
                <Stethoscope className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">2. Doctor Web Portal</h4>
              <p className="text-[11px] text-slate-600 mt-1">
                Queue management, interactive telehealth room, clinical notes, e-prescriptions & schedules.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-teal-50/60 border border-teal-100">
              <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center mb-2">
                <Building className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">3. Clinic Portal (CMS)</h4>
              <p className="text-[11px] text-slate-600 mt-1">
                Multi-branch operations, multi-doctor roster, patient dossier, calendar, billing & referrals.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-2">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">4. Super Admin Dashboard</h4>
              <p className="text-[11px] text-slate-600 mt-1">
                Provider credential verification workflow, patient/doctor management & platform commissions.
              </p>
            </div>
          </div>

          {/* Connected Demo Journeys */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Suggested 3-Minute Stakeholder Demo Flow
            </h3>
            <ol className="space-y-3">
              <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <div>
                  <p className="font-semibold text-slate-900 text-xs">Experience Patient Care Journey</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Search doctors by specialty (e.g. Cardiology), view Dr. Priya Sharma’s profile, and book an appointment with sample slot and payment selection.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-tealbrand-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <div>
                  <p className="font-semibold text-slate-900 text-xs">Switch to Doctor Portal</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click <strong>Doctor Portal</strong> in the top header. Open the patient in queue (Arjun Sharma), start the teleconsultation room, add diagnosis and medication, and click <strong>Finish & Sign Prescription</strong>.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <div>
                  <p className="font-semibold text-slate-900 text-xs">Switch to Super Admin Dashboard</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click <strong>Super Admin</strong>. Review the <strong>Provider Verification Queue</strong>, inspect Dr. Vikramaditya Rao’s credentials, and click <strong>Approve Doctor</strong> or resolve an urgent support ticket.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <div>
                  <p className="font-semibold text-slate-900 text-xs">Try Emergency SOS & Blood Bank Journeys</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    In the Patient App, tap the <strong>Emergency Ambulance</strong> or <strong>Blood Bank</strong> buttons to test the 1-click dispatch tracking and donor network search.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* PDF Alignment Note */}
          <div className="p-3.5 rounded-2xl bg-slate-100 text-xs text-slate-600 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>
              All state transitions occur locally in the browser with realistic sample data. You can click <strong>Reset Demo Data</strong> anytime to start over.
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-md shadow-sky-600/20 transition-all"
          >
            Start Interactive Demo
          </button>
        </div>

      </div>
    </div>
  );
};
