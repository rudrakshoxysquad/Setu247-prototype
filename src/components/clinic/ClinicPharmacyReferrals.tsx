import React, { useState } from 'react';
import { 
  ClinicPharmacyReferral, 
  PharmacyReferralStatus, 
  ClinicPrescription, 
  ClinicPatient, 
  ClinicDoctor, 
  ClinicBranch 
} from '../../types/clinic';
import { 
  Pill, 
  Search, 
  Plus, 
  Filter, 
  Building2, 
  Clock, 
  CheckCircle2, 
  Truck, 
  PackageCheck, 
  X, 
  ExternalLink, 
  Eye, 
  Send,
  AlertCircle,
  FileText,
  User,
  ArrowRight
} from 'lucide-react';

interface ClinicPharmacyReferralsProps {
  referrals: ClinicPharmacyReferral[];
  prescriptions: ClinicPrescription[];
  patients: ClinicPatient[];
  doctors: ClinicDoctor[];
  branches: ClinicBranch[];
  activeBranchFilter: string;
  autoOpenCreateModal?: boolean;
  onAddReferral: (referral: ClinicPharmacyReferral) => void;
  onUpdateStatus: (referralId: string, status: PharmacyReferralStatus) => void;
}

const PARTNER_PHARMACIES = [
  { id: 'p1', name: 'Prancura Central Pharmacy Hub', type: 'Hospital & Network Depot', turnaround: '2-4 hours' },
  { id: 'p2', name: 'Apollo Pharmacy (Flagship)', type: 'Retail & Delivery Partner', turnaround: 'Instant 2-hour' },
  { id: 'p3', name: 'MedPlus Health Services', type: 'Neighborhood Chemist', turnaround: 'Same-day Pickup' },
  { id: 'p4', name: 'Wellness Forever 24x7', type: '24-hour Urgent Pharmacy', turnaround: '1-hour Express' }
];

const STATUS_FLOW: PharmacyReferralStatus[] = [
  'Draft',
  'Sent',
  'Accepted',
  'Processing',
  'Ready for Collection',
  'Dispatched',
  'Completed',
  'Cancelled'
];

export const ClinicPharmacyReferrals: React.FC<ClinicPharmacyReferralsProps> = ({
  referrals,
  prescriptions,
  patients,
  doctors,
  branches,
  activeBranchFilter,
  autoOpenCreateModal = false,
  onAddReferral,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PharmacyReferralStatus>('all');
  const [selectedReferral, setSelectedReferral] = useState<ClinicPharmacyReferral | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(autoOpenCreateModal);

  React.useEffect(() => {
    if (autoOpenCreateModal) {
      setIsCreateModalOpen(true);
    }
  }, [autoOpenCreateModal]);

  // Form states
  const [formPatientId, setFormPatientId] = useState('');
  const [formPrescriptionId, setFormPrescriptionId] = useState('');
  const [formPharmacy, setFormPharmacy] = useState(PARTNER_PHARMACIES[0].name);
  const [formDeliveryPreference, setFormDeliveryPreference] = useState<'Home Delivery' | 'Pharmacy Pickup'>('Home Delivery');
  const [formNotes, setFormNotes] = useState('Standard fulfillment. Patient requested generic equivalents if available.');

  // Filter referrals
  const filteredReferrals = referrals.filter(ref => {
    const matchesStatus = statusFilter === 'all' || ref.status === statusFilter;
    const matchesSearch = ref.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ref.pharmacyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ref.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ref.medicinesSummary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleOpenCreate = () => {
    if (patients.length > 0 && !formPatientId) {
      setFormPatientId(patients[0].id);
    }
    if (prescriptions.length > 0 && !formPrescriptionId) {
      setFormPrescriptionId(prescriptions[0].id);
    }
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === formPatientId) || patients[0];
    const rx = prescriptions.find(p => p.id === formPrescriptionId) || prescriptions[0];
    const doc = doctors.find(d => d.id === rx.doctorId) || doctors[0];

    const newRef: ClinicPharmacyReferral = {
      id: `rx-ref-${Date.now().toString().slice(-4)}`,
      patientId: pat.id,
      patientName: pat.name,
      doctorId: doc.id,
      doctorName: doc.name,
      appointmentId: rx.appointmentId,
      prescriptionId: rx.id,
      pharmacyName: formPharmacy,
      referralDate: '2026-10-26',
      medicinesSummary: rx.medicines.map(m => `${m.name} (${m.dosage})`).join(', '),
      deliveryPreference: formDeliveryPreference,
      status: 'Sent',
      notes: formNotes
    };

    onAddReferral(newRef);
    setIsCreateModalOpen(false);
  };

  const getStatusBadge = (status: PharmacyReferralStatus) => {
    switch (status) {
      case 'Draft':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">Draft</span>;
      case 'Sent':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">Sent to Chemist</span>;
      case 'Accepted':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">Accepted</span>;
      case 'Processing':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">Dispensing</span>;
      case 'Ready for Collection':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">Ready at Counter</span>;
      case 'Dispatched':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">Out for Delivery</span>;
      case 'Completed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Dispensed</span>;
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
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-600 mb-1">
            <Pill className="w-4 h-4" />
            Ecosystem Integrations
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Pharmacy Referrals & Orders</h1>
          <p className="text-sm text-slate-500 mt-1">
            Dispatch digital e-prescriptions to partnered network chemists for home delivery or express in-store counter pickup.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Pharmacy Referral
          </button>
        </div>
      </div>

      {/* Partner Pharmacies Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PARTNER_PHARMACIES.map(pharm => (
          <div key={pharm.id} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate">{pharm.name}</h4>
              <p className="text-[11px] text-slate-500">{pharm.type}</p>
              <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                <Clock className="w-3 h-3" />
                {pharm.turnaround}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Directory Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Patient, Partner Pharmacy, or Rx Item..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter Status:
            </span>
            {(['all', 'Sent', 'Accepted', 'Processing', 'Ready for Collection', 'Completed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-sky-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {st === 'all' ? 'All Requests' : st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Referral ID</th>
                <th className="px-4 py-3.5">Patient</th>
                <th className="px-4 py-3.5">Prescribed Items</th>
                <th className="px-4 py-3.5">Partner Chemist</th>
                <th className="px-4 py-3.5">Preference</th>
                <th className="px-4 py-3.5 text-center">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReferrals.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    <Pill className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    No pharmacy referrals found matching current filters.
                  </td>
                </tr>
              ) : (
                filteredReferrals.map((ref) => (
                  <tr key={ref.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <div className="font-semibold text-sky-600">{ref.id}</div>
                      <div className="text-xs text-slate-400">Rx: {ref.prescriptionId}</div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-medium text-slate-900">{ref.patientName}</div>
                      <div className="text-xs text-slate-500">{ref.doctorName}</div>
                    </td>
                    <td className="px-4 py-3.5 max-w-xs">
                      <p className="text-xs text-slate-800 font-medium truncate" title={ref.medicinesSummary}>
                        {ref.medicinesSummary}
                      </p>
                      <span className="text-[11px] text-slate-400">Date: {ref.referralDate}</span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-medium text-slate-800 text-xs">{ref.pharmacyName}</div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${
                        ref.deliveryPreference === 'Home Delivery'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}>
                        {ref.deliveryPreference === 'Home Delivery' ? <Truck className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
                        {ref.deliveryPreference}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      {getStatusBadge(ref.status)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedReferral(ref)}
                          title="View Details & Update Status"
                          className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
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
                            className="px-2.5 py-1 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded-lg"
                          >
                            Dispense
                          </button>
                        )}
                        {ref.status === 'Processing' && (
                          <button
                            onClick={() => onUpdateStatus(ref.id, ref.deliveryPreference === 'Home Delivery' ? 'Dispatched' : 'Ready for Collection')}
                            className="px-2.5 py-1 text-xs font-semibold bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg"
                          >
                            {ref.deliveryPreference === 'Home Delivery' ? 'Dispatch' : 'Ready'}
                          </button>
                        )}
                        {(ref.status === 'Dispatched' || ref.status === 'Ready for Collection') && (
                          <button
                            onClick={() => onUpdateStatus(ref.id, 'Completed')}
                            className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg"
                          >
                            Complete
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

      {/* REFERRAL DETAILS MODAL */}
      {selectedReferral && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-slate-900">{selectedReferral.id}</span>
                  {getStatusBadge(selectedReferral.status)}
                </div>
                <p className="text-xs text-slate-500 mt-1">Prescription e-Referral to {selectedReferral.pharmacyName}</p>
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
                  <span className="text-slate-400 font-medium">Prescribing Doctor:</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedReferral.doctorName}</p>
                  <p className="text-slate-500">Ref: {selectedReferral.prescriptionId}</p>
                </div>
              </div>

              <div>
                <span className="text-slate-400 font-medium uppercase text-[10px] tracking-wider block mb-1">
                  Medication Summary
                </span>
                <div className="p-3 bg-sky-50/50 border border-sky-100 rounded-xl text-slate-800 font-medium">
                  {selectedReferral.medicinesSummary}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Fulfillment Preference:</span>
                  <span className="font-semibold text-slate-800">{selectedReferral.deliveryPreference}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Referral Date:</span>
                  <span className="font-semibold text-slate-800">{selectedReferral.referralDate}</span>
                </div>
              </div>

              {selectedReferral.notes && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                  <span className="font-bold">Instructions:</span> {selectedReferral.notes}
                </div>
              )}

              {/* Status transition controls */}
              <div className="pt-2">
                <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-2">Update Order Progress:</span>
                <div className="flex flex-wrap gap-1.5">
                  {STATUS_FLOW.map((st) => (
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

      {/* CREATE PHARMACY REFERRAL MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">New Pharmacy Referral</h3>
                <p className="text-xs text-slate-500">Dispatch digital prescription to a network pharmacy.</p>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="py-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Patient *</label>
                <select
                  value={formPatientId}
                  onChange={(e) => setFormPatientId(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.id}) - {p.phone}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Associated Prescription *</label>
                <select
                  value={formPrescriptionId}
                  onChange={(e) => setFormPrescriptionId(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  {prescriptions.map(rx => (
                    <option key={rx.id} value={rx.id}>
                      {rx.id} - {rx.doctorName} ({rx.medicines.map(m => m.name).join(', ')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Partner Pharmacy *</label>
                <select
                  value={formPharmacy}
                  onChange={(e) => setFormPharmacy(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  {PARTNER_PHARMACIES.map(ph => (
                    <option key={ph.id} value={ph.name}>
                      {ph.name} ({ph.turnaround})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Fulfillment Preference</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                    formDeliveryPreference === 'Home Delivery'
                      ? 'border-sky-500 bg-sky-50/50 text-sky-900 font-medium'
                      : 'border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={formDeliveryPreference === 'Home Delivery'}
                      onChange={() => setFormDeliveryPreference('Home Delivery')}
                      className="text-sky-600"
                    />
                    <Truck className="w-4 h-4 text-sky-600" />
                    Home Delivery
                  </label>

                  <label className={`flex items-center gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                    formDeliveryPreference === 'Pharmacy Pickup'
                      ? 'border-sky-500 bg-sky-50/50 text-sky-900 font-medium'
                      : 'border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={formDeliveryPreference === 'Pharmacy Pickup'}
                      onChange={() => setFormDeliveryPreference('Pharmacy Pickup')}
                      className="text-sky-600"
                    />
                    <Building2 className="w-4 h-4 text-sky-600" />
                    Pharmacy Pickup
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Clinical Notes for Dispenser</label>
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
                  Dispatch Referral
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
