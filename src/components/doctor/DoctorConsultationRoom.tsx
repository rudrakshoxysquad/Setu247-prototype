import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ArrowLeft, 
  Video, 
  Mic, 
  MicOff, 
  PhoneOff, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  FileCheck2, 
  AlertCircle, 
  Heart, 
  Activity, 
  Clock, 
  ShieldAlert,
  Lock,
  ShieldCheck,
  FlaskConical,
  AlertTriangle
} from 'lucide-react';
import { Prescription } from '../../types';

export const DoctorConsultationRoom: React.FC = () => {
  const { 
    selectedAppointmentId, 
    appointments, 
    completeAppointmentConsultation, 
    setDoctorScreen,
    showToast,
    pharmacyPartners,
    referPharmacyPrescription,
    getConsentForRecipient,
    patientConsents,
    doctorAuth
  } = usePlatform();

  const apt = appointments.find(a => a.id === selectedAppointmentId) || appointments[0];

  const [selectedPharmaId, setSelectedPharmaId] = useState<string>('pharma-1');
  const [diagnosis, setDiagnosis] = useState(
    apt.prescription?.diagnosis || 'Sinus Tachycardia secondary to physical exertion, Benign palpitations'
  );
  const [advice, setAdvice] = useState(
    apt.prescription?.advice || 'Adequate hydration. Limit caffeine after 4 PM. 24-hour Holter monitoring advised if symptoms persist.'
  );

  const [medications, setMedications] = useState(
    apt.prescription?.medications || [
      { name: 'Metoprolol Tartrate 25mg', dosage: '25 mg', frequency: 'Once daily after breakfast', duration: '14 days', instructions: 'Monitor resting pulse' },
      { name: 'Magnesium Glycinate + CoQ10', dosage: '400 mg', frequency: 'Once daily after dinner', duration: '30 days', instructions: 'Electrolyte & cellular heart support' }
    ]
  );

  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('');

  const handleAddMed = () => {
    if (!newMedName.trim()) return;
    setMedications(prev => [
      ...prev,
      {
        name: newMedName,
        dosage: newMedDosage || '1 tablet',
        frequency: 'Twice daily after food',
        duration: '7 days',
        instructions: 'Take with warm water'
      }
    ]);
    setNewMedName('');
    setNewMedDosage('');
  };

  const handleRemoveMed = (idx: number) => {
    setMedications(prev => prev.filter((_, i) => i !== idx));
  };

  const handleFinishConsultation = () => {
    const rx: Prescription = {
      id: 'rx-' + Math.floor(1000 + Math.random() * 9000),
      issuedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      doctorName: apt.doctorName,
      diagnosis,
      medications,
      advice
    };

    completeAppointmentConsultation(apt.id, rx);

    if (selectedPharmaId) {
      referPharmacyPrescription(selectedPharmaId, apt.patientName);
    }

    setDoctorScreen('dashboard');
  };

  return (
    <div className="space-y-4 pb-16">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setDoctorScreen('dashboard')}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white px-3 py-1.5 rounded-xl border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium">
            Appointment Ref: <strong className="text-slate-800">{apt.id.toUpperCase()}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Consultation Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Video stream + Patient Medical Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Simulated Patient Video Feed */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-950 aspect-[4/3] shadow-card border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=600"
              alt="Arjun Sharma"
              className="w-full h-full object-cover"
            />
            
            <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-xl text-white text-xs flex items-center gap-2 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{apt.patientName} ({apt.patientAge}y, {apt.patientGender})</span>
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="text-[10px] text-white/80 bg-black/60 px-2 py-1 rounded-md">
                HD 1080p • Encrypted WebRTC
              </span>
              <div className="flex gap-2">
                <span className="p-1.5 rounded-lg bg-white/20 text-white backdrop-blur-sm">
                  <Mic className="w-4 h-4" />
                </span>
                <span className="p-1.5 rounded-lg bg-white/20 text-white backdrop-blur-sm">
                  <Video className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Patient EHR Panel (Enforces Patient Consent) */}
          {(() => {
            const doctorRecipientId = doctorAuth.user?.id || (apt.doctorName?.includes('Rajesh') ? 'doc-1' : apt.doctorName?.includes('Priya') ? 'doc-2' : apt.doctorName?.includes('Ayesha') ? 'doc-3' : 'doc-1');
            const activeConsent = patientConsents.find(c => c.recipientId === doctorRecipientId);
            const isConsentActive = activeConsent && activeConsent.status === 'active';
            const isCatAllowed = (catId: string) => isConsentActive && (activeConsent.permittedCategories[catId] ?? false);
            const isItemAllowed = (catId: string, itemId: string) => {
              if (!isCatAllowed(catId)) return false;
              const items = activeConsent?.permittedItems[catId] || [];
              return items.includes(itemId);
            };

            return (
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Patient Health Record (EHR)
                    </h3>
                    <span className="text-[10px] text-slate-400">ABDM Level 4 Consent Governed</span>
                  </div>
                  
                  {isCatAllowed('basic_info') ? (
                    <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                      Blood Group: O+
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" /> Blood: Not Shared
                    </span>
                  )}
                </div>

                {/* Consent Status Indicator */}
                {isConsentActive ? (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-bold">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>Patient Authorized Access (Read-Only)</span>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-semibold">{activeConsent.expiresAt}</span>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Access Revoked / Not Authorized</span>
                      <p className="text-[11px] text-rose-700 mt-0.5">
                        Patient has revoked or not granted consent to view medical records.
                      </p>
                    </div>
                  </div>
                )}

                {/* Allergy alert */}
                {isCatAllowed('allergies') ? (
                  <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <ShieldAlert className="w-4 h-4 text-rose-600 flex-shrink-0" />
                      <span>Documented Drug Allergy Alerts</span>
                    </div>
                    <p className="text-[11px] text-rose-800 pl-5">
                      • Penicillin & Ampicillin derivatives (Severe Anaphylaxis Risk)
                      {isItemAllowed('allergies', 'alg-sulfa') && ' • Sulfa Antibiotics'}
                    </p>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="italic">Allergies & ADR history: Not shared by patient</span>
                  </div>
                )}

                {/* Patient vitals */}
                {isCatAllowed('basic_info') ? (
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Pulse</span>
                      <p className="font-bold text-slate-900 mt-0.5">72 bpm</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">BP</span>
                      <p className="font-bold text-slate-900 mt-0.5">120/80</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">SpO2</span>
                      <p className="font-bold text-slate-900 mt-0.5">99%</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="italic">Baseline vitals: Not shared by patient</span>
                  </div>
                )}

                {/* Chronic Conditions & Past History */}
                {isCatAllowed('conditions') ? (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Chronic Conditions
                    </span>
                    <p className="font-bold text-slate-800">
                      Primary Essential Hypertension (2023) • Dyslipidemia (2024)
                    </p>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="italic">Chronic conditions / past diagnoses: Not shared by patient</span>
                  </div>
                )}

                {/* Medications */}
                {isCatAllowed('medications') ? (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Active Medications
                    </span>
                    <p className="font-bold text-slate-800">
                      Metoprolol Tartrate 25mg (1 tab OD) • Atorvastatin 20mg (1 tab HS)
                    </p>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="italic">Current medications: Not shared by patient</span>
                  </div>
                )}

                {/* Diagnostic Labs */}
                {isCatAllowed('labs') ? (
                  <div className="p-2.5 rounded-xl bg-teal-50/50 border border-teal-200/80 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800">
                        Shared Diagnostic Labs
                      </span>
                      <span className="text-[9px] font-bold text-teal-700 bg-teal-100 px-1.5 py-0.2 rounded">Authorized</span>
                    </div>
                    <p className="font-semibold text-slate-800 text-[11px]">
                      Lipid Panel (10 Oct 2026, Normal) • CBC (15 Sep 2026, Hb 14.8)
                    </p>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="italic">Lab reports and test results: Not shared by patient</span>
                  </div>
                )}

                {/* Radiology / Imaging */}
                {isCatAllowed('imaging') ? (
                  <div className="p-2.5 rounded-xl bg-violet-50/50 border border-violet-200/80 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-violet-800">
                        Shared Imaging Scans
                      </span>
                      <span className="text-[9px] font-bold text-violet-700 bg-violet-100 px-1.5 py-0.2 rounded">Authorized</span>
                    </div>
                    <p className="font-semibold text-slate-800 text-[11px]">
                      12-Lead ECG (04 Oct 2026, Normal Sinus Rhythm at 72 bpm)
                    </p>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="italic">Imaging (X-ray, MRI, scans): Not shared by patient</span>
                  </div>
                )}

                <div>
                  <p className="text-xs text-slate-600">
                    <strong>Chief Complaint:</strong> {apt.symptoms}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Encounter Mode: Encrypted Tele-Consultation
                  </p>
                </div>
              </div>
            );
          })()}

        </div>

        {/* Right Column: Clinical Diagnosis & e-Prescription Builder (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Clinical Consultation Notes & e-Rx</h3>
                <p className="text-xs text-slate-500">Prancura Integrated Prescription & Pharmacy Dispatch</p>
              </div>
              <span className="text-[11px] font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                Digital Signature Attached
              </span>
            </div>

            {/* Diagnosis */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Primary Diagnosis & ICD-11 Mapping
              </label>
              <input
                type="text"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Medications List */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Prescribed Medications ({medications.length})
                </label>
              </div>

              <div className="space-y-2">
                {medications.map((med, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{med.name}</span>
                        <span className="text-sky-700 font-semibold text-[11px]">{med.dosage}</span>
                      </div>
                      <div className="flex gap-3 text-[10px] text-slate-500 mt-1">
                        <span>Freq: {med.frequency}</span>
                        <span>•</span>
                        <span>Duration: {med.duration}</span>
                        <span>•</span>
                        <span>{med.instructions}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveMed(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add medication inline row */}
              <div className="mt-3 p-3 rounded-2xl bg-sky-50/50 border border-sky-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Medicine name (e.g. Atorvastatin 20mg)"
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  className="flex-1 p-2 rounded-xl bg-white border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g. 1 tab)"
                  value={newMedDosage}
                  onChange={(e) => setNewMedDosage(e.target.value)}
                  className="w-28 p-2 rounded-xl bg-white border border-slate-200 text-xs"
                />
                <button
                  onClick={handleAddMed}
                  className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {/* Advice & Lifestyle Precautions */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Doctor's Clinical Advice & Lifestyle Guidelines
              </label>
              <textarea
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Pharmacy Referral & Doctor Incentive Points Routing */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 border border-sky-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span>💊 Refer & Route Prescription to Partner Pharmacy</span>
                </span>
                <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">
                  Earn +150 Doctor Points
                </span>
              </div>
              <p className="text-[11px] text-slate-600">
                Prescription will be automatically routed to the selected accredited pharmacy for instant doorstep delivery.
              </p>
              <select
                value={selectedPharmaId}
                onChange={(e) => setSelectedPharmaId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-medium text-xs focus:ring-2 focus:ring-sky-500"
              >
                {pharmacyPartners.map((ph) => (
                  <option key={ph.id} value={ph.id}>
                    {ph.name} ({ph.deliveryTimeMins}m delivery, {ph.distanceKm}km away) — +{ph.pointsPerReferral} pts
                  </option>
                ))}
              </select>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                onClick={() => setDoctorScreen('dashboard')}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold"
              >
                Save Draft
              </button>

              <button
                onClick={handleFinishConsultation}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Finish Consultation & Sign e-Prescription</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
