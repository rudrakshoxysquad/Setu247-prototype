import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabOrder } from '../../types/laboratory';
import { LabReportPreview } from './LabReportPreview';
import { ConfirmationModal } from './shared/ConfirmationModal';
import { StatusBadge } from './shared/StatusBadge';
import { FlagChip } from './shared/FlagChip';
import {
  FileText,
  Search,
  Eye,
  RotateCcw,
  Share2,
  Lock,
  CheckCircle2,
  Printer,
  Calendar,
  AlertTriangle,
  User,
  Stethoscope,
  Filter,
  Sparkles
} from 'lucide-react';

export const LabReportsCenter: React.FC = () => {
  const { showToast } = usePlatform();
  const [orders, setOrders] = useState<LabOrder[]>(
    labService.getOrders().filter((o) => o.status === 'released' || o.status === 'verified' || o.status === 'amended')
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Preview report state
  const [activeReportOrder, setActiveReportOrder] = useState<LabOrder | null>(null);

  // Amendment confirmation modal state
  const [amendingOrder, setAmendingOrder] = useState<LabOrder | null>(null);
  const [amendReasonText, setAmendReasonText] = useState('Secondary verification rerun requested due to borderline clinical threshold.');

  const refreshData = () => {
    setOrders(
      labService
        .getOrders()
        .filter((o) => o.status === 'released' || o.status === 'verified' || o.status === 'amended')
    );
  };

  const filteredReports = orders.filter((o) => {
    if (statusFilter !== 'all') {
      if (statusFilter === 'amended' && !o.isAmended) return false;
      if (statusFilter !== 'amended' && o.status !== statusFilter) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.barcode.toLowerCase().includes(q) ||
        o.patientName.toLowerCase().includes(q) ||
        o.doctorName.toLowerCase().includes(q) ||
        o.testPanelNames.some((p) => p.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleToggleSharing = (orderId: string) => {
    const isNowShared = labService.toggleReportSharing(orderId);
    refreshData();
    showToast(
      isNowShared ? 'success' : 'info',
      isNowShared ? 'Report Shared with Patient' : 'Report Access Revoked',
      isNowShared
        ? 'Patient can now view and download this validated report in their health records locker.'
        : 'Patient report access temporarily suspended.'
    );
  };

  const handleConfirmAmend = () => {
    if (!amendingOrder) return;

    labService.amendReleasedReport(
      amendingOrder.id,
      amendingOrder.results,
      amendReasonText.trim(),
      'Dr. Meenakshi Iyer, MD'
    );

    setAmendingOrder(null);
    refreshData();
    showToast('warning', 'Report Marked as Amended', `Official amendment notes appended to ${amendingOrder.id}.`);
  };

  if (activeReportOrder) {
    return (
      <LabReportPreview
        order={activeReportOrder}
        onClose={() => setActiveReportOrder(null)}
        onAmend={() => {
          setAmendingOrder(activeReportOrder);
        }}
      />
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-100 text-sky-800">
              Verified Diagnostics Archive
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Clinical Sign-Off Registry</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Clinical Diagnostic Reports Center
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Access released and verified patient lab reports, print accredited copies with QR authenticity, manage amendments, and govern selective sharing.
          </p>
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
            placeholder="Search reports by Patient Name, Barcode, Doctor, or Test Panel..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Verified Reports</option>
            <option value="released">Released Reports</option>
            <option value="verified">Verified (Pending Release)</option>
            <option value="amended">Amended Reports</option>
          </select>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
        {filteredReports.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-700">No finalized reports found</h4>
            <p className="text-[11px] text-slate-400">Reports appear here once verified and authorized by the pathologist.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Specimen / Barcode</th>
                  <th className="py-3 px-4">Patient Details</th>
                  <th className="py-3 px-4">Investigations</th>
                  <th className="py-3 px-4">Doctor & Pathologist</th>
                  <th className="py-3 px-4">Report Status</th>
                  <th className="py-3 px-4">Sharing</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReports.map((order) => {
                  const hasCritical = order.results.some((r) => r.flag === 'CRITICAL');
                  const hasHigh = order.results.some((r) => r.flag === 'HIGH');
                  const hasLow = order.results.some((r) => r.flag === 'LOW');

                  return (
                    <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Barcode & ID */}
                      <td className="py-3 px-4 font-mono">
                        <span className="font-bold text-slate-900 block">{order.barcode}</span>
                        <span className="text-[10px] text-slate-400 block">{order.id}</span>
                        {order.isAmended && (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded mt-0.5 inline-block">
                            Amended
                          </span>
                        )}
                      </td>

                      {/* Patient */}
                      <td className="py-3 px-4">
                        <span className="font-bold text-slate-900 block">{order.patientName}</span>
                        <span className="text-[10px] text-slate-500 block">
                          {order.patientAge}y • {order.patientGender} • {order.patientPhone}
                        </span>
                      </td>

                      {/* Test Panels */}
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <span className="font-bold text-slate-800 block">
                            {order.testPanelNames.join(', ')}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {hasCritical ? (
                              <FlagChip flag="CRITICAL" size="sm" />
                            ) : hasHigh ? (
                              <FlagChip flag="HIGH" size="sm" />
                            ) : hasLow ? (
                              <FlagChip flag="LOW" size="sm" />
                            ) : (
                              <FlagChip flag="NORMAL" size="sm" />
                            )}
                            <span className="text-[10px] text-slate-400">
                              {order.results.length} parameters
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Doctor & Pathologist */}
                      <td className="py-3 px-4">
                        <div>
                          <span className="text-slate-800 font-semibold block">{order.doctorName}</span>
                          <span className="text-[10px] text-slate-500 block">
                            Signed: {order.pathologistName || 'Dr. Meenakshi Iyer, MD'}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <StatusBadge status={order.status} size="sm" />
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {order.verifiedTime || order.collectionTime}
                        </span>
                      </td>

                      {/* Patient Sharing Toggle */}
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleToggleSharing(order.id)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                            order.sharedWithPatient
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-100 text-slate-600 border border-slate-300'
                          }`}
                        >
                          <Share2 className="w-3 h-3" />
                          <span>{order.sharedWithPatient ? 'Shared' : 'Private'}</span>
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setActiveReportOrder(order)}
                            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Full Report</span>
                          </button>

                          <button
                            onClick={() => {
                              setAmendingOrder(order);
                            }}
                            title="Amend Report"
                            className="p-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* AMEND REPORT CONFIRMATION MODAL */}
      {amendingOrder && (
        <ConfirmationModal
          isOpen={true}
          onClose={() => setAmendingOrder(null)}
          onConfirm={handleConfirmAmend}
          title={`Amend Diagnostic Report (${amendingOrder.barcode})`}
          description="Amending a released laboratory report is an audit-logged clinical action under NABL accreditation. Previous report versions remain archived in the patient timeline."
          confirmText="Authorize & Issue Amended Report"
          variant="warning"
        >
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Clinical Reason for Amendment (Mandatory)
              </label>
              <textarea
                value={amendReasonText}
                onChange={(e) => setAmendReasonText(e.target.value)}
                rows={3}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-amber-500/20"
                placeholder="Specify clinical explanation for result adjustment or calibration repeat..."
                required
              />
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 text-[11px] text-amber-800">
              ⚠️ An amended watermark and the reason will be appended to the printable report and pushed to the patient and ordering doctor.
            </div>
          </div>
        </ConfirmationModal>
      )}

    </div>
  );
};
