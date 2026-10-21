import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentDonation, DonationStatus } from '../../types/equipment';
import { EquipmentStatusBadge, EquipmentConditionBadge, EquipmentCategoryBadge } from './shared/EquipmentBadges';
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  FileText,
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  X,
  Edit3
} from 'lucide-react';

interface MyDonationsViewProps {
  onNavigateTab: (tab: any) => void;
}

export const MyDonationsView: React.FC<MyDonationsViewProps> = ({ onNavigateTab }) => {
  const { donations, currentUser, updateDonationStatus } = useEquipmentHub();
  
  // Show donations submitted by current user (or all if admin)
  const userDonations = currentUser.role === 'admin' 
    ? donations 
    : donations.filter(d => d.donorId === currentUser.id);

  const [selectedDonation, setSelectedDonation] = useState<EquipmentDonation | null>(null);
  const [cancelModalDonation, setCancelModalDonation] = useState<EquipmentDonation | null>(null);

  const handleCancelDonation = (id: string) => {
    updateDonationStatus(id, 'Cancelled', 'Cancelled by donor.');
    setCancelModalDonation(null);
    if (selectedDonation?.id === id) {
      setSelectedDonation(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-1">
            <Heart className="w-4 h-4 text-emerald-600" />
            <span>Donor Management Dashboard</span>
          </div>
          <h1 className="text-xl font-black text-slate-900">My Donated Equipment</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track status progression from intake and biomedical validation to distribution.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('donate')}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Donate New Item</span>
        </button>
      </div>

      {/* Donations List */}
      {userDonations.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No Donations Logged Yet</h3>
          <p className="text-xs text-slate-500">
            You have not submitted any equipment for donation yet. You can donate new or pre-owned medical devices today.
          </p>
          <button
            onClick={() => onNavigateTab('donate')}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer shadow-sm"
          >
            Start First Donation
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {userDonations.map((donation) => (
            <div
              key={donation.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Reference & Status */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {donation.referenceNumber}
                  </span>
                  <EquipmentStatusBadge status={donation.status} />
                </div>

                {/* Main Info */}
                <div className="flex items-start gap-3.5">
                  <img
                    src={donation.imageUrl}
                    alt={donation.equipmentName}
                    className="w-16 h-16 rounded-2xl object-cover bg-slate-100 border border-slate-200 flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {donation.category}
                    </div>
                    <h3 className="text-sm font-black text-slate-900 truncate">
                      {donation.equipmentName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Brand: {donation.brand} {donation.model} • Qty: <strong>{donation.quantity}</strong>
                    </p>
                  </div>
                </div>

                {/* Admin Notes / Review feedback */}
                {donation.adminNotes && (
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Biomedical Inspection Note:</span>
                    </div>
                    <p className="text-[11px] text-slate-600">{donation.adminNotes}</p>
                  </div>
                )}

                {/* Logistics & Location */}
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-1">
                  <div className="flex items-center gap-1 truncate">
                    <Calendar className="w-3 h-3 text-slate-400 flex-shrink-0" />
                    <span>Submitted: {donation.submissionDate}</span>
                  </div>
                  <div className="flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                    <span>{donation.area}, {donation.city}</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                <button
                  id={`view-donation-${donation.id}`}
                  onClick={() => setSelectedDonation(donation)}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>View Full Details & History</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {donation.status === 'Pending Review' && (
                  <button
                    onClick={() => setCancelModalDonation(donation)}
                    className="text-[11px] font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                  >
                    Cancel Submission
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Donation Details Modal */}
      {selectedDonation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black text-slate-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  {selectedDonation.referenceNumber}
                </span>
                <EquipmentStatusBadge status={selectedDonation.status} />
              </div>
              <button
                onClick={() => setSelectedDonation(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto text-xs">
              <div className="flex items-start gap-4">
                <img
                  src={selectedDonation.imageUrl}
                  alt={selectedDonation.equipmentName}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                />
                <div>
                  <EquipmentCategoryBadge category={selectedDonation.category} />
                  <h3 className="text-base font-black text-slate-900 mt-1">{selectedDonation.equipmentName}</h3>
                  <p className="text-slate-500">
                    {selectedDonation.brand} {selectedDonation.model} • Quantity: <strong>{selectedDonation.quantity}</strong>
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">Technical Details:</div>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div>Condition: <strong className="text-slate-800">{selectedDonation.condition}</strong></div>
                  <div>Functional: <strong className="text-emerald-700">{selectedDonation.isFunctional ? 'Yes' : 'No'}</strong></div>
                  <div>Serial Number: <span className="font-mono">{selectedDonation.serialNumber || 'N/A'}</span></div>
                  <div>Last Serviced: {selectedDonation.lastServiceDate || 'N/A'}</div>
                </div>
                <div>Accessories: {selectedDonation.accessories || 'Standard power leads'}</div>
                {selectedDonation.knownDefects && (
                  <div>Known Defects: {selectedDonation.knownDefects}</div>
                )}
              </div>

              {/* Status History Timeline */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900">Status History Timeline</h4>
                <div className="space-y-2 pl-3 border-l-2 border-emerald-500">
                  {selectedDonation.statusHistory.map((step, idx) => (
                    <div key={idx} className="relative pl-3">
                      <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100" />
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{step.status}</span>
                        <span className="text-[10px] text-slate-400">{step.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">{step.notes}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collection Logistics */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1 text-emerald-950">
                <span className="font-bold block">Collection & Handover Preference</span>
                <p className="text-[11px]">
                  Method: {selectedDonation.collectionMethod} • Area: {selectedDonation.area}, {selectedDonation.city}
                </p>
                <p className="text-[11px]">Hours: {selectedDonation.availableDates}</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedDonation(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {cancelModalDonation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 space-y-3">
            <h3 className="text-base font-black text-slate-900">Cancel Equipment Donation?</h3>
            <p className="text-xs text-slate-600">
              Are you sure you want to cancel the submission for <strong>{cancelModalDonation.equipmentName}</strong> ({cancelModalDonation.referenceNumber})?
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setCancelModalDonation(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Keep Active
              </button>
              <button
                onClick={() => handleCancelDonation(cancelModalDonation.id)}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
