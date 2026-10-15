import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  FileText, 
  Clock, 
  ExternalLink, 
  Building2, 
  Search, 
  AlertCircle 
} from 'lucide-react';
import { Doctor } from '../../types';

export const ProviderVerification: React.FC = () => {
  const { doctors, verifyDoctor, setAdminScreen, showToast } = usePlatform();

  const [filterTab, setFilterTab] = useState<'pending' | 'verified' | 'all'>('pending');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(
    doctors.find(d => d.verificationStatus === 'pending') || null
  );

  const filteredDoctors = doctors.filter(d => {
    if (filterTab === 'pending') return d.verificationStatus === 'pending';
    if (filterTab === 'verified') return d.verificationStatus === 'verified';
    return true;
  });

  const handleApprove = (doc: Doctor) => {
    verifyDoctor(doc.id, 'verified');
    showToast('success', 'Doctor Approved & Activated', `${doc.name} is now verified and available on patient search.`);
  };

  const handleReject = (doc: Doctor) => {
    verifyDoctor(doc.id, 'rejected');
    showToast('error', 'Registration Rejected', `${doc.name}'s application marked rejected.`);
  };

  const handleRequestDocs = (doc: Doctor) => {
    showToast('warning', 'Resubmission Requested', `Notification sent to ${doc.name} to upload valid State Council certificate.`);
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
            <h2 className="text-lg font-bold text-slate-900">Healthcare Provider Verification Queue</h2>
            <p className="text-xs text-slate-500">MCI / State Medical Council License Compliance (Slides 5, 21, 22)</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-200/70 p-1 rounded-2xl max-w-md text-xs font-bold">
        <button
          onClick={() => setFilterTab('pending')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            filterTab === 'pending' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          Pending Review ({doctors.filter(d => d.verificationStatus === 'pending').length})
        </button>
        <button
          onClick={() => setFilterTab('verified')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            filterTab === 'verified' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          Approved & Active ({doctors.filter(d => d.verificationStatus === 'verified').length})
        </button>
        <button
          onClick={() => setFilterTab('all')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            filterTab === 'all' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          All ({doctors.length})
        </button>
      </div>

      {/* Verification Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Provider Table (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-4 border border-slate-200/80 shadow-card space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
            Registered Applicants
          </h3>

          <div className="space-y-2">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoctor(doc)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedDoctor?.id === doc.id
                    ? 'border-sky-500 bg-sky-50/60 ring-2 ring-sky-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-11 h-11 rounded-xl object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{doc.name}</h4>
                    <p className="text-[11px] text-sky-700 font-semibold">{doc.specialty}</p>
                    <p className="text-[10px] text-slate-400">{doc.registrationNo}</p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    doc.verificationStatus === 'verified'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : doc.verificationStatus === 'pending'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200 animate-pulse'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {doc.verificationStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detailed Inspection Drawer (7 cols) */}
        <div className="lg:col-span-7">
          {selectedDoctor ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-5">
              
              {/* Doctor header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3.5">
                  <img
                    src={selectedDoctor.avatar}
                    alt={selectedDoctor.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 shadow-sm"
                  />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{selectedDoctor.name}</h3>
                    <p className="text-xs text-sky-700 font-semibold">{selectedDoctor.specialty} • {selectedDoctor.experienceYears} Years Exp</p>
                    <p className="text-[11px] text-slate-500">{selectedDoctor.qualification}</p>
                  </div>
                </div>

                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    selectedDoctor.verificationStatus === 'verified'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : selectedDoctor.verificationStatus === 'pending'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {selectedDoctor.verificationStatus}
                </span>
              </div>

              {/* Compliance Verification Data Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Medical Registration No</span>
                  <p className="font-mono font-bold text-slate-900 mt-0.5">{selectedDoctor.registrationNo}</p>
                  <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">● National Council Matched</p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Issuing Medical Council</span>
                  <p className="font-bold text-slate-900 mt-0.5">{selectedDoctor.council || 'State Medical Council'}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Status: In Good Standing</p>
                </div>
              </div>

              {/* Practice Location */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 text-xs">
                <span className="text-[10px] uppercase font-bold text-slate-400">Primary Practice Facility</span>
                <p className="font-bold text-slate-900 mt-0.5">{selectedDoctor.hospitalAffiliation}</p>
                <p className="text-slate-500 mt-0.5">{selectedDoctor.clinicAddress}</p>
              </div>

              {/* Uploaded Documents List */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Uploaded Credentials & Proofs (PDF / Images)
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-sky-600" />
                      <div>
                        <p className="font-bold text-slate-900">Medical Council Registration Certificate.pdf</p>
                        <p className="text-[10px] text-slate-400">Size: 2.4 MB • Verified Hash</p>
                      </div>
                    </div>
                    <button
                      onClick={() => alert('Certificate Document Preview: Validated against National Medical Commission database.')}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px]"
                    >
                      Inspect
                    </button>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-sky-600" />
                      <div>
                        <p className="font-bold text-slate-900">Post-Graduate Specialty Degree (MD/DM).pdf</p>
                        <p className="text-[10px] text-slate-400">Size: 1.8 MB</p>
                      </div>
                    </div>
                    <button
                      onClick={() => alert('Specialty Degree Preview: Verified from University records.')}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px]"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons for Super Admin */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleRequestDocs(selectedDoctor)}
                  className="px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 font-bold text-xs"
                >
                  Request Resubmission
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleReject(selectedDoctor)}
                    className="px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 font-bold text-xs"
                  >
                    Reject Application
                  </button>

                  <button
                    onClick={() => handleApprove(selectedDoctor)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve & Activate Doctor</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-8 text-center bg-white rounded-3xl border border-slate-200">
              <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500">Select a provider on the left to inspect verification documents.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
