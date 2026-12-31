import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabDoctorReferral } from '../../types/laboratory';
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
  X
} from 'lucide-react';

export const LabDoctorReferrals: React.FC = () => {
  const { doctors, showToast } = usePlatform();
  const [referrals, setReferrals] = useState<LabDoctorReferral[]>(labService.getDoctorReferrals());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // New Referral Modal State
  const [isNewReferralModalOpen, setIsNewReferralModalOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || 'doc-1');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('+91 ');
  const [referredTestsText, setReferredTestsText] = useState('Complete Blood Count (CBC), Lipid Profile');
  const [clinicalNotes, setClinicalNotes] = useState('');

  const refreshData = () => {
    setReferrals(labService.getDoctorReferrals());
  };

  const filteredReferrals = referrals.filter((ref) => {
    if (statusFilter !== 'all' && ref.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        ref.doctorName.toLowerCase().includes(q) ||
        ref.patientName.toLowerCase().includes(q) ||
        ref.referralCode.toLowerCase().includes(q) ||
        ref.hospitalOrClinic.toLowerCase().includes(q) ||
        ref.referredTests.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const totalPoints = referrals.reduce((sum, r) => sum + r.rewardPoints, 0);
  const settledCount = referrals.filter((r) => r.paymentSettled).length;

  const handleSettlePayout = (id: string, doctorName: string, amount: number) => {
    labService.settleDoctorReferral(id);
    refreshData();
    showToast('success', 'Referral Credit Settled', `Credited ₹${amount} referral honorarium / points to ${doctorName}'s platform wallet.`);
  };

  const handleSendReportToDoctor = (ref: LabDoctorReferral) => {
    showToast('success', 'Clinical Report Dispatched', `Digital lab report and flagged highlights transmitted directly to ${ref.doctorName}'s EMR inbox.`);
  };

  const handleCreateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      showToast('warning', 'Patient Name Required', 'Please enter patient name.');
      return;
    }

    const doc = doctors.find((d) => d.id === selectedDoctorId) || doctors[0];
    const testsArray = referredTestsText.split(',').map((t) => t.trim()).filter(Boolean);

    labService.createDoctorReferral({
      doctorId: doc.id,
      doctorName: doc.name,
      doctorSpecialty: doc.specialty,
      hospitalOrClinic: doc.hospitalAffiliation || 'Setu247 Network Hospital',
      doctorPhone: '+91 98112 34567',
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      referredTests: testsArray.length > 0 ? testsArray : ['CBC', 'Routine Biochemical Assay'],
      date: new Date().toISOString().split('T')[0],
      commissionEarned: 200,
      rewardPoints: 200,
      status: 'Prescription Uploaded',
      clinicalNotes: clinicalNotes.trim()
    });

    setIsNewReferralModalOpen(false);
    refreshData();
    showToast('success', 'Referral Logged', `Linked prescription referral under ${doc.name}. +200 Partner points assigned.`);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-800">
              Provider Collaboration Network
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Direct Doctor EMR Integration</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Doctor Referral & Prescription Management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Track referring clinical specialists, intake digital prescriptions, dispatch reports directly to doctors, and administer partner reward credits.
          </p>
        </div>

        <button
          onClick={() => setIsNewReferralModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Doctor Referral</span>
        </button>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Doctor Referrals</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{referrals.length}</span>
            <span className="text-[10px] text-indigo-600 font-bold">This Month</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Partner Points Awarded</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-sky-700">{totalPoints} pts</span>
            <span className="text-[10px] text-sky-600 font-bold">Wallet Credits</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Dispatched to Doctors</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-700">
              {referrals.filter((r) => r.status === 'Report Dispatched' || r.status === 'Results Verified').length}
            </span>
            <span className="text-[10px] text-emerald-600 font-bold">Closed Loop</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Settled Honorarium</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-teal-700">{settledCount} / {referrals.length}</span>
            <span className="text-[10px] text-teal-600 font-bold">Reconciled</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Doctor Name, Referral Code, Hospital, or Patient..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Referral Statuses</option>
            <option value="Prescription Uploaded">Prescription Uploaded</option>
            <option value="Sample Collected">Sample Collected</option>
            <option value="Results Verified">Results Verified</option>
            <option value="Report Dispatched">Report Dispatched</option>
          </select>
        </div>
      </div>

      {/* Referrals Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
        {filteredReferrals.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-700">No doctor referrals found</h4>
            <p className="text-[11px] text-slate-400">Click &ldquo;Log Doctor Referral&rdquo; to intake a new practitioner prescription.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Referral Code</th>
                  <th className="py-3 px-4">Referring Doctor</th>
                  <th className="py-3 px-4">Patient</th>
                  <th className="py-3 px-4">Tests Ordered</th>
                  <th className="py-3 px-4">Honorarium / Points</th>
                  <th className="py-3 px-4">Workflow Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReferrals.map((ref) => (
                  <tr key={ref.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Code & Date */}
                    <td className="py-3 px-4">
                      <span className="font-mono font-bold text-indigo-700 block">{ref.referralCode}</span>
                      <span className="text-[10px] text-slate-400 block">{ref.date}</span>
                    </td>

                    {/* Doctor */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                          <Stethoscope className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">{ref.doctorName}</span>
                          <span className="text-[10px] text-slate-500 block truncate max-w-xs">
                            {ref.doctorSpecialty} • {ref.hospitalOrClinic}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Patient */}
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block">{ref.patientName}</span>
                      <span className="text-[10px] text-slate-500 block">{ref.patientPhone}</span>
                    </td>

                    {/* Tests */}
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {ref.referredTests.map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Points / Commission */}
                    <td className="py-3 px-4">
                      <span className="font-black text-sky-700 block">+{ref.rewardPoints} pts</span>
                      <span className="text-[10px] font-semibold text-slate-500 block">
                        ₹{ref.commissionEarned} {ref.paymentSettled ? '• Settled' : '• Pending'}
                      </span>
                    </td>

                    {/* Workflow Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          ref.status === 'Report Dispatched'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ref.status === 'Results Verified'
                            ? 'bg-teal-100 text-teal-800'
                            : ref.status === 'Sample Collected'
                            ? 'bg-sky-100 text-sky-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {ref.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleSendReportToDoctor(ref)}
                          title="Dispatch Digital Report to Doctor"
                          className="px-2.5 py-1 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Send className="w-3 h-3" />
                          <span>Dispatch</span>
                        </button>

                        {!ref.paymentSettled && (
                          <button
                            onClick={() => handleSettlePayout(ref.id, ref.doctorName, ref.commissionEarned)}
                            title="Settle Referral Commission"
                            className="px-2.5 py-1 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                          >
                            Settle Payout
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* NEW DOCTOR REFERRAL MODAL */}
      {isNewReferralModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Log Healthcare Provider Referral
              </h3>
              <button onClick={() => setIsNewReferralModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateReferral} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Select Referring Doctor / Clinic
                </label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.specialty}) • {d.hospitalAffiliation}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Patient Name</label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Ramesh Saxena"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Patient Phone</label>
                  <input
                    type="text"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Referred Diagnostic Tests (Comma Separated)
                </label>
                <input
                  type="text"
                  value={referredTestsText}
                  onChange={(e) => setReferredTestsText(e.target.value)}
                  placeholder="e.g. Complete Blood Count, Liver Function Tests (LFT), Lipid Profile"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Clinical Diagnosis / Referral Instructions
                </label>
                <input
                  type="text"
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  placeholder="e.g. Recurrent fever, check for microcytic anemia or transaminitis"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewReferralModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs cursor-pointer"
                >
                  Save Referral & Assign Honorarium
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
