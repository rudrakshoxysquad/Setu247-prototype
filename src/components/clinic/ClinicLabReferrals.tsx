import React, { useState } from 'react';
import { 
  ClinicLabReferral, 
  LabReferralStatus, 
  ClinicPatient, 
  ClinicDoctor, 
  ClinicBranch 
} from '../../types/clinic';
import { 
  FlaskConical, 
  Search, 
  Plus, 
  Filter, 
  Building2, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Eye, 
  Send, 
  Home, 
  X, 
  Download, 
  Activity,
  AlertCircle
} from 'lucide-react';

interface ClinicLabReferralsProps {
  referrals: ClinicLabReferral[];
  patients: ClinicPatient[];
  doctors: ClinicDoctor[];
  branches: ClinicBranch[];
  activeBranchFilter: string;
  autoOpenCreateModal?: boolean;
  onAddReferral: (referral: ClinicLabReferral) => void;
  onUpdateStatus: (referralId: string, status: LabReferralStatus) => void;
}

const PARTNER_LABS = [
  { id: 'l1', name: 'Prancura Central Diagnostic & Imaging Hub', accr: 'NABL & CAP Certified', turn: '4-6 hours' },
  { id: 'l2', name: 'Metropolis Healthcare Reference Lab', accr: 'NABL Accredited', turn: 'Same-day (8 hours)' },
  { id: 'l3', name: 'Apollo Diagnostics Centre', accr: 'NABL Accredited', turn: 'Next Morning' },
  { id: 'l4', name: 'Suburban Diagnostics (Imaging & Pathology)', accr: 'ISO & NABL', turn: 'Same-day' }
];

const AVAILABLE_TESTS = [
  'Complete Blood Count (CBC) + ESR',
  'Comprehensive Metabolic Panel (CMP)',
  'Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)',
  'Glycated Hemoglobin (HbA1c) & Fasting Plasma Glucose',
  'Thyroid Stimulating Hormone (Ultra-sensitive TSH)',
  'Liver Function Profile (SGOT, SGPT, Bilirubin)',
  'Kidney Function Test (Serum Creatinine, Urea, eGFR)',
  '12-Lead Resting Digital Electrocardiogram (ECG)',
  'Digital Chest Radiograph (PA View)',
  'Whole Abdomen & Pelvic Ultrasound (USG)',
  'Serum Vitamin D3 & B12 Levels',
  'Urine Routine & Microscopic Examination'
];

const STATUS_PIPELINE: LabReferralStatus[] = [
  'Draft',
  'Sent',
  'Accepted',
  'Scheduled',
  'Sample Collection Pending',
  'Processing',
  'Report Available',
  'Completed',
  'Cancelled'
];

export const ClinicLabReferrals: React.FC<ClinicLabReferralsProps> = ({
  referrals,
  patients,
  doctors,
  branches,
  activeBranchFilter,
  autoOpenCreateModal = false,
  onAddReferral,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | LabReferralStatus>('all');
  const [selectedReferral, setSelectedReferral] = useState<ClinicLabReferral | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(autoOpenCreateModal);

  React.useEffect(() => {
    if (autoOpenCreateModal) {
      setIsCreateModalOpen(true);
    }
  }, [autoOpenCreateModal]);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Form states
  const [formPatientId, setFormPatientId] = useState('');
  const [formDoctorId, setFormDoctorId] = useState('');
  const [formBranchId, setFormBranchId] = useState(branches[0]?.id || 'b1');
  const [formLab, setFormLab] = useState(PARTNER_LABS[0].name);
  const [selectedTests, setSelectedTests] = useState<string[]>([AVAILABLE_TESTS[0]]);
  const [formSamplePreference, setFormSamplePreference] = useState<'Home Sample Collection' | 'Diagnostic Center Visit'>('Diagnostic Center Visit');
  const [formNotes, setFormNotes] = useState('Patient fasting 10 hours required. Morning sample collection.');

  // Filtering
  const filteredReferrals = referrals.filter(ref => {
    const matchesBranch = activeBranchFilter === 'all' || ref.branchId === activeBranchFilter;
    const matchesStatus = statusFilter === 'all' || ref.status === statusFilter;
    const matchesSearch = ref.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ref.labName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ref.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ref.testNames.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesBranch && matchesStatus && matchesSearch;
  });

  const toggleTestSelection = (test: string) => {
    if (selectedTests.includes(test)) {
      if (selectedTests.length > 1) {
        setSelectedTests(selectedTests.filter(t => t !== test));
      }
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const handleOpenCreate = () => {
    if (patients.length > 0 && !formPatientId) setFormPatientId(patients[0].id);
    if (doctors.length > 0 && !formDoctorId) setFormDoctorId(doctors[0].id);
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === formPatientId) || patients[0];
    const doc = doctors.find(d => d.id === formDoctorId) || doctors[0];

    const newLabRef: ClinicLabReferral = {
      id: `lab-ref-${Date.now().toString().slice(-4)}`,
      patientId: pat.id,
      patientName: pat.name,
      doctorId: doc.id,
      doctorName: doc.name,
      appointmentId: `APT-${Date.now().toString().slice(-4)}`,
      labName: formLab,
      testNames: selectedTests,
      referralDate: '2026-10-26',
      sampleCollectionPreference: formSamplePreference,
      branchId: formBranchId,
      status: 'Sent',
      notes: formNotes
    };

    onAddReferral(newLabRef);
    setIsCreateModalOpen(false);
  };

  const getStatusBadge = (status: LabReferralStatus) => {
    switch (status) {
      case 'Draft':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">Draft</span>;
      case 'Sent':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">Requisition Sent</span>;
      case 'Accepted':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">Lab Accepted</span>;
      case 'Scheduled':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">Slot Scheduled</span>;
      case 'Sample Collection Pending':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">Phlebotomy Pending</span>;
      case 'Processing':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">In Analyzer</span>;
      case 'Report Available':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 animate-pulse">Report Ready</span>;
      case 'Completed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">Completed</span>;
      case 'Cancelled':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">Cancelled</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1">
            <FlaskConical className="w-4 h-4" />
            Diagnostic & Pathology Network
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Lab & Diagnostics Referrals</h1>
          <p className="text-sm text-slate-500 mt-1">
            Order pathology tests, imaging investigations, schedule phlebotomy home sample pick-ups, and review digital reports.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Diagnostic Requisition
          </button>
        </div>
      </div>

      {/* Partner Labs Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PARTNER_LABS.map(lab => (
          <div key={lab.id} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate">{lab.name}</h4>
              <p className="text-[11px] text-slate-500">{lab.accr}</p>
              <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-sky-600">
                <Clock className="w-3 h-3" />
                TAT: {lab.turn}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Requisitions Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Patient, Test name, Lab, or Requisition ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Pipeline:
            </span>
            {(['all', 'Sent', 'Accepted', 'Sample Collection Pending', 'Processing', 'Report Available', 'Completed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-sky-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {st === 'all' ? 'All Requisitions' : st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Requisition ID</th>
                <th className="px-4 py-3.5">Patient Details</th>
                <th className="px-4 py-3.5">Requested Investigations</th>
                <th className="px-4 py-3.5">Diagnostic Provider</th>
                <th className="px-4 py-3.5">Collection Mode</th>
                <th className="px-4 py-3.5 text-center">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReferrals.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    <FlaskConical className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    No diagnostic referrals found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredReferrals.map((ref) => (
                  <tr key={ref.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <div className="font-semibold text-sky-600">{ref.id}</div>
                      <div className="text-xs text-slate-400">{ref.referralDate}</div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-medium text-slate-900">{ref.patientName}</div>
                      <div className="text-xs text-slate-500">Dr: {ref.doctorName}</div>
                    </td>
                    <td className="px-4 py-3.5 max-w-sm">
                      <div className="flex flex-wrap gap-1">
                        {ref.testNames.map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-medium text-slate-800 text-xs">{ref.labName}</div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${
                        ref.sampleCollectionPreference === 'Home Sample Collection'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-sky-50 text-sky-700 border border-sky-200'
                      }`}>
                        {ref.sampleCollectionPreference === 'Home Sample Collection' ? <Home className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
                        {ref.sampleCollectionPreference === 'Home Sample Collection' ? 'Home Pickup' : 'Center Visit'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      {getStatusBadge(ref.status)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedReferral(ref)}
                          title="View Requisition Details"
                          className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {ref.status === 'Report Available' && (
                          <button
                            onClick={() => {
                              setSelectedReferral(ref);
                              setIsReportModalOpen(true);
                            }}
                            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            View Report
                          </button>
                        )}
                        {ref.status === 'Sent' && (
                          <button
                            onClick={() => onUpdateStatus(ref.id, 'Accepted')}
                            className="px-2.5 py-1 text-xs font-semibold bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-lg"
                          >
                            Accept
                          </button>
                        )}
                        {ref.status === 'Accepted' && (
                          <button
                            onClick={() => onUpdateStatus(ref.id, 'Processing')}
                            className="px-2.5 py-1 text-xs font-semibold bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg"
                          >
                            Process
                          </button>
                        )}
                        {ref.status === 'Processing' && (
                          <button
                            onClick={() => onUpdateStatus(ref.id, 'Report Available')}
                            className="px-2.5 py-1 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs"
                          >
                            Ready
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

      {/* SAMPLE CLINICAL REPORT PREVIEW MODAL */}
      {isReportModalOpen && selectedReferral && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-300">
            {/* Report Paper */}
            <div className="border border-slate-200 p-6 rounded-2xl bg-white">
              <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <FlaskConical className="w-6 h-6 text-sky-600" />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{selectedReferral.labName}</h3>
                      <p className="text-[11px] text-slate-500">ISO 15189:2012 Certified • NABL Accreditation: MC-2094</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                    Diagnostic Pathology Report (Illustrative Demo)
                  </span>
                  <div className="text-xs text-slate-500 mt-1">Ref ID: {selectedReferral.id}</div>
                </div>
              </div>

              {/* Patient header */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-xl mb-4 border border-slate-100">
                <div>
                  <span className="text-slate-400">Patient Name:</span>
                  <p className="font-bold text-slate-900">{selectedReferral.patientName}</p>
                  <p className="text-slate-500">Patient ID: {selectedReferral.patientId}</p>
                </div>
                <div>
                  <span className="text-slate-400">Referring Physician:</span>
                  <p className="font-bold text-slate-900">{selectedReferral.doctorName}</p>
                  <p className="text-slate-500">Date Reported: {selectedReferral.referralDate}</p>
                </div>
              </div>

              {/* Illustrative Findings Table */}
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Laboratory Findings & Biological Reference Ranges
              </h4>
              <table className="w-full text-xs mb-4 border border-slate-200">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2 text-left">Investigation / Analyte</th>
                    <th className="p-2 text-center">Observed Result</th>
                    <th className="p-2 text-center">Units</th>
                    <th className="p-2 text-left">Biological Reference Interval</th>
                    <th className="p-2 text-center">Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2 font-medium">Hemoglobin (Hb)</td>
                    <td className="p-2 text-center font-bold text-slate-900">14.2</td>
                    <td className="p-2 text-center text-slate-500">g/dL</td>
                    <td className="p-2 text-slate-600">13.0 - 17.0</td>
                    <td className="p-2 text-center text-emerald-600 font-bold">NORMAL</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-medium">Fasting Blood Glucose</td>
                    <td className="p-2 text-center font-bold text-amber-600">108.0</td>
                    <td className="p-2 text-center text-slate-500">mg/dL</td>
                    <td className="p-2 text-slate-600">70.0 - 99.0</td>
                    <td className="p-2 text-center text-amber-600 font-bold">BORDERLINE</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-medium">Total Cholesterol</td>
                    <td className="p-2 text-center font-bold text-slate-900">182.0</td>
                    <td className="p-2 text-center text-slate-500">mg/dL</td>
                    <td className="p-2 text-slate-600">&lt; 200.0</td>
                    <td className="p-2 text-center text-emerald-600 font-bold">OPTIMAL</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-medium">Serum Creatinine</td>
                    <td className="p-2 text-center font-bold text-slate-900">0.95</td>
                    <td className="p-2 text-center text-slate-500">mg/dL</td>
                    <td className="p-2 text-slate-600">0.70 - 1.20</td>
                    <td className="p-2 text-center text-emerald-600 font-bold">NORMAL</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-medium">Thyroid Stimulating Hormone (TSH)</td>
                    <td className="p-2 text-center font-bold text-slate-900">2.45</td>
                    <td className="p-2 text-center text-slate-500">µIU/mL</td>
                    <td className="p-2 text-slate-600">0.40 - 4.20</td>
                    <td className="p-2 text-center text-emerald-600 font-bold">NORMAL</td>
                  </tr>
                </tbody>
              </table>

              <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500 border border-slate-200">
                <span className="font-semibold text-slate-700">Clinical Interpretation:</span> All parameters within target biological reference intervals. Mild fasting hyperglycemia noted; recommend dietary counseling and follow-up HbA1c in 3 months.
              </div>

              {/* End of report */}
              <div className="flex justify-between items-end pt-4 mt-3 border-t border-slate-200 text-[10px] text-slate-400">
                <span>Verified by Senior Biochemist & MD Pathologist</span>
                <span className="italic">Prancura Integrated Diagnostics Network • End of Report</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4">
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close Preview
              </button>
              <button
                onClick={() => alert(`Simulated: Downloaded PDF diagnostic report for ${selectedReferral.patientName}`)}
                className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REQUISITION DETAILS MODAL */}
      {selectedReferral && !isReportModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-slate-900">{selectedReferral.id}</span>
                  {getStatusBadge(selectedReferral.status)}
                </div>
                <p className="text-xs text-slate-500 mt-1">Diagnostic order to {selectedReferral.labName}</p>
              </div>
              <button 
                onClick={() => setSelectedReferral(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <span className="text-slate-400 font-medium">Patient:</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedReferral.patientName}</p>
                  <p className="text-slate-500">ID: {selectedReferral.patientId}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Referring Doctor:</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedReferral.doctorName}</p>
                  <p className="text-slate-500">Appt: {selectedReferral.appointmentId}</p>
                </div>
              </div>

              <div>
                <span className="text-slate-400 font-medium uppercase text-[10px] tracking-wider block mb-1.5">
                  Ordered Tests & Panels ({selectedReferral.testNames.length})
                </span>
                <div className="space-y-1">
                  {selectedReferral.testNames.map((t, idx) => (
                    <div key={idx} className="p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800 flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-sky-600" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Collection Preference:</span>
                  <span className="font-semibold text-slate-800">{selectedReferral.sampleCollectionPreference}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Order Date:</span>
                  <span className="font-semibold text-slate-800">{selectedReferral.referralDate}</span>
                </div>
              </div>

              {selectedReferral.notes && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                  <span className="font-bold">Clinical Instructions:</span> {selectedReferral.notes}
                </div>
              )}

              {/* Status Update Pipeline */}
              <div className="pt-2">
                <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-2">Update Testing Pipeline:</span>
                <div className="flex flex-wrap gap-1.5">
                  {STATUS_PIPELINE.map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        onUpdateStatus(selectedReferral.id, st);
                        setSelectedReferral({ ...selectedReferral, status: st });
                      }}
                      className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${
                        selectedReferral.status === st
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => setSelectedReferral(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE LAB REFERRAL MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">New Diagnostic Requisition</h3>
                <p className="text-xs text-slate-500">Order pathology, biochemistry, or radiology investigations.</p>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="py-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Patient *</label>
                  <select
                    value={formPatientId}
                    onChange={(e) => setFormPatientId(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Referring Doctor *</label>
                  <select
                    value={formDoctorId}
                    onChange={(e) => setFormDoctorId(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Diagnostic Provider *</label>
                  <select
                    value={formLab}
                    onChange={(e) => setFormLab(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {PARTNER_LABS.map(l => (
                      <option key={l.id} value={l.name}>{l.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Clinic Branch</label>
                  <select
                    value={formBranchId}
                    onChange={(e) => setFormBranchId(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Test Selection Checkboxes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Select Tests from Catalog ({selectedTests.length} selected) *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto p-2 border border-slate-200 rounded-xl bg-slate-50/50">
                  {AVAILABLE_TESTS.map(t => {
                    const isSelected = selectedTests.includes(t);
                    return (
                      <label
                        key={t}
                        className={`flex items-start gap-2 p-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                          isSelected
                            ? 'bg-sky-50 border-sky-300 text-sky-900 font-medium'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleTestSelection(t)}
                          className="mt-0.5 text-sky-600 rounded"
                        />
                        <span className="leading-tight">{t}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Sample Collection Mode */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Sample Collection Mode</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs cursor-pointer ${
                    formSamplePreference === 'Diagnostic Center Visit'
                      ? 'border-sky-500 bg-sky-50/50 text-sky-900 font-medium'
                      : 'border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="samplePref"
                      checked={formSamplePreference === 'Diagnostic Center Visit'}
                      onChange={() => setFormSamplePreference('Diagnostic Center Visit')}
                      className="text-sky-600"
                    />
                    <Building2 className="w-4 h-4 text-sky-600" />
                    Patient Visits Center
                  </label>

                  <label className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs cursor-pointer ${
                    formSamplePreference === 'Home Sample Collection'
                      ? 'border-sky-500 bg-sky-50/50 text-sky-900 font-medium'
                      : 'border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="samplePref"
                      checked={formSamplePreference === 'Home Sample Collection'}
                      onChange={() => setFormSamplePreference('Home Sample Collection')}
                      className="text-sky-600"
                    />
                    <Home className="w-4 h-4 text-amber-600" />
                    Home Phlebotomy Pickup
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Fasting / Preparation Instructions</label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Order Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
