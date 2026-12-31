import React from 'react';
import { LabOrder } from '../../types/laboratory';
import { FlagChip } from './shared/FlagChip';
import { ResultRangeBar } from './shared/ResultRangeBar';
import {
  Printer,
  Download,
  Share2,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  ShieldCheck,
  RotateCcw,
  Building2,
  Calendar,
  User,
  Stethoscope,
  X,
  FileCheck
} from 'lucide-react';

interface LabReportPreviewProps {
  order: LabOrder;
  onClose?: () => void;
  onAmend?: () => void;
}

export const LabReportPreview: React.FC<LabReportPreviewProps> = ({ order, onClose, onAmend }) => {
  const hasCritical = order.results.some((r) => r.flag === 'CRITICAL');
  const hasAbnormal = order.results.some((r) => r.flag === 'HIGH' || r.flag === 'LOW');

  return (
    <div className="bg-slate-100 p-2 sm:p-6 rounded-3xl animate-fadeIn">
      
      {/* Action Toolbar */}
      <div className="max-w-4xl mx-auto mb-4 flex items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle print:hidden">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-slate-500">Specimen Barcode: {order.barcode}</span>
          {order.isAmended && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-100 text-amber-900 border border-amber-300">
              Amended Diagnostic Report
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onAmend && (
            <button
              onClick={onAmend}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Amend Report</span>
            </button>
          )}

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 text-white hover:bg-sky-700 text-xs font-bold transition-colors cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Clinical Report</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Printable Clinical Diagnostic Report Document */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl text-slate-800 font-sans print:p-0 print:border-none print:shadow-none">
        
        {/* Amended Watermark Alert */}
        {order.isAmended && (
          <div className="mb-6 p-3.5 bg-amber-50 border-2 border-amber-400 rounded-2xl flex items-center gap-3 text-amber-900 text-xs">
            <RotateCcw className="w-5 h-5 text-amber-700 flex-shrink-0 animate-spin-slow" />
            <div>
              <strong className="font-black uppercase tracking-wider block">Official Amended Clinical Report</strong>
              <span>
                Report amended on {order.amendedAt || '2026-10-21'}. Reason: &ldquo;{order.amendedReason || 'Dilution repeat validated by senior consultant.'}&rdquo;
              </span>
            </div>
          </div>
        )}

        {/* Facility Header & Accreditation */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-6 border-b-2 border-slate-900 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight">
                  {order.labFacilityName}
                </h1>
                <p className="text-xs font-semibold text-sky-700">
                  National Accreditation Board for Testing and Calibration Laboratories (NABL)
                </p>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Accreditation Certificate No: <strong className="font-mono text-slate-700">{order.accreditationNumber}</strong> • ISO 15189:2022 Certified
            </p>
            <p className="text-[10px] text-slate-400">
              Department of Pathology, Clinical Biochemistry & Hematology • Setu247 Health Network
            </p>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Authenticity Verification</span>
              <span className="text-[11px] font-mono font-bold text-slate-700 block">SCAN TO VERIFY</span>
            </div>
            <div className="w-16 h-16 p-1 border-2 border-slate-900 rounded-xl flex items-center justify-center bg-white shadow-xs">
              <QrCode className="w-14 h-14 text-slate-900" />
            </div>
          </div>
        </div>

        {/* Patient Demographics & Specimen Metadata Box */}
        <div className="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Patient Name</span>
            <strong className="text-sm font-black text-slate-900 block">{order.patientName}</strong>
            <span className="text-slate-600">{order.patientAge} Yrs / {order.patientGender}</span>
            {order.patientAbhaId && (
              <span className="text-[10px] text-sky-700 font-mono block mt-0.5">ABHA: {order.patientAbhaId}</span>
            )}
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Specimen Details</span>
            <strong className="font-mono text-slate-900 block">{order.barcode}</strong>
            <span className="text-slate-600 block">{order.sampleType}</span>
            <span className="text-[10px] text-slate-400 block font-mono">ID: {order.id}</span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Referring Practitioner</span>
            <strong className="text-slate-900 block">{order.doctorName}</strong>
            <span className="text-slate-600 block">{order.doctorSpecialty}</span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Timeline Audit</span>
            <div className="space-y-0.5 text-[11px] text-slate-600">
              <div>Collected: <span className="font-medium text-slate-800">{order.collectionTime}</span></div>
              <div>Received: <span className="font-medium text-slate-800">{order.receivedTime || '—'}</span></div>
              <div>Reported: <span className="font-bold text-sky-700">{order.verifiedTime || order.collectionTime}</span></div>
            </div>
          </div>
        </div>

        {/* Test Panels Ordered Banner */}
        <div className="mb-4 flex items-center justify-between text-xs pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase text-slate-900">Department Investigation:</span>
            <span className="font-bold text-sky-700">{order.testPanelNames.join(', ')}</span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">Methodology: Automated Photometry / Chemiluminescence / Flow Cytometry</span>
        </div>

        {/* Results Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-y border-slate-300">
                <th className="py-2.5 px-3">Test Investigation</th>
                <th className="py-2.5 px-3 text-right">Observed Value</th>
                <th className="py-2.5 px-3">Unit</th>
                <th className="py-2.5 px-3">Biological Ref Interval</th>
                <th className="py-2.5 px-3 text-center">Clinical Flag</th>
                <th className="py-2.5 px-3">Visual Range</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {order.results.map((res, idx) => (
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
                  {/* Parameter Name */}
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block">{res.parameterName}</span>
                    <span className="text-[10px] text-slate-400 font-mono">Code: {res.code}</span>
                    {res.clinicalHint && (
                      <p className="text-[10px] text-slate-500 italic mt-0.5 max-w-xs">{res.clinicalHint}</p>
                    )}
                  </td>

                  {/* Value */}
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

                  {/* Unit */}
                  <td className="py-3 px-3 font-medium text-slate-600">
                    {res.unit}
                  </td>

                  {/* Reference Range */}
                  <td className="py-3 px-3 font-semibold text-slate-700">
                    {res.referenceRangeDisplay}
                  </td>

                  {/* Flag Chip */}
                  <td className="py-3 px-3 text-center">
                    <FlagChip flag={res.flag} size="sm" />
                  </td>

                  {/* Visual Range Bar */}
                  <td className="py-3 px-3">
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

        {/* Pathologist Remarks */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <FileCheck className="w-4 h-4 text-sky-700" />
            <span>Pathologist Interpretation & Clinical Correlation Remarks:</span>
          </div>
          <p className="text-slate-700 text-xs leading-relaxed italic pl-6">
            &ldquo;{order.pathologistRemarks || 'Test results medically correlated with clinical findings and automated QC calibration parameters within tolerance.'}&rdquo;
          </p>
        </div>

        {/* Digital Signature Footer */}
        <div className="mt-8 pt-6 border-t-2 border-slate-300 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Specimen Processing MLT</span>
            <strong className="text-slate-800 block">{order.technicianName || 'Suresh Patil (Senior MLT)'}</strong>
            <span className="text-[10px] text-slate-500">Medical Laboratory Technologist</span>
          </div>

          <div className="text-right">
            <div className="inline-block p-2 rounded-xl bg-sky-50 border border-sky-200 text-left mb-1">
              <div className="flex items-center gap-1.5 text-sky-900 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-700" />
                <span>Digitally Verified & Electronically Signed</span>
              </div>
              <span className="text-[10px] text-sky-700 block font-mono">
                {order.verifiedTime || '2026-10-21 11:30 AM'} • Server Signature Token #SETU-NABL-0914
              </span>
            </div>
            <strong className="text-sm font-black text-slate-900 block">
              {order.pathologistName || 'Dr. Meenakshi Iyer, MD (Pathology)'}
            </strong>
            <span className="text-[11px] text-slate-600 block">
              Consultant Pathologist & Laboratory Medical Director
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              Reg No: MCI-PATH-2008-3921
            </span>
          </div>
        </div>

        {/* End of Report Disclaimer */}
        <div className="mt-6 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400 space-y-0.5">
          <p>*** END OF DIAGNOSTIC REPORT ***</p>
          <p>
            This clinical report is authenticated for medical interpretation. Please consult your treating physician for diagnostic synthesis. In case of unexpected or critical values, contact laboratory helpline immediately.
          </p>
        </div>

      </div>

    </div>
  );
};
