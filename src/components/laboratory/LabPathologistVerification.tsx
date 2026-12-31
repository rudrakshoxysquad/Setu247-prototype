import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabOrder, TestResultItem } from '../../types/laboratory';
import { PriorityTag } from './shared/PriorityTag';
import { StatusBadge } from './shared/StatusBadge';
import { FlagChip } from './shared/FlagChip';
import { CriticalAlertBanner } from './shared/CriticalAlertBanner';
import { ResultRangeBar } from './shared/ResultRangeBar';
import { ConfirmationModal } from './shared/ConfirmationModal';
import {
  FileCheck2,
  CheckCircle2,
  RotateCcw,
  AlertTriangle,
  Clock,
  Sparkles,
  Paperclip,
  Check,
  X,
  UserCheck,
  Stethoscope,
  Send,
  Eye,
  ShieldCheck,
  MessageSquare,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface LabPathologistVerificationProps {
  onVerificationComplete?: (orderId: string) => void;
}

export const LabPathologistVerification: React.FC<LabPathologistVerificationProps> = ({
  onVerificationComplete
}) => {
  const { showToast } = usePlatform();
  const [orders, setOrders] = useState<LabOrder[]>(labService.getOrders());
  
  // Queue of specimens awaiting pathologist approval
  const queue = orders.filter((o) => o.status === 'results_entered' || o.status === 'verified');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(queue[0]?.id || 'ORD-2026-8801');

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || queue[0];

  // Pathologist input state
  const [remarks, setRemarks] = useState(
    'Observed serum electrolyte alterations correlate with presenting electrocardiographic changes. Patient notified.'
  );

  // Return for correction dialog state
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [returnComment, setReturnComment] = useState('Please perform repeat run with 1:2 dilution on secondary analyzer.');

  // Final release confirmation modal state
  const [isReleaseModalOpen, setIsReleaseModalOpen] = useState(false);

  const refreshData = () => {
    setOrders(labService.getOrders());
  };

  useEffect(() => {
    const unsub = labService.subscribe(refreshData);
    return () => unsub();
  }, []);

  const hasCritical = activeOrder?.results.some((r) => r.flag === 'CRITICAL');
  const criticalItems = activeOrder?.results.filter((r) => r.flag === 'CRITICAL') || [];

  const handleConfirmApproval = () => {
    if (!activeOrder) return;

    labService.approveAndReleaseReport(
      activeOrder.id,
      remarks.trim(),
      'Dr. Meenakshi Iyer, MD (Pathology)'
    );

    setIsReleaseModalOpen(false);
    refreshData();
    showToast(
      'success',
      'Report Medically Released',
      `Diagnostic report for ${activeOrder.patientName} (${activeOrder.barcode}) verified and released.`
    );
    if (onVerificationComplete) {
      onVerificationComplete(activeOrder.id);
    }
  };

  const handleConfirmReturn = () => {
    if (!activeOrder) return;

    labService.returnForCorrection(
      activeOrder.id,
      returnComment.trim(),
      'Dr. Meenakshi Iyer, MD'
    );

    setIsReturnModalOpen(false);
    refreshData();
    showToast(
      'warning',
      'Returned to Technician',
      `Order ${activeOrder.barcode} sent back to technician queue with correction comments.`
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-100 text-sky-800">
              Post-Analytical Clinical Governance
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Consultant Pathologist Digital Sign-Off</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Pathologist Clinical Verification & Release Queue
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Side-by-side longitudinal trend comparison, delta check evaluation, clinical correlation remarks, and final electronic report authorization.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Queue:</span>
          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-sky-50 text-sky-700 border border-sky-200">
            {queue.length} Pending Approval
          </span>
        </div>
      </div>

      {/* Critical Value Alert Banner */}
      {hasCritical && (
        <CriticalAlertBanner
          title="CRITICAL VALUES AWAITING PATHOLOGIST AUTHORIZATION"
          message={`Severe physiological derangements flagged: ${criticalItems.map((c) => `${c.parameterName}: ${c.value} ${c.unit}`).join('; ')}`}
          doctorName={activeOrder?.doctorName}
        />
      )}

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Verification Queue (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            Approval Queue ({queue.length})
          </span>

          {queue.length === 0 ? (
            <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <strong className="text-xs font-bold text-slate-800 block">Queue Cleared!</strong>
              <p className="text-[11px] text-slate-400">All submitted test worksheets have been verified and released.</p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
              {queue.map((order) => {
                const isSelected = order.id === activeOrder?.id;
                const isStat = order.priority === 'STAT';
                const hasCrit = order.results.some((r) => r.flag === 'CRITICAL');

                return (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrderId(order.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50/70 border-sky-500 shadow-sm ring-1 ring-sky-500'
                        : isStat
                        ? 'bg-rose-50/40 border-rose-200 hover:border-rose-300'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-subtle'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono font-bold text-xs text-slate-900 block">
                        {order.barcode}
                      </span>
                      <PriorityTag priority={order.priority} size="sm" />
                    </div>

                    <strong className="text-xs font-bold text-slate-900 block">{order.patientName}</strong>
                    <span className="text-[11px] text-slate-500 block">
                      {order.patientAge}y • {order.patientGender} • {order.testPanelNames.join(', ')}
                    </span>

                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      {hasCrit ? (
                        <FlagChip flag="CRITICAL" size="sm" />
                      ) : (
                        <StatusBadge status={order.status} size="sm" />
                      )}
                      <span className="text-slate-400 font-mono text-[10px]">By: {order.technicianName}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Side-by-Side Review Workspace (8 cols) */}
        <div className="lg:col-span-8">
          {activeOrder ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-6">
              
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-sm text-sky-900 bg-sky-50 px-2 py-0.5 rounded-lg border border-sky-200">
                      {activeOrder.barcode}
                    </span>
                    <PriorityTag priority={activeOrder.priority} size="sm" />
                    <StatusBadge status={activeOrder.status} size="sm" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-1.5">
                    {activeOrder.patientName} ({activeOrder.patientAge}y / {activeOrder.patientGender})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Dr. {activeOrder.doctorName} • Processed by {activeOrder.technicianName} • Container: {activeOrder.sampleType}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Verification Standard</span>
                  <span className="text-xs font-bold text-teal-700">ISO 15189 Certified</span>
                </div>
              </div>

              {/* Clinical Indication Quote */}
              {activeOrder.clinicalNotes && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 italic flex items-start gap-2">
                  <Stethoscope className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span>Treating Doctor Notes: &ldquo;{activeOrder.clinicalNotes}&rdquo;</span>
                </div>
              )}

              {/* Side-by-Side Results & Delta Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-2.5 px-3">Parameter</th>
                      <th className="py-2.5 px-3 text-right">Current Value</th>
                      <th className="py-2.5 px-3">Unit</th>
                      <th className="py-2.5 px-3">Ref Interval</th>
                      <th className="py-2.5 px-3 text-center">Flag</th>
                      <th className="py-2.5 px-3">Previous Baseline & Delta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeOrder.results.map((res, idx) => (
                      <tr
                        key={idx}
                        className={`hover:bg-slate-50/50 ${
                          res.flag === 'CRITICAL'
                            ? 'bg-rose-50/60 font-semibold'
                            : res.flag === 'HIGH' || res.flag === 'LOW'
                            ? 'bg-amber-50/30'
                            : ''
                        }`}
                      >
                        <td className="py-3 px-3">
                          <strong className="text-slate-900 block">{res.parameterName}</strong>
                          <span className="text-[10px] text-slate-400 font-mono">Code: {res.code}</span>
                        </td>

                        <td className="py-3 px-3 text-right">
                          <span
                            className={`text-sm font-black ${
                              res.flag === 'CRITICAL'
                                ? 'text-rose-700'
                                : res.flag === 'HIGH'
                                ? 'text-amber-800'
                                : res.flag === 'LOW'
                                ? 'text-sky-800'
                                : 'text-slate-900'
                            }`}
                          >
                            {res.value}
                          </span>
                        </td>

                        <td className="py-3 px-3 font-semibold text-slate-600">
                          {res.unit}
                        </td>

                        <td className="py-3 px-3 text-slate-700">
                          {res.referenceRangeDisplay}
                        </td>

                        <td className="py-3 px-3 text-center">
                          <FlagChip flag={res.flag} size="sm" />
                        </td>

                        <td className="py-3 px-3">
                          {res.previousValue !== undefined ? (
                            <div>
                              <span className="font-bold text-slate-800">{res.previousValue}</span>
                              <span className="text-[10px] text-slate-400 ml-1">({res.previousDate})</span>
                              {res.deltaWarning && (
                                <div className="flex items-center gap-1 text-[10px] font-black text-rose-700 bg-rose-50 px-1 py-0.2 rounded mt-0.5">
                                  {res.deltaChangePercent && res.deltaChangePercent > 0 ? (
                                    <TrendingUp className="w-3 h-3 text-rose-600" />
                                  ) : (
                                    <TrendingDown className="w-3 h-3 text-rose-600" />
                                  )}
                                  <span>Delta {res.deltaChangePercent}% shift</span>
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400 text-[10px]">Baseline First Run</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pathologist Clinical Remarks Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-800">
                  Consultant Pathologist Remarks & Clinical Correlation
                </label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={2}
                  placeholder="Enter authorized diagnostic interpretation, clinical advice, or repeat recommendation..."
                  className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsReturnModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Return for Correction / Dilution</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsReleaseModalOpen(true)}
                  className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>Authorize & Sign Final Release</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              No specimen currently selected for verification.
            </div>
          )}
        </div>

      </div>

      {/* FINAL RELEASE CONFIRMATION MODAL */}
      {activeOrder && (
        <ConfirmationModal
          isOpen={isReleaseModalOpen}
          onClose={() => setIsReleaseModalOpen(false)}
          onConfirm={handleConfirmApproval}
          title={`Confirm Medical Release (${activeOrder.barcode})`}
          description="Authorizing this clinical laboratory report makes it immediately available to the ordering doctor and patient digital health portal."
          confirmText="Affix Electronic Signature & Release"
          variant="primary"
        >
          <div className="p-3 bg-sky-50 rounded-2xl border border-sky-200 text-xs space-y-1 text-sky-900">
            <div>Sign-Off Authority: <strong>Dr. Meenakshi Iyer, MD (Pathology)</strong></div>
            <div>License: <span className="font-mono">MCI-PATH-2008-3921</span></div>
            <div>NABL Laboratory: <strong>Setu247 Central NABL Diagnostic Facility</strong></div>
          </div>
        </ConfirmationModal>
      )}

      {/* RETURN FOR CORRECTION MODAL */}
      {activeOrder && (
        <ConfirmationModal
          isOpen={isReturnModalOpen}
          onClose={() => setIsReturnModalOpen(false)}
          onConfirm={handleConfirmReturn}
          title={`Return Specimen to Technician (${activeOrder.barcode})`}
          description="Returns the worksheet back to In Testing state with mandatory correction instructions for the laboratory technologist."
          confirmText="Send Back Worksheet"
          variant="warning"
        >
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Technician Correction Instructions
            </label>
            <textarea
              value={returnComment}
              onChange={(e) => setReturnComment(e.target.value)}
              rows={3}
              className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-amber-500/20"
              required
            />
          </div>
        </ConfirmationModal>
      )}

    </div>
  );
};
