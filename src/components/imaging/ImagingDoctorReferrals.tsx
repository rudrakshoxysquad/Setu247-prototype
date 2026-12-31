import React, { useState, useMemo } from 'react';
import { useImaging } from '../../hooks/useImaging';
import { ImagingDoctorReferral, ImagingModality } from '../../types/imaging';
import { INITIAL_DOCTORS, INITIAL_PATIENT_USERS } from '../../mock/mockData';
import {
  Stethoscope,
  Building2,
  Award,
  Search,
  Plus,
  Send,
  CheckCircle2,
  Clock,
  Phone,
  FileText,
  DollarSign,
  Share2,
  Sparkles,
  UserCheck,
  Check,
  X,
  ArrowRight,
  TrendingUp,
  Receipt
} from 'lucide-react';
import { ModalityBadge } from './shared/ImagingBadges';

interface ImagingDoctorReferralsProps {
  onNavigateToOrder?: (referral: ImagingDoctorReferral) => void;
}

export const ImagingDoctorReferrals: React.FC<ImagingDoctorReferralsProps> = ({
  onNavigateToOrder
}) => {
  const { referrals, createDoctorReferral, settleReferralPayout, getServices } = useImaging();
  const allServices = getServices();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [modalityFilter, setModalityFilter] = useState<string>('all');

  // New Referral Modal
  const [isNewReferralOpen, setIsNewReferralOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(INITIAL_DOCTORS[0]?.id || 'doc-1');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('+91 ');
  const [modality, setModality] = useState<ImagingModality>('MRI');
  const [referredExam, setReferredExam] = useState('Brain MRI (Routine / Epilepsy / Stroke / Contrast)');
  const [clinicalNotes, setClinicalNotes] = useState('');

  // Notice
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const filteredReferrals = useMemo(() => {
    return referrals.filter(ref => {
      if (statusFilter !== 'all' && ref.status !== statusFilter) return false;
      if (modalityFilter !== 'all' && ref.modality !== modalityFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const match =
          ref.doctorName.toLowerCase().includes(q) ||
          ref.patientName.toLowerCase().includes(q) ||
          ref.referralCode.toLowerCase().includes(q) ||
          ref.hospitalOrClinic.toLowerCase().includes(q) ||
          ref.referredExam.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [referrals, statusFilter, modalityFilter, searchQuery]);

  // Totals
  const totalIncentive = referrals.reduce((sum, r) => sum + r.commissionAmount, 0);
  const totalPoints = referrals.reduce((sum, r) => sum + r.rewardPoints, 0);
  const completedCount = referrals.filter(r => r.status === 'Scan Completed' || r.status === 'Report Dispatched').length;
  const settledCount = referrals.filter(r => r.payoutSettled).length;

  const handleSettlePayout = (id: string, doctorName: string, amount: number) => {
    const ok = settleReferralPayout(id);
    if (ok) {
      showNotice(`Incentive of ₹${amount} settled successfully for ${doctorName}.`);
    }
  };

  const handleCreateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = INITIAL_DOCTORS.find(d => d.id === selectedDoctorId) || INITIAL_DOCTORS[0];
    const srv = allServices.find(s => s.name === referredExam);
    const comm = Math.round((srv?.price || 2500) * 0.1); // 10% referral credit
    const pts = Math.round(comm / 10);

    const newRef = createDoctorReferral({
      doctorId: doc.id,
      doctorName: doc.name,
      doctorSpecialty: doc.specialty,
      hospitalOrClinic: doc.hospitalAffiliation,
      patientName: patientName.trim() || 'Demo Patient',
      patientPhone: patientPhone.trim() || '+91 98765 00000',
      modality,
      referredExam,
      clinicalNotes: clinicalNotes.trim() || 'Clinical indication specified by referring physician.',
      status: 'Prescription Issued',
      commissionAmount: comm,
      rewardPoints: pts,
      payoutSettled: false
    });

    setIsNewReferralOpen(false);
    showNotice(`Referral ${newRef.referralCode} from ${doc.name} logged into imaging system.`);
  };

  return (
    <div className="space-y-6">
      {/* Notice */}
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center justify-between shadow-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice(null)} className="text-emerald-700 hover:text-emerald-900 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-sky-600" />
            <span>Doctor Referral & Physician Liaison Management</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track referring clinical specialists, intake diagnostic prescriptions, calculate referral credits, and auto-dispatch digital reports.
          </p>
        </div>

        <button
          onClick={() => setIsNewReferralOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-indigo-500 hover:to-sky-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-sky-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Doctor Prescription Intake</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">Active Referrals Intake</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900">{referrals.length}</div>
          <p className="text-[11px] text-sky-600 font-bold mt-1">Hospital & Clinic Prescriptions</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">Scans Completed</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-600">{completedCount}</div>
          <p className="text-[11px] text-slate-500 mt-1">Reports generated & dispatched</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">Total Incentive Credits</span>
          <div className="text-xl sm:text-2xl font-black text-sky-700">
            ₹{totalIncentive.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">({totalPoints} Setu247 Reward Points)</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">Settled Payouts</span>
          <div className="text-xl sm:text-2xl font-black text-teal-600">
            {settledCount} / {referrals.length}
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Physician accounts reconciled</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search doctor, hospital, patient, or referral code..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Referral Stages</option>
            <option value="Prescription Issued">Prescription Issued</option>
            <option value="Appointment Scheduled">Appointment Scheduled</option>
            <option value="Scan Completed">Scan Completed</option>
            <option value="Report Dispatched">Report Dispatched</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={modalityFilter}
            onChange={e => setModalityFilter(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Modalities</option>
            <option value="CT Scan">CT Scan</option>
            <option value="MRI">MRI</option>
            <option value="Ultrasound">Ultrasound</option>
            <option value="X-ray / Radiography">X-ray / Radiography</option>
            <option value="Nuclear Medicine">Nuclear Medicine</option>
            <option value="Mammography">Mammography</option>
          </select>
        </div>
      </div>

      {/* Referrals Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Referral Code & Date</th>
                <th className="py-3 px-4">Referring Doctor</th>
                <th className="py-3 px-4">Patient Details</th>
                <th className="py-3 px-4">Referred Examination</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Incentive Credit</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredReferrals.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No doctor referrals match the current filters.
                  </td>
                </tr>
              ) : (
                filteredReferrals.map(ref => (
                  <tr key={ref.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-mono font-bold text-slate-900">{ref.referralCode}</div>
                      <div className="text-[11px] text-slate-400">{ref.date}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{ref.doctorName}</div>
                      <div className="text-[11px] text-slate-500 font-medium">{ref.doctorSpecialty}</div>
                      <div className="text-[10px] text-slate-400 truncate max-w-xs">{ref.hospitalOrClinic}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{ref.patientName}</div>
                      <div className="text-[11px] text-slate-500">{ref.patientPhone}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 line-clamp-1">{ref.referredExam}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <ModalityBadge modality={ref.modality} size="sm" />
                      </div>
                      <p className="text-[10px] text-slate-500 italic mt-0.5 truncate max-w-xs">
                        "{ref.clinicalNotes}"
                      </p>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        ref.status === 'Report Dispatched'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : ref.status === 'Scan Completed'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : ref.status === 'Appointment Scheduled'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}>
                        {ref.status}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-black text-slate-900 text-sm">₹{ref.commissionAmount}</div>
                      <div className="text-[10px] text-sky-600 font-semibold">{ref.rewardPoints} pts</div>
                      {ref.payoutSettled ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                          Settled {ref.payoutDate}
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                          Pending Settlement
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {!ref.payoutSettled && (
                          <button
                            onClick={() => handleSettlePayout(ref.id, ref.doctorName, ref.commissionAmount)}
                            className="px-2.5 py-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs transition-colors cursor-pointer"
                          >
                            Settle Payout
                          </button>
                        )}
                        {onNavigateToOrder && (
                          <button
                            onClick={() => onNavigateToOrder(ref)}
                            className="px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-lg transition-colors cursor-pointer flex items-center gap-0.5"
                          >
                            <span>Book</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: New Doctor Prescription Intake */}
      {isNewReferralOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase">Referral Prescription Intake</span>
                <h3 className="text-base font-bold text-slate-900">
                  Register Physician Imaging Referral
                </h3>
              </div>
              <button
                onClick={() => setIsNewReferralOpen(false)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateReferral} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Referring Doctor</label>
                <select
                  value={selectedDoctorId}
                  onChange={e => setSelectedDoctorId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                >
                  {INITIAL_DOCTORS.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialty} ({d.hospitalAffiliation})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Patient Full Name</label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={e => setPatientName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Patient Phone</label>
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={e => setPatientPhone(e.target.value)}
                    placeholder="+91 98765 12345"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Modality</label>
                  <select
                    value={modality}
                    onChange={e => {
                      const mod = e.target.value as ImagingModality;
                      setModality(mod);
                      const matching = allServices.filter(s => s.modality === mod);
                      if (matching.length > 0) setReferredExam(matching[0].name);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="CT Scan">CT Scan</option>
                    <option value="MRI">MRI</option>
                    <option value="Ultrasound">Ultrasound</option>
                    <option value="X-ray / Radiography">X-ray / Radiography</option>
                    <option value="Mammography">Mammography</option>
                    <option value="Nuclear Medicine">Nuclear Medicine</option>
                    <option value="DEXA Scan">DEXA Scan</option>
                    <option value="Interventional Radiology">Interventional Radiology</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Prescribed Examination</label>
                  <select
                    value={referredExam}
                    onChange={e => setReferredExam(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    {allServices.filter(s => s.modality === modality).map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Clinical Notes & Prescribed Protocol</label>
                <textarea
                  rows={2}
                  value={clinicalNotes}
                  onChange={e => setClinicalNotes(e.target.value)}
                  placeholder="e.g. Acute knee trauma, rule out ACL/meniscal tear before arthroscopy."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewReferralOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Log Referral
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
