import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabOrder, TestResultItem, UploadedReportAttachment } from '../../types/laboratory';
import { PriorityTag } from './shared/PriorityTag';
import { StatusBadge } from './shared/StatusBadge';
import { FlagChip } from './shared/FlagChip';
import { CriticalAlertBanner } from './shared/CriticalAlertBanner';
import { ResultRangeBar } from './shared/ResultRangeBar';
import {
  FlaskConical,
  Save,
  CheckCircle2,
  AlertTriangle,
  Upload,
  FileText,
  Clock,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Paperclip,
  Check,
  X,
  User,
  Stethoscope,
  Info
} from 'lucide-react';

interface LabResultEntryProps {
  initialOrderId?: string;
  onSubmitSuccess?: (orderId: string) => void;
}

export const LabResultEntry: React.FC<LabResultEntryProps> = ({
  initialOrderId = 'ORD-2026-8802',
  onSubmitSuccess
}) => {
  const { showToast } = usePlatform();
  const [orders, setOrders] = useState<LabOrder[]>(labService.getOrders());
  const [selectedOrderId, setSelectedOrderId] = useState<string>(initialOrderId);

  // Filter orders that are ready for result entry
  const entryQueue = orders.filter(
    (o) => o.status === 'in_testing' || o.status === 'sample_received' || o.status === 'results_entered'
  );

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || entryQueue[0] || orders[0];

  // Working draft results
  const [resultsState, setResultsState] = useState<TestResultItem[]>([]);
  const [technicianNotes, setTechnicianNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedReportAttachment[]>([]);

  useEffect(() => {
    if (activeOrder) {
      setResultsState([...activeOrder.results]);
      setUploadedFiles(activeOrder.uploadedAttachments || []);
    }
  }, [activeOrder?.id]);

  const refreshData = () => {
    setOrders(labService.getOrders());
  };

  // Instant value change & live auto-flagging calculation
  const handleValueChange = (index: number, rawVal: string) => {
    const updated = [...resultsState];
    const item = { ...updated[index] };
    item.value = rawVal;

    if (rawVal.trim() === '') {
      item.flag = 'NORMAL';
      item.deltaWarning = false;
      item.deltaChangePercent = 0;
    } else {
      const numVal = parseFloat(rawVal);
      // Auto-flag
      const evalRes = labService.evaluateFlag(
        numVal,
        item.code,
        activeOrder?.patientGender || 'Male',
        activeOrder?.patientAge || 30
      );
      item.flag = evalRes.flag;
      item.clinicalHint = evalRes.hint;

      // Delta check
      if (item.previousValue !== undefined) {
        const deltaRes = labService.checkDelta(numVal, item.previousValue, item.code);
        item.deltaWarning = deltaRes.deltaWarning;
        item.deltaChangePercent = deltaRes.deltaChangePercent;
      }
    }

    updated[index] = item;
    setResultsState(updated);
  };

  const hasCritical = resultsState.some((r) => r.flag === 'CRITICAL');
  const criticalItems = resultsState.filter((r) => r.flag === 'CRITICAL');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newFiles: UploadedReportAttachment[] = Array.from(files).map((f) => ({
      id: `att-${Date.now()}-${Math.random()}`,
      name: f.name,
      size: `${(f.size / 1024).toFixed(1)} KB`,
      uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));

    setUploadedFiles((prev) => [...prev, ...newFiles]);
    showToast('info', 'File Attached', `Attached analyzer raw report file.`);
  };

  const handleSaveDraft = () => {
    if (!activeOrder) return;
    labService.saveDraftResults(activeOrder.id, resultsState, 'Suresh Patil (Senior MLT)');
    refreshData();
    showToast('info', 'Draft Saved', `Worksheet results saved in draft.`);
  };

  const handleSubmitForVerification = () => {
    if (!activeOrder) return;
    const hasUnentered = resultsState.some((r) => r.value === '' || r.value === undefined);
    if (hasUnentered) {
      if (!confirm('Some test parameters have empty values. Do you still wish to submit worksheet for Pathologist Verification?')) {
        return;
      }
    }

    labService.submitResultsForVerification(
      activeOrder.id,
      resultsState,
      'Suresh Patil (Senior MLT)',
      uploadedFiles
    );
    refreshData();
    showToast(
      'success',
      'Submitted for Verification',
      `Order ${activeOrder.barcode} moved to Pathologist Approval queue.`
    );
    if (onSubmitSuccess) {
      onSubmitSuccess(activeOrder.id);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-800">
              Analytical Assay Phase
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Live Quality Calibration & Delta Checks</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Test Result Worksheet & Live Flagging
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Enter machine analyzer readings with instant dynamic normal/abnormal/panic auto-flagging, previous baseline delta comparison, and automated validation.
          </p>
        </div>

        {/* Specimen Queue Quick Selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-bold text-slate-500">Specimen:</span>
          <select
            value={selectedOrderId}
            onChange={(e) => setSelectedOrderId(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-800 focus:outline-hidden"
          >
            {entryQueue.map((o) => (
              <option key={o.id} value={o.id}>
                {o.barcode} • {o.patientName} ({o.priority})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Critical Value Warning Banner (When any parameter triggers CRITICAL) */}
      {hasCritical && (
        <CriticalAlertBanner
          title="CRITICAL VALUES TRIGGERED IN CURRENT WORKSHEET"
          message={`Observed panic thresholds: ${criticalItems.map((c) => `${c.parameterName}: ${c.value} ${c.unit}`).join('; ')}`}
          doctorName={activeOrder?.doctorName}
          onCallDoctor={() => {
            showToast('info', 'Doctor Telephone Callback Logged', `Connecting to ${activeOrder?.doctorName} hotline...`);
          }}
        />
      )}

      {/* Main Order Header Box */}
      {activeOrder && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Patient Details</span>
            <strong className="text-sm font-black text-slate-900 block mt-0.5">{activeOrder.patientName}</strong>
            <span className="text-slate-600 block">{activeOrder.patientAge}y • {activeOrder.patientGender} • {activeOrder.patientPhone}</span>
            {activeOrder.patientAbhaId && (
              <span className="text-[10px] text-sky-700 font-mono block mt-1">ABHA: {activeOrder.patientAbhaId}</span>
            )}
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Specimen Barcode</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <strong className="font-mono text-sm font-black text-slate-900">{activeOrder.barcode}</strong>
              <PriorityTag priority={activeOrder.priority} size="sm" />
            </div>
            <span className="text-slate-500 block mt-0.5">{activeOrder.sampleType}</span>
            <StatusBadge status={activeOrder.status} size="sm" />
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Ordering Physician</span>
            <strong className="text-xs font-bold text-slate-900 block mt-0.5">{activeOrder.doctorName}</strong>
            <span className="text-slate-600 block">{activeOrder.doctorSpecialty}</span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Clinical Indication</span>
            <p className="text-slate-700 italic mt-0.5 line-clamp-2">
              {activeOrder.clinicalNotes || 'Routine diagnostic surveillance ordered.'}
            </p>
          </div>
        </div>
      )}

      {/* Result Entry Worksheet Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Test Parameters for {activeOrder?.testPanelNames.join(', ')}
          </span>
          <span className="text-[11px] text-slate-400">
            Flags evaluate in real-time as values are keyed in
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                <th className="py-3 px-4">Test Parameter</th>
                <th className="py-3 px-4">Result Value Input</th>
                <th className="py-3 px-4">Unit</th>
                <th className="py-3 px-4">Reference Interval</th>
                <th className="py-3 px-4 text-center">Auto-Flag</th>
                <th className="py-3 px-4">Delta Check (Prev Value)</th>
                <th className="py-3 px-4">Range Gauge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {resultsState.map((res, idx) => (
                <tr
                  key={res.parameterId || idx}
                  className={`hover:bg-slate-50/70 transition-colors ${
                    res.flag === 'CRITICAL'
                      ? 'bg-rose-50/60'
                      : res.flag === 'HIGH' || res.flag === 'LOW'
                      ? 'bg-amber-50/30'
                      : ''
                  }`}
                >
                  {/* Parameter Name */}
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block">{res.parameterName}</span>
                    <span className="text-[10px] text-slate-400 font-mono">Code: {res.code}</span>
                  </td>

                  {/* Input Value */}
                  <td className="py-3.5 px-4">
                    <div className="relative w-32">
                      <input
                        type="text"
                        value={res.value}
                        onChange={(e) => handleValueChange(idx, e.target.value)}
                        placeholder="e.g. 14.5"
                        className={`w-full px-3 py-1.5 rounded-xl border text-sm font-black text-slate-900 focus:outline-hidden focus:ring-2 ${
                          res.flag === 'CRITICAL'
                            ? 'border-rose-400 bg-rose-50 text-rose-800 focus:ring-rose-500/30'
                            : res.flag === 'HIGH'
                            ? 'border-amber-400 bg-amber-50 text-amber-900 focus:ring-amber-500/30'
                            : res.flag === 'LOW'
                            ? 'border-sky-400 bg-sky-50 text-sky-900 focus:ring-sky-500/30'
                            : 'border-slate-300 bg-white focus:ring-sky-500/20 focus:border-sky-500'
                        }`}
                      />
                    </div>
                  </td>

                  {/* Unit */}
                  <td className="py-3.5 px-4 font-bold text-slate-600">
                    {res.unit}
                  </td>

                  {/* Reference Interval */}
                  <td className="py-3.5 px-4 font-semibold text-slate-700">
                    {res.referenceRangeDisplay}
                  </td>

                  {/* Flag Chip */}
                  <td className="py-3.5 px-4 text-center">
                    <FlagChip flag={res.flag} size="sm" />
                  </td>

                  {/* Delta Check */}
                  <td className="py-3.5 px-4">
                    {res.previousValue !== undefined ? (
                      <div>
                        <div className="flex items-center gap-1.5 text-slate-600">
                          <span>Prev: <strong>{res.previousValue}</strong></span>
                          <span className="text-[10px] text-slate-400">({res.previousDate})</span>
                        </div>
                        {res.deltaWarning && (
                          <div className="flex items-center gap-1 mt-0.5 text-[10px] font-black text-rose-700 bg-rose-50 px-1.5 py-0.2 rounded border border-rose-200">
                            {res.deltaChangePercent && res.deltaChangePercent > 0 ? (
                              <TrendingUp className="w-3 h-3 text-rose-600" />
                            ) : (
                              <TrendingDown className="w-3 h-3 text-rose-600" />
                            )}
                            <span>Delta {res.deltaChangePercent}% Shift</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-slate-400 text-[10px]">No Prior History</span>
                    )}
                  </td>

                  {/* Visual Range Bar */}
                  <td className="py-3.5 px-4">
                    <ResultRangeBar
                      value={res.value}
                      flag={res.flag}
                      unit={res.unit}
                      referenceRangeText={res.referenceRangeDisplay}
                    />
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Machine Report File Upload & Draft Actions */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* File Attachment */}
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer shadow-2xs">
              <Upload className="w-3.5 h-3.5 text-sky-600" />
              <span>Attach Raw Analyzer File / Scanned PDF</span>
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>

            {uploadedFiles.map((file) => (
              <span
                key={file.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 text-[11px] font-semibold border border-sky-200"
              >
                <Paperclip className="w-3 h-3" />
                <span>{file.name}</span>
                <span className="text-[10px] text-sky-600">({file.size})</span>
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Worksheet Draft</span>
            </button>

            <button
              type="button"
              onClick={handleSubmitForVerification}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Submit for Pathologist Approval</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
