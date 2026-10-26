import React, { useState } from 'react';
import {
  Pill,
  PlusCircle,
  Search,
  Filter,
  Eye,
  Printer,
  Trash2,
  CheckCircle2,
  Clock,
  User,
  Stethoscope,
  X,
  FileText,
  AlertCircle,
  Download
} from 'lucide-react';
import {
  ClinicPrescription,
  ClinicPrescriptionItem,
  ClinicPatient,
  ClinicDoctor,
  ClinicAppointment
} from '../../types/clinic';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicPrescriptionManagerProps {
  prescriptions: ClinicPrescription[];
  patients: ClinicPatient[];
  doctors: ClinicDoctor[];
  appointments?: ClinicAppointment[];
  branches?: ClinicBranch[];
  activeBranchFilter?: string;
  onCreatePrescription?: (newRx: ClinicPrescription) => void;
  onAddPrescription?: (newRx: ClinicPrescription) => void;
  onReferToPharmacy?: (rx: ClinicPrescription) => void;
}

export const ClinicPrescriptionManager: React.FC<ClinicPrescriptionManagerProps> = ({
  prescriptions = [],
  patients = [],
  doctors = [],
  appointments = [],
  branches = [],
  activeBranchFilter = 'all',
  onCreatePrescription,
  onAddPrescription,
  onReferToPharmacy
}) => {
  const { showToast } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [previewPrescription, setPreviewPrescription] = useState<ClinicPrescription | null>(null);

  // Form states
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || '');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(appointments[0]?.id || '');
  const [diagnosis, setDiagnosis] = useState('Acute upper respiratory tract infection with mild bronchospasm');
  const [refillInfo, setRefillInfo] = useState('1 Refill Permitted within 30 days');
  const [followUpNotes, setFollowUpNotes] = useState('Review in clinic after 7 days if symptoms persist.');

  const [medicineRows, setMedicineRows] = useState<ClinicPrescriptionItem[]>([
    {
      name: 'Amoxicillin + Clavulanic Acid (Augmentin)',
      dosage: '625mg',
      form: 'Tablet',
      frequency: '1-0-1 (After Food)',
      duration: '5 Days',
      instructions: 'Complete full course. Take after breakfast and dinner.'
    },
    {
      name: 'Montelukast + Levocetirizine (Montair-LC)',
      dosage: '10mg / 5mg',
      form: 'Tablet',
      frequency: '0-0-1 (Night before sleep)',
      duration: '7 Days',
      instructions: 'Relief of nocturnal cough and airway congestion.'
    }
  ]);

  const filteredPrescriptions = prescriptions.filter(p => {
    const matchesBranch = !activeBranchFilter || activeBranchFilter === 'all' || p.branchId === activeBranchFilter;
    const matchesSearch = 
      p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesSearch;
  });

  const handleAddMedicineRow = () => {
    setMedicineRows(prev => [
      ...prev,
      {
        name: '',
        dosage: '',
        form: 'Tablet',
        frequency: '1-0-1 (After Food)',
        duration: '5 Days',
        instructions: 'Take with warm water.'
      }
    ]);
  };

  const handleRemoveMedicineRow = (index: number) => {
    if (medicineRows.length === 1) {
      showToast('warning', 'Row Required', 'Prescription must contain at least one medication item.');
      return;
    }
    setMedicineRows(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateMedicineRow = (index: number, field: keyof ClinicPrescriptionItem, value: string) => {
    setMedicineRows(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row));
  };

  const handleSavePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === selectedPatientId) || patients[0];
    const doctor = doctors.find(d => d.id === selectedDoctorId) || doctors[0];

    if (!patient || !doctor) {
      showToast('error', 'Incomplete Form', 'Please ensure a patient and doctor are selected.');
      return;
    }

    if (medicineRows.some(m => !m.name.trim())) {
      showToast('error', 'Incomplete Form', 'Please fill in medication names for all rows.');
      return;
    }

    const newRx: ClinicPrescription = {
      id: `RX-CP-${400 + prescriptions.length + 1}`,
      patientId: patient.id,
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      doctorId: doctor.id,
      doctorName: doctor.name,
      appointmentId: selectedAppointmentId || 'APT-OPD-WALKIN',
      branchId: activeBranchFilter !== 'all' ? activeBranchFilter : (branches[0]?.id || 'branch-1'),
      issueDate: '2026-10-26',
      diagnosis,
      medicines: medicineRows,
      refillInfo,
      followUpNotes,
      status: 'Active'
    };

    if (onCreatePrescription) {
      onCreatePrescription(newRx);
    } else if (onAddPrescription) {
      onAddPrescription(newRx);
    }
    setIsCreateModalOpen(false);
    showToast('success', 'e-Prescription Issued', `Signed digital prescription ${newRx.id} generated for ${patient.name}.`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                Clinic Electronic Prescription (e-Rx) System
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              ABDM Level 4 verified digital prescriptions with dosage regimens, allergy checking, and pharmacy routing
            </p>
          </div>

          <button
            onClick={() => {
              setDiagnosis('Acute viral rhinitis with non-productive dry cough');
              setIsCreateModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Prescription</span>
          </button>
        </div>

        {/* Search */}
        <div className="mt-4 max-w-sm">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Rx ID, patient, doctor, or diagnosis..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>
      </div>

      {/* Prescription Directory Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/75 border-b border-slate-200/80 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4 font-bold">Prescription ID</th>
                <th className="py-3.5 px-4 font-bold">Patient Details</th>
                <th className="py-3.5 px-4 font-bold">Prescribing Physician</th>
                <th className="py-3.5 px-4 font-bold">Clinical Diagnosis</th>
                <th className="py-3.5 px-4 font-bold">Medicines Prescribed</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPrescriptions.map(rx => (
                <tr key={rx.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-sky-700">{rx.id}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Issued: {rx.issueDate}</p>
                    <p className="text-[10px] text-slate-400 font-mono">Appt: {rx.appointmentId}</p>
                  </td>

                  <td className="py-3.5 px-4">
                    <p className="font-bold text-slate-900">{rx.patientName}</p>
                    <p className="text-[10px] text-slate-500">{rx.patientAge}y, {rx.patientGender}</p>
                  </td>

                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-800">{rx.doctorName}</p>
                    <p className="text-[10px] text-slate-400">CarePlus Clinical Staff</p>
                  </td>

                  <td className="py-3.5 px-4">
                    <p className="text-slate-700 font-medium truncate max-w-[200px]" title={rx.diagnosis}>
                      {rx.diagnosis}
                    </p>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-800 border border-sky-200">
                      {rx.medicines.length} Medication Items
                    </span>
                    <p className="text-[10px] text-slate-400 truncate max-w-[160px] mt-0.5">
                      {rx.medicines.map(m => m.name.split(' ')[0]).join(', ')}
                    </p>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {rx.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setPreviewPrescription(rx)}
                        className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                        title="View Print Preview"
                      >
                        <Eye className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                        <span>Preview</span>
                      </button>

                      <button
                        onClick={() => {
                          if (onReferToPharmacy) {
                            onReferToPharmacy(rx);
                          } else {
                            showToast('success', 'e-Prescription Dispatched', `Prescription ${rx.id} routed to partner pharmacy.`);
                          }
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-bold cursor-pointer"
                        title="Route to Partner Pharmacy"
                      >
                        Route to Rx
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE PRESCRIPTION MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">Create Electronic Prescription</h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePrescription} className="space-y-4 text-xs mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Patient</label>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Prescribing Doctor</label>
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => setSelectedDoctorId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Diagnosis & Clinical Findings</label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  required
                />
              </div>

              {/* Dynamic Medicine Rows */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Medication Items ({medicineRows.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddMedicineRow}
                    className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Medicine</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {medicineRows.map((row, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-700 text-[11px]">Medication #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveMedicineRow(idx)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={row.name}
                          onChange={(e) => handleUpdateMedicineRow(idx, 'name', e.target.value)}
                          placeholder="Medicine name (e.g. Paracetamol)"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 bg-white"
                          required
                        />
                        <input
                          type="text"
                          value={row.dosage}
                          onChange={(e) => handleUpdateMedicineRow(idx, 'dosage', e.target.value)}
                          placeholder="Dosage (e.g. 500mg)"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 bg-white"
                          required
                        />
                        <select
                          value={row.form}
                          onChange={(e) => handleUpdateMedicineRow(idx, 'form', e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        >
                          <option>Tablet</option>
                          <option>Capsule</option>
                          <option>Syrup</option>
                          <option>Injection</option>
                          <option>Inhaler</option>
                          <option>Drops</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={row.frequency}
                          onChange={(e) => handleUpdateMedicineRow(idx, 'frequency', e.target.value)}
                          placeholder="Frequency (e.g. 1-0-1)"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        />
                        <input
                          type="text"
                          value={row.duration}
                          onChange={(e) => handleUpdateMedicineRow(idx, 'duration', e.target.value)}
                          placeholder="Duration (e.g. 5 Days)"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        />
                        <input
                          type="text"
                          value={row.instructions}
                          onChange={(e) => handleUpdateMedicineRow(idx, 'instructions', e.target.value)}
                          placeholder="Instructions (e.g. After Food)"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Refill Authorization</label>
                  <input
                    type="text"
                    value={refillInfo}
                    onChange={(e) => setRefillInfo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Follow-up Notes</label>
                  <input
                    type="text"
                    value={followUpNotes}
                    onChange={(e) => setFollowUpNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-sm"
                >
                  Sign & Issue e-Prescription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINT-FRIENDLY PREVIEW MODAL */}
      {previewPrescription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 no-print">
              <span className="text-xs font-bold text-slate-500 uppercase">Print-Friendly Prescription Dossier</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Rx</span>
                </button>
                <button
                  onClick={() => setPreviewPrescription(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Prescription Template */}
            <div className="p-5 border-2 border-slate-200 rounded-2xl bg-white space-y-4 text-xs mt-3 print:m-0 print:border-none">
              <div className="flex justify-between items-start border-b-2 border-sky-600 pb-3">
                <div>
                  <h2 className="text-base font-black text-sky-800">CarePlus Multi-Specialty Clinics</h2>
                  <p className="text-[10px] text-slate-500">NABH Accredited Ambulatory Day Care Network</p>
                  <p className="text-[10px] text-slate-400">BKC Healthcare Boulevard, Mumbai 400051</p>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-sky-700 text-xs">{previewPrescription.id}</span>
                  <p className="text-[10px] text-slate-500">Date: {previewPrescription.issueDate}</p>
                </div>
              </div>

              {/* Patient and Doctor Info */}
              <div className="grid grid-cols-2 gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px]">
                <div>
                  <span className="text-slate-400 block font-bold">PATIENT DETAILS:</span>
                  <p className="font-bold text-slate-900">{previewPrescription.patientName}</p>
                  <p className="text-slate-600">{previewPrescription.patientAge} Years / {previewPrescription.patientGender}</p>
                  <p className="font-mono text-slate-500">{previewPrescription.patientId}</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block font-bold">PRESCRIBING PHYSICIAN:</span>
                  <p className="font-bold text-slate-900">{previewPrescription.doctorName}</p>
                  <p className="text-sky-700">Medical Council Reg. Active</p>
                </div>
              </div>

              {/* Diagnosis */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Provisional Diagnosis:</span>
                <p className="font-semibold text-slate-900 mt-0.5">{previewPrescription.diagnosis}</p>
              </div>

              {/* Medicines Table */}
              <div className="pt-2">
                <span className="text-sm font-black text-sky-800 block mb-2 font-serif">Rx (Medications)</span>
                <div className="space-y-2">
                  {previewPrescription.medicines.map((med, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs">
                      <div className="flex justify-between items-center font-bold text-slate-900">
                        <span>{idx + 1}. {med.name} ({med.dosage})</span>
                        <span className="text-sky-700 text-[11px]">{med.form}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-600 mt-1">
                        <span><strong>Regimen:</strong> {med.frequency}</span>
                        <span><strong>Duration:</strong> {med.duration}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 italic mt-0.5">{med.instructions}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Refills & Follow-up */}
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[10px] space-y-1">
                <p><strong>Refills:</strong> {previewPrescription.refillInfo}</p>
                <p><strong>Follow-Up:</strong> {previewPrescription.followUpNotes}</p>
              </div>

              {/* Digital Signature */}
              <div className="pt-4 border-t border-slate-200 flex justify-between items-end">
                <div className="text-[9px] text-slate-400 max-w-xs">
                  Digitally signed via ABDM Health Locker API with 256-bit hash verification. (Illustrative sample prototype record).
                </div>
                <div className="text-center">
                  <div className="w-24 h-8 border-b border-slate-400 flex items-center justify-center font-serif italic text-xs text-slate-600">
                    Dr. Kulkarni
                  </div>
                  <span className="text-[9px] text-slate-400">Authorized Signature</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2 no-print">
              <button
                onClick={() => setPreviewPrescription(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
