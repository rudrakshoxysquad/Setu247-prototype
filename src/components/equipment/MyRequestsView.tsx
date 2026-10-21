import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentRequest, RequestStatus } from '../../types/equipment';
import { EquipmentStatusBadge, EquipmentCategoryBadge } from './shared/EquipmentBadges';
import {
  FileText,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  XCircle,
  Truck,
  ArrowRight,
  PlusCircle,
  PackageCheck,
  AlertTriangle,
  X
} from 'lucide-react';

interface MyRequestsViewProps {
  onNavigateTab: (tab: any) => void;
}

export const MyRequestsView: React.FC<MyRequestsViewProps> = ({ onNavigateTab }) => {
  const { requests, currentUser, equipment, acceptRequestMatch, updateRequestStatus } = useEquipmentHub();

  const userRequests = currentUser.role === 'admin'
    ? requests
    : requests.filter(r => r.requesterId === currentUser.id);

  const [selectedRequest, setSelectedRequest] = useState<EquipmentRequest | null>(null);
  const [matchAcceptSuccess, setMatchAcceptSuccess] = useState<string | null>(null);

  const handleAcceptMatch = (requestId: string) => {
    const success = acceptRequestMatch(requestId);
    if (success) {
      setMatchAcceptSuccess(requestId);
      setTimeout(() => {
        setMatchAcceptSuccess(null);
      }, 3000);
    }
  };

  const handleConfirmDelivery = (requestId: string) => {
    updateRequestStatus(requestId, 'Fulfilled', 'Requester confirmed receipt of equipment in good working order.');
    if (selectedRequest?.id === requestId) {
      setSelectedRequest(null);
    }
  };

  const handleCancelRequest = (requestId: string) => {
    updateRequestStatus(requestId, 'Cancelled', 'Cancelled by requester.');
    if (selectedRequest?.id === requestId) {
      setSelectedRequest(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-sky-700 mb-1">
            <FileText className="w-4 h-4 text-sky-600" />
            <span>Requester Coordination Dashboard</span>
          </div>
          <h1 className="text-xl font-black text-slate-900">My Equipment Requests</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review proposed equipment matches, schedule handovers, and track distributions.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('request')}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Equipment Request</span>
        </button>
      </div>

      {matchAcceptSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 font-bold animate-pulse shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>
            Match accepted successfully! Hub logistics has scheduled handover for this equipment. You can view the handover details under Handover Logistics.
          </span>
        </div>
      )}

      {/* Requests List */}
      {userRequests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No Equipment Requests Active</h3>
          <p className="text-xs text-slate-500">
            Submit a request for clinical items, rehabilitation devices, or daily living equipment.
          </p>
          <button
            onClick={() => onNavigateTab('request')}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 cursor-pointer shadow-sm"
          >
            Submit Equipment Request
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {userRequests.map((req) => {
            const matchedItem = req.matchedEquipmentId
              ? equipment.find(e => e.id === req.matchedEquipmentId)
              : null;

            return (
              <div
                key={req.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:border-sky-300 hover:shadow-md transition-all space-y-4"
              >
                {/* Top Reference & Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {req.referenceNumber}
                    </span>
                    <EquipmentCategoryBadge category={req.category} />
                  </div>
                  <EquipmentStatusBadge status={req.status} />
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 space-y-2">
                    <h3 className="text-base font-black text-slate-900">
                      {req.equipmentNameOrSpec}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Purpose:</strong> {req.purpose}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                      <span>Quantity: <strong className="text-slate-800">{req.quantityRequired}</strong></span>
                      <span>•</span>
                      <span>Setting: <strong className="text-slate-800">{req.intendedSetting}</strong></span>
                      <span>•</span>
                      <span>Required By: <strong className="text-rose-600">{req.requiredByDate}</strong></span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Logistics Info</span>
                      <div className="font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{req.preferredLocation}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        Method: {req.deliveryPreference}
                      </div>
                    </div>
                    {req.adminNotes && (
                      <div className="text-[11px] text-slate-600 border-t border-slate-200/80 pt-1">
                        <strong>Hub Note:</strong> {req.adminNotes}
                      </div>
                    )}
                  </div>
                </div>

                {/* PROPOSED EQUIPMENT MATCH BANNER (Crucial End-to-End Requirement) */}
                {req.matchedEquipmentId && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-300 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-emerald-950">Proposed Equipment Match Available!</h4>
                          <p className="text-[11px] text-emerald-800">
                            The Hub administration has allocated an inspected equipment unit for this request.
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-900 text-[10px] font-extrabold uppercase">
                        Action Required
                      </span>
                    </div>

                    {matchedItem && (
                      <div className="bg-white rounded-xl p-3 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={matchedItem.imageUrl}
                            alt={matchedItem.name}
                            className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                          />
                          <div>
                            <div className="font-bold text-slate-900">{matchedItem.name}</div>
                            <div className="text-[11px] text-slate-500">
                              Condition: <strong>{matchedItem.condition}</strong> • Location: {matchedItem.location}
                            </div>
                          </div>
                        </div>

                        {req.status === 'Matching Equipment' && (
                          <button
                            id={`accept-match-btn-${req.id}`}
                            onClick={() => handleAcceptMatch(req.id)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer flex-shrink-0"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Accept Match & Schedule Handover</span>
                          </button>
                        )}

                        {req.status === 'Approved' && (
                          <div className="flex items-center gap-2">
                            <span className="text-emerald-700 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              Match Accepted
                            </span>
                            <button
                              onClick={() => onNavigateTab('handover')}
                              className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold"
                            >
                              Track Handover
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Footer Actions */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <button
                    id={`view-request-${req.id}`}
                    onClick={() => setSelectedRequest(req)}
                    className="font-bold text-sky-700 hover:text-sky-800 flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Status History & Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {req.status === 'Ready for Collection' || req.status === 'Out for Delivery' ? (
                      <button
                        id={`confirm-receipt-${req.id}`}
                        onClick={() => handleConfirmDelivery(req.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm cursor-pointer"
                      >
                        Confirm Receipt & Complete
                      </button>
                    ) : null}

                    {(req.status === 'Submitted' || req.status === 'Under Review') && (
                      <button
                        onClick={() => handleCancelRequest(req.id)}
                        className="text-[11px] font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                      >
                        Cancel Request
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Request Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black text-slate-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  {selectedRequest.referenceNumber}
                </span>
                <EquipmentStatusBadge status={selectedRequest.status} />
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto text-xs">
              <div>
                <EquipmentCategoryBadge category={selectedRequest.category} />
                <h3 className="text-base font-black text-slate-900 mt-1">{selectedRequest.equipmentNameOrSpec}</h3>
                <p className="text-slate-500">
                  Requester: <strong>{selectedRequest.requesterName}</strong> ({selectedRequest.requesterType})
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="font-bold text-slate-900">Request Particulars:</div>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div>Quantity: <strong className="text-slate-800">{selectedRequest.quantityRequired}</strong></div>
                  <div>Setting: <strong className="text-slate-800">{selectedRequest.intendedSetting}</strong></div>
                  <div>Required By: <strong className="text-rose-700">{selectedRequest.requiredByDate}</strong></div>
                  <div>Preference: {selectedRequest.deliveryPreference}</div>
                </div>
                <div className="pt-1 text-slate-700">
                  <strong>Clinical Context:</strong> {selectedRequest.purpose}
                </div>
                {selectedRequest.additionalRequirements && (
                  <div className="text-slate-600">
                    <strong>Special Requirements:</strong> {selectedRequest.additionalRequirements}
                  </div>
                )}
              </div>

              {/* Status History Timeline */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900">Request Lifecycle Timeline</h4>
                <div className="space-y-2 pl-3 border-l-2 border-sky-500">
                  {selectedRequest.statusHistory.map((step, idx) => (
                    <div key={idx} className="relative pl-3">
                      <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-sky-600 ring-4 ring-sky-100" />
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{step.status}</span>
                        <span className="text-[10px] text-slate-400">{step.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">{step.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedRequest(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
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
