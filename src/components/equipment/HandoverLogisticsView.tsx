import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { HandoverRecord, HandoverStatus } from '../../types/equipment';
import {
  Truck,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Phone,
  ShieldCheck,
  PackageCheck,
  RotateCcw,
  X
} from 'lucide-react';

interface HandoverLogisticsViewProps {
  onNavigateTab: (tab: any) => void;
}

export const HandoverLogisticsView: React.FC<HandoverLogisticsViewProps> = ({ onNavigateTab }) => {
  const { handovers, currentUser, updateHandoverStatus } = useEquipmentHub();
  const [selectedHandover, setSelectedHandover] = useState<HandoverRecord | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredHandovers = handovers.filter(h => {
    if (statusFilter === 'All') return true;
    return h.status === statusFilter;
  });

  const getStatusBadge = (status: HandoverStatus) => {
    switch (status) {
      case 'Scheduled':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">Scheduled</span>;
      case 'Ready for Collection':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Ready for Collection</span>;
      case 'In Transit':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 animate-pulse">In Transit</span>;
      case 'Delivered':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800">Delivered</span>;
      case 'Handover Confirmed':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Handover Confirmed</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">{status}</span>;
    }
  };

  const handleAdvanceStatus = (handover: HandoverRecord, newStatus: HandoverStatus) => {
    updateHandoverStatus(handover.id, newStatus, `Status updated to ${newStatus} by ${currentUser.name}`);
    if (selectedHandover?.id === handover.id) {
      setSelectedHandover({ ...selectedHandover, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-sky-700 mb-1">
            <Truck className="w-4 h-4 text-sky-600" />
            <span>Transport & Logistics Coordination</span>
          </div>
          <h1 className="text-xl font-black text-slate-900">Equipment Handover & Delivery</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Coordinate depot pickups and specialized clinical courier deliveries across Karnataka.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {['All', 'Scheduled', 'Ready for Collection', 'In Transit', 'Handover Confirmed'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Info notice */}
      <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 text-xs text-sky-900 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
        <span>
          <strong>Logistics Safety Notice:</strong> All equipment in transit is securely packed according to clinical bio-transport standards. Prototype actions simulate courier dispatch and recipient receipt.
        </span>
      </div>

      {/* Handover Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredHandovers.map((h) => (
          <div
            key={h.id}
            className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {h.referenceNumber}
                </span>
                {getStatusBadge(h.status)}
              </div>

              <div>
                <h3 className="text-sm font-black text-slate-900">{h.equipmentName}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Recipient: <strong className="text-slate-800">{h.recipientName}</strong>
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between text-slate-700">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{h.scheduledDate} ({h.scheduledTimeWindow})</span>
                  </span>
                  <span className="font-bold text-sky-700">{h.collectionType}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="truncate">{h.area}, {h.city}</span>
                </div>
                <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-1">
                  <strong>Instructions:</strong> {h.contactInstructions}
                </div>
              </div>
            </div>

            {/* Quick Action Progression Controls */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => setSelectedHandover(h)}
                className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
              >
                Logistics Details
              </button>

              <div className="flex items-center gap-1.5">
                {h.status === 'Scheduled' && (
                  <button
                    onClick={() => handleAdvanceStatus(h, 'In Transit')}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Dispatch Courier</span>
                  </button>
                )}

                {h.status === 'In Transit' && (
                  <button
                    onClick={() => handleAdvanceStatus(h, 'Delivered')}
                    className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <PackageCheck className="w-3.5 h-3.5" />
                    <span>Mark Delivered</span>
                  </button>
                )}

                {(h.status === 'Delivered' || h.status === 'Ready for Collection') && (
                  <button
                    onClick={() => handleAdvanceStatus(h, 'Handover Confirmed')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Confirm Handover</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Handover Details Modal */}
      {selectedHandover && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-sky-600" />
                <h3 className="text-sm font-black text-slate-900">Handover Coordination Record</h3>
              </div>
              <button
                onClick={() => setSelectedHandover(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {selectedHandover.referenceNumber}
                </span>
                {getStatusBadge(selectedHandover.status)}
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900">{selectedHandover.equipmentName}</h4>
                <p className="text-slate-500">
                  Recipient: <strong>{selectedHandover.recipientName}</strong>
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <div>Type: <strong>{selectedHandover.collectionType}</strong></div>
                  <div>Window: <strong>{selectedHandover.scheduledTimeWindow}</strong></div>
                  <div>Date: <strong>{selectedHandover.scheduledDate}</strong></div>
                  <div>Carrier: <strong>Hub Express Van #4</strong></div>
                </div>
                <div className="pt-1 border-t border-slate-200 text-slate-600">
                  <strong>Delivery Address:</strong> {selectedHandover.area}, {selectedHandover.city}
                </div>
                <div className="text-slate-600">
                  <strong>Transport Criteria:</strong> {selectedHandover.specialTransportRequirements || 'Standard medical padding'}
                </div>
                <div className="text-slate-600">
                  <strong>Notes:</strong> {selectedHandover.notes}
                </div>
              </div>

              {/* Status Simulation actions inside modal */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-slate-500 block">Simulate Logistics Transition:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAdvanceStatus(selectedHandover, 'In Transit')}
                    className="p-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold hover:bg-indigo-100 text-center"
                  >
                    Mark In Transit
                  </button>
                  <button
                    onClick={() => handleAdvanceStatus(selectedHandover, 'Delivered')}
                    className="p-2 rounded-xl bg-teal-50 text-teal-700 font-bold hover:bg-teal-100 text-center"
                  >
                    Mark Delivered
                  </button>
                  <button
                    onClick={() => handleAdvanceStatus(selectedHandover, 'Handover Confirmed')}
                    className="p-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 text-center col-span-2"
                  >
                    Confirm Recipient Handover
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedHandover(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800"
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
