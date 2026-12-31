import React, { useState, useMemo } from 'react';
import { useImaging } from '../../hooks/useImaging';
import { ImagingOrder, ImagingModality } from '../../types/imaging';
import { 
  FileText, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Activity, 
  X, 
  Printer, 
  ShieldCheck, 
  Stethoscope, 
  Building2,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { ModalityBadge, PriorityBadge, ImagingStatusBadge } from './shared/ImagingBadges';

interface ImagingWorklistProps {
  onNavigateTab?: (tab: 'dashboard' | 'catalog' | 'create-order' | 'schedule' | 'worklist') => void;
  selectedOrderProp?: ImagingOrder | null;
}

export const ImagingWorklist: React.FC<ImagingWorklistProps> = ({
  onNavigateTab,
  selectedOrderProp
}) => {
  const { orders, updateOrderStatus } = useImaging();

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModality, setSelectedModality] = useState<ImagingModality | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Report Preview Modal
  const [activeReportOrder, setActiveReportOrder] = useState<ImagingOrder | null>(selectedOrderProp || null);

  // Status Action notice
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3000);
  };

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      if (selectedModality !== 'All' && o.modality !== selectedModality) return false;
      if (selectedStatus !== 'All' && o.status !== selectedStatus) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const match = 
          o.id.toLowerCase().includes(q) ||
          o.patientName.toLowerCase().includes(q) ||
          o.examinationName.toLowerCase().includes(q) ||
          o.referringDoctorName.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [orders, selectedModality, selectedStatus, searchQuery]);

  const handleStartScan = (order: ImagingOrder) => {
    updateOrderStatus(order.id, 'in_progress');
    showNotice(`Scan started for ${order.patientName} (${order.examinationName}). Status set to In-Progress.`);
  };

  const handleMarkReportPending = (order: ImagingOrder) => {
    updateOrderStatus(order.id, 'report_pending');
    showNotice(`Acquisition completed for ${order.patientName}. Transferred to PACS for radiologist review.`);
  };

  const handleCompleteReport = (order: ImagingOrder) => {
    updateOrderStatus(order.id, 'completed');
    showNotice(`Radiology report for ${order.patientName} officially signed & verified.`);
    if (activeReportOrder?.id === order.id) {
      setActiveReportOrder({ ...activeReportOrder, status: 'completed' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Notice */}
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center justify-between shadow-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice(null)} className="text-emerald-700 hover:text-emerald-900 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-sky-600" />
            <span>Diagnostic Imaging Worklist & Reports</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            PACS acquisition pipeline, radiologist reading queue, critical findings reporting, and official sign-off.
          </p>
        </div>

        {onNavigateTab && (
          <button
            onClick={() => onNavigateTab('create-order')}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            + Create Imaging Order
          </button>
        )}
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search order ID, patient name, doctor, or exam..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={selectedModality}
            onChange={e => setSelectedModality(e.target.value as any)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="All">All Modalities</option>
            <option value="X-ray / Radiography">X-ray / Radiography</option>
            <option value="CT Scan">CT Scan</option>
            <option value="MRI">MRI</option>
            <option value="Ultrasound">Ultrasound</option>
            <option value="Mammography">Mammography</option>
            <option value="Nuclear Medicine">Nuclear Medicine</option>
            <option value="DEXA Scan">DEXA Scan</option>
            <option value="Interventional Radiology">Interventional Radiology</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="All">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="checked_in">Checked In</option>
            <option value="in_progress">In Progress</option>
            <option value="report_pending">Report Pending</option>
            <option value="completed">Completed & Verified</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Order ID & Date</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Examination</th>
                <th className="py-3 px-4">Modality</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No imaging orders match the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-mono font-bold text-slate-900">{order.id}</div>
                      <div className="text-[11px] text-slate-400">{order.preferredDate}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{order.patientName}</div>
                      <div className="text-[11px] text-slate-500">{order.patientAge}y, {order.patientGender}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{order.examinationName}</div>
                      <div className="text-[11px] text-slate-500 truncate max-w-xs">{order.clinicalIndication}</div>
                    </td>
                    <td className="py-3 px-4">
                      <ModalityBadge modality={order.modality} />
                    </td>
                    <td className="py-3 px-4">
                      <PriorityBadge priority={order.priority} />
                    </td>
                    <td className="py-3 px-4">
                      <ImagingStatusBadge status={order.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {/* Status Transition buttons */}
                        {order.status === 'checked_in' && (
                          <button
                            onClick={() => handleStartScan(order)}
                            className="px-2 py-1 text-[11px] font-bold bg-purple-600 hover:bg-purple-700 text-white rounded transition-colors cursor-pointer"
                          >
                            Start Scan
                          </button>
                        )}
                        {order.status === 'in_progress' && (
                          <button
                            onClick={() => handleMarkReportPending(order)}
                            className="px-2 py-1 text-[11px] font-bold bg-amber-600 hover:bg-amber-700 text-white rounded transition-colors cursor-pointer"
                          >
                            Send to PACS
                          </button>
                        )}
                        {order.status === 'report_pending' && (
                          <button
                            onClick={() => handleCompleteReport(order)}
                            className="px-2 py-1 text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded transition-colors cursor-pointer"
                          >
                            Sign Report
                          </button>
                        )}

                        {/* View Report / Details */}
                        <button
                          onClick={() => setActiveReportOrder(order)}
                          className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-sky-600 bg-white border border-slate-200 hover:border-sky-300 rounded-lg transition-colors cursor-pointer"
                        >
                          {order.status === 'completed' ? 'View Report' : 'Order Details'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report / Order Details Modal */}
      {activeReportOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden max-h-[92vh] flex flex-col">
            {/* Header */}
            <div className="p-5 bg-white border-b border-slate-200 text-slate-900 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                    {activeReportOrder.id}
                  </span>
                  <ModalityBadge modality={activeReportOrder.modality} />
                  <ImagingStatusBadge status={activeReportOrder.status} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {activeReportOrder.examinationName}
                </h2>
                <p className="text-xs text-slate-500">
                  Patient: {activeReportOrder.patientName} ({activeReportOrder.patientAge}y, {activeReportOrder.patientGender}) • Ref: {activeReportOrder.referringDoctorName}
                </p>
              </div>

              <button
                onClick={() => setActiveReportOrder(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {/* Clinical Details Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">Facility</span>
                  <span className="font-bold text-slate-800">{activeReportOrder.facility}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Equipment</span>
                  <span className="font-bold text-slate-800">{activeReportOrder.equipment}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Contrast</span>
                  <span className="font-bold text-slate-800">{activeReportOrder.contrastRequirement}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Radiologist</span>
                  <span className="font-bold text-slate-800">{activeReportOrder.radiologistName || 'Dr. Vikramaditya Sen, MD'}</span>
                </div>
              </div>

              {/* Indication */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Clinical Indication:
                </span>
                <p className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-800 text-xs leading-relaxed">
                  {activeReportOrder.clinicalIndication}
                </p>
              </div>

              {/* Official Findings (If Completed or Pending) */}
              {activeReportOrder.reportSummary ? (
                <div className="space-y-3">
                  <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 text-emerald-950 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Radiologist Impression & Report Findings
                    </span>
                    <p className="text-xs leading-relaxed">
                      {activeReportOrder.reportSummary}
                    </p>
                  </div>

                  {activeReportOrder.keyFindings && activeReportOrder.keyFindings.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Key Structured Observations:
                      </span>
                      <ul className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                        {activeReportOrder.keyFindings.map((kf, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-slate-800">
                            <span className="font-bold text-sky-600">•</span>
                            <span>{kf}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-center space-y-2 text-xs">
                  <Clock className="w-6 h-6 text-slate-400 mx-auto" />
                  <p className="text-slate-600 font-medium">Official Radiologist Report Pending</p>
                  <p className="text-slate-400 max-w-sm mx-auto">
                    The examination is currently scheduled or in-progress. Once acquired, image slices will be loaded onto the diagnostic workstation for PACS interpretation.
                  </p>
                  {activeReportOrder.status === 'report_pending' && (
                    <button
                      onClick={() => handleCompleteReport(activeReportOrder)}
                      className="px-4 py-2 mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      Authorize & Sign Report Now
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                DICOM 3.0 / HL7 Compliant
              </span>
              <button
                onClick={() => setActiveReportOrder(null)}
                className="px-4 py-2 text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl transition-colors cursor-pointer"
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
