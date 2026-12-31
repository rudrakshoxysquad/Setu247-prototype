import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabOrder, SampleRejectionReason } from '../../types/laboratory';
import { PriorityTag } from './shared/PriorityTag';
import { StatusBadge } from './shared/StatusBadge';
import { ConfirmationModal } from './shared/ConfirmationModal';
import {
  Barcode,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  FlaskConical,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Printer,
  ChevronRight,
  ShieldAlert,
  User,
  Stethoscope,
  Info
} from 'lucide-react';

interface LabSampleReceivingProps {
  onOrderProcessed?: (orderId: string, nextAction: 'result-entry' | 'dashboard') => void;
}

export const LabSampleReceiving: React.FC<LabSampleReceivingProps> = ({ onOrderProcessed }) => {
  const { showToast } = usePlatform();
  const [orders, setOrders] = useState<LabOrder[]>(labService.getOrders());
  const [barcodeInput, setBarcodeInput] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>('ORD-2026-8803');

  // Rejection modal state
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState<SampleRejectionReason>('hemolyzed');
  const [rejectNotes, setRejectNotes] = useState('Specimen shows high hemolysis index (+++). Pseudohyperkalemia risk.');
  const [requestRecollection, setRequestRecollection] = useState(true);

  const refreshData = () => {
    setOrders(labService.getOrders());
  };

  useEffect(() => {
    const unsub = labService.subscribe(refreshData);
    return () => unsub();
  }, []);

  // Filter queue of orders waiting for intake or recently received
  const intakeQueue = orders.filter(
    (o) => o.status === 'sample_collected' || o.status === 'ordered' || o.status === 'sample_received' || o.status === 'sample_rejected'
  );

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || intakeQueue[0] || orders[0];

  const handleScanBarcode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const matched = orders.find(
      (o) =>
        o.barcode.toLowerCase() === barcodeInput.trim().toLowerCase() ||
        o.id.toLowerCase() === barcodeInput.trim().toLowerCase()
    );

    if (matched) {
      setSelectedOrderId(matched.id);
      showToast('success', 'Barcode Verified', `Identified Specimen: ${matched.barcode} (${matched.patientName})`);
    } else {
      showToast('error', 'Barcode Not Recognized', `No specimen matching "${barcodeInput}" found in database.`);
    }
    setBarcodeInput('');
  };

  const handleAcceptSample = (order: LabOrder) => {
    labService.receiveSample(order.id, 'Suresh Patil (Senior MLT)');
    refreshData();
    showToast('success', 'Specimen Accepted & Logged', `Sample ${order.barcode} checked in to Central Lab Intake.`);
    if (onOrderProcessed) {
      onOrderProcessed(order.id, 'result-entry');
    }
  };

  const handleConfirmReject = () => {
    if (!selectedOrder) return;

    labService.rejectSample(selectedOrder.id, rejectReason, rejectNotes.trim(), requestRecollection);
    setIsRejectModalOpen(false);
    refreshData();
    showToast(
      'error',
      'Specimen Rejected',
      `Sample ${selectedOrder.barcode} rejected (${rejectReason}). ${requestRecollection ? 'Recollection task dispatched.' : ''}`
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-100 text-teal-800">
              Pre-Analytical Phase
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Specimen Quality Control</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Sample Receiving & Barcode Intake Station
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Scan specimen tube barcodes, verify container integrity, check volume adequacy, and accept or reject samples before analytical assay.
          </p>
        </div>

        {/* Barcode Quick Scan Bar */}
        <form onSubmit={handleScanBarcode} className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Barcode className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              placeholder="Scan or enter barcode..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase font-bold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs flex-shrink-0"
          >
            Scan In
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Intake Queue List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Pending Intake Specimens ({intakeQueue.length})
            </span>
            <span className="text-[11px] text-slate-400 font-medium">Click to Inspect</span>
          </div>

          <div className="space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
            {intakeQueue.map((order) => {
              const isSelected = order.id === selectedOrder?.id;
              const isStat = order.priority === 'STAT';

              return (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50/70 border-teal-500 shadow-sm ring-1 ring-teal-500'
                      : isStat
                      ? 'bg-rose-50/40 border-rose-200 hover:border-rose-300'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-subtle'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono font-bold text-xs text-slate-900 flex items-center gap-1.5">
                      <Barcode className="w-3.5 h-3.5 text-slate-400" />
                      <span>{order.barcode}</span>
                    </span>
                    <PriorityTag priority={order.priority} size="sm" />
                  </div>

                  <div className="flex items-baseline justify-between">
                    <div>
                      <strong className="text-xs font-bold text-slate-900 block">{order.patientName}</strong>
                      <span className="text-[11px] text-slate-500 block">
                        {order.patientAge}y • {order.patientGender} • {order.sampleType}
                      </span>
                    </div>
                    <StatusBadge status={order.status} size="sm" />
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{order.testPanelNames.join(', ')}</span>
                    <span>{order.collectionTime}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Specimen Inspection & Verification Workspace (7 cols) */}
        <div className="lg:col-span-7">
          {selectedOrder ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-6">
              
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-base text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200">
                      {selectedOrder.barcode}
                    </span>
                    <PriorityTag priority={selectedOrder.priority} />
                    <StatusBadge status={selectedOrder.status} />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-2">
                    Specimen Intake Inspection
                  </h3>
                  <p className="text-xs text-slate-500">
                    Order ID: <strong className="font-mono text-slate-700">{selectedOrder.id}</strong> • Collected at {selectedOrder.collectionTime}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Facility Intake Desk</span>
                  <span className="text-xs font-bold text-slate-800">Station #01 (Central)</span>
                </div>
              </div>

              {/* Patient & Ordering Doctor Details */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Patient Demographics</span>
                  <strong className="text-sm font-black text-slate-900 block mt-0.5">{selectedOrder.patientName}</strong>
                  <span className="text-slate-600 block">{selectedOrder.patientAge} Years • {selectedOrder.patientGender}</span>
                  <span className="text-slate-500 block">{selectedOrder.patientPhone}</span>
                  {selectedOrder.patientAbhaId && (
                    <span className="text-[10px] text-sky-700 font-mono block mt-1">ABHA ID: {selectedOrder.patientAbhaId}</span>
                  )}
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Treating Doctor</span>
                  <strong className="text-sm font-bold text-slate-900 block mt-0.5">{selectedOrder.doctorName}</strong>
                  <span className="text-slate-600 block">{selectedOrder.doctorSpecialty}</span>
                  {selectedOrder.clinicalNotes && (
                    <div className="mt-2 p-2 bg-white rounded-xl border border-slate-200 text-[11px] text-slate-600 italic">
                      &ldquo;{selectedOrder.clinicalNotes}&rdquo;
                    </div>
                  )}
                </div>
              </div>

              {/* Specimen Integrity Checklist */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                  Specimen Quality Control & Container Verification
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-2.5">
                    <FlaskConical className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800 block">Sample Container Type</span>
                      <span className="text-slate-600 text-[11px] block mt-0.5">{selectedOrder.sampleType}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800 block">Transit Time</span>
                      <span className="text-slate-600 text-[11px] block mt-0.5">&lt; 35 mins (Maintained at 4°C cold-chain)</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-sky-50/60 border border-sky-200 text-xs">
                  <span className="font-bold text-sky-900 block mb-1">Required Assays for this Container:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedOrder.testPanelNames.map((p, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-sky-800 font-semibold text-xs">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rejection State Banner if already rejected */}
              {selectedOrder.status === 'sample_rejected' && (
                <div className="p-4 bg-rose-50 border-2 border-rose-300 rounded-2xl space-y-1 text-xs">
                  <div className="flex items-center gap-2 text-rose-900 font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>SPECIMEN REJECTED ON INTAKE</span>
                  </div>
                  <p className="text-rose-700">Reason: <strong>{selectedOrder.rejectionReason}</strong></p>
                  <p className="text-rose-600 italic">&ldquo;{selectedOrder.rejectionNotes}&rdquo;</p>
                  {selectedOrder.recollectionRequested && (
                    <span className="inline-block mt-1 text-[11px] font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded">
                      Recollection task dispatched to phlebotomy
                    </span>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsRejectModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject Specimen (QC Failure)</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      showToast('info', 'Barcode Label Printed', `2D Barcode Label dispatched to thermal printer for ${selectedOrder.barcode}.`);
                    }}
                    className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Tube Label</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAcceptSample(selectedOrder)}
                    className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept & Route to Analyzers</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              Select a specimen from the queue or scan a barcode to begin intake inspection.
            </div>
          )}
        </div>

      </div>

      {/* CONFIRMATION REJECT SPECIMEN MODAL */}
      {selectedOrder && (
        <ConfirmationModal
          isOpen={isRejectModalOpen}
          onClose={() => setIsRejectModalOpen(false)}
          onConfirm={handleConfirmReject}
          title={`Reject Specimen (${selectedOrder.barcode})`}
          description="Rejecting a laboratory specimen triggers clinical quality compliance logging and requires an authorized laboratory explanation."
          confirmText="Confirm Specimen Rejection"
          variant="danger"
        >
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Primary Specimen Defect / Rejection Reason
              </label>
              <select
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
              >
                <option value="hemolyzed">Hemolyzed Specimen (Red Cell Lysis / Pseudohyperkalemia)</option>
                <option value="insufficient_volume">Quantity Not Sufficient (QNS / Insufficient Volume)</option>
                <option value="clotted">Clotted Whole Blood (Micro-clots in EDTA Tube)</option>
                <option value="wrong_container">Incorrect Vacutainer Container (Wrong Color Top)</option>
                <option value="labeling_error">Mismatched or Unreadable Patient Label</option>
                <option value="other">Other Pre-Analytical Defect</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Detailed Quality Remarks / Phlebotomy Feedback
              </label>
              <textarea
                value={rejectNotes}
                onChange={(e) => setRejectNotes(e.target.value)}
                rows={3}
                placeholder="Describe reason for specimen rejection..."
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-rose-500/20"
                required
              />
            </div>

            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                checked={requestRecollection}
                onChange={(e) => setRequestRecollection(e.target.checked)}
                className="rounded text-rose-600 focus:ring-rose-500"
              />
              <span>Trigger Urgent Sample Recollection Request to Phlebotomy Desk</span>
            </label>
          </div>
        </ConfirmationModal>
      )}

    </div>
  );
};
