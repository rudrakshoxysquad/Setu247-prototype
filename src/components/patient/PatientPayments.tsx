import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  CreditCard, 
  ArrowLeft, 
  Download, 
  FileText, 
  CheckCircle2, 
  RotateCcw, 
  Stethoscope, 
  FlaskConical, 
  Pill, 
  Siren, 
  DollarSign, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Search, 
  Receipt, 
  ExternalLink,
  XCircle,
  Plus
} from 'lucide-react';
import { PaymentRecord } from '../../types';

export const PatientPayments: React.FC = () => {
  const { paymentRecords, setPatientScreen, showToast, patientAuth } = usePlatform();

  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [selectedInvoice, setSelectedInvoice] = useState<PaymentRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecords = paymentRecords.filter((rec) => {
    const matchesFilter = 
      filterCategory === 'All' || 
      (filterCategory === 'Consultations' && rec.category === 'Doctor Consultation') ||
      (filterCategory === 'Diagnostics' && rec.category === 'Diagnostic Labs') ||
      (filterCategory === 'Pharmacy' && rec.category === 'Pharmacy Order') ||
      (filterCategory === 'Refunds' && rec.category === 'Refund');

    const matchesSearch = 
      rec.serviceTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.transactionRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const totalSpent = paymentRecords
    .filter(r => r.status === 'Successful')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalRefunded = paymentRecords
    .filter(r => r.status === 'Refunded')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const getCategoryIcon = (cat: PaymentRecord['category']) => {
    switch (cat) {
      case 'Doctor Consultation':
        return <Stethoscope className="w-4 h-4 text-sky-600" />;
      case 'Diagnostic Labs':
        return <FlaskConical className="w-4 h-4 text-tealbrand-600" />;
      case 'Pharmacy Order':
        return <Pill className="w-4 h-4 text-indigo-600" />;
      case 'Ambulance SOS':
        return <Siren className="w-4 h-4 text-rose-600" />;
      case 'Refund':
        return <RotateCcw className="w-4 h-4 text-amber-600" />;
      default:
        return <CreditCard className="w-4 h-4 text-slate-600" />;
    }
  };

  const handleDownloadInvoice = (rec: PaymentRecord) => {
    showToast('success', 'Tax Invoice Downloaded', `Invoice ${rec.invoiceNo}.pdf saved to your device downloads.`);
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('profile')}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">Payment Records & Invoices</h2>
            <p className="text-[11px] text-slate-500">Unified Payment History (Slide 19 & 25)</p>
          </div>
        </div>

        <button
          onClick={() => {
            const userEmail = patientAuth.user?.email || 'arjun.sharma@prancura.in';
            showToast('info', 'Statements Exported', `Full financial statement for FY 2026-27 sent to ${userEmail}`);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export All</span>
        </button>
      </div>

      {/* Financial Summary Card */}
      <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-5 shadow-elevated border border-slate-800 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-white/10">
            <span className="text-slate-300">Healthcare Expenditure Ledger</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              ABHA Connected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Total Spent</span>
              <p className="text-xl font-extrabold text-white mt-0.5">₹{totalSpent.toLocaleString()}</p>
              <p className="text-[10px] text-emerald-400 mt-0.5">Across {paymentRecords.length} orders</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Refunds Processed</span>
              <p className="text-xl font-extrabold text-amber-300 mt-0.5">₹{totalRefunded.toLocaleString()}</p>
              <p className="text-[10px] text-slate-300 mt-0.5">Credited to source</p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Primary Payment Mode</span>
              <p className="text-xs font-bold text-sky-200 mt-1 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-sky-400" />
                <span>UPI / HDFC Card (4819)</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by transaction ID, doctor, lab, or medicine..."
          className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
      </div>

      {/* Category Filter Tabs */}
      <div className="flex bg-slate-200/70 p-1 rounded-2xl text-xs font-bold overflow-x-auto no-scrollbar">
        {['All', 'Consultations', 'Diagnostics', 'Pharmacy', 'Refunds'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all ${
              filterCategory === cat
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Payment Records List */}
      {filteredRecords.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200/80">
          <Receipt className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h4 className="text-xs font-bold text-slate-700">No payment records match this filter</h4>
          <p className="text-[11px] text-slate-500 mt-1">Try selecting 'All' or clearing your search query.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRecords.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card hover:border-sky-300 transition-all"
            >
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                    {getCategoryIcon(rec.category)}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{rec.serviceTitle}</h3>
                    <p className="text-[11px] text-slate-600 mt-0.5">{rec.providerName}</p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1 font-mono">
                      <span>{rec.transactionRef}</span>
                      <span>•</span>
                      <span>{rec.invoiceNo}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      rec.status === 'Successful'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : rec.status === 'Refunded'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-sky-50 text-sky-700 border border-sky-200'
                    }`}
                  >
                    {rec.status}
                  </span>
                  <p className="text-sm font-extrabold text-slate-900 mt-1">
                    {rec.status === 'Refunded' ? `+₹${rec.amount}` : `₹${rec.amount}`}
                  </p>
                </div>
              </div>

              {/* Payment Info & Action Buttons */}
              <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {rec.date}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {rec.time}
                  </span>
                  <span className="font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                    {rec.paymentMethod}
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => setSelectedInvoice(rec)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-[11px] border border-sky-200 transition-colors"
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    <span>View Receipt</span>
                  </button>

                  <button
                    onClick={() => handleDownloadInvoice(rec)}
                    className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
                    title="Download Tax Invoice PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tax Invoice Details Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-6 space-y-4 animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  Tax Invoice
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{selectedInvoice.invoiceNo}</h3>
                <p className="text-[10px] text-slate-400">Ref: {selectedInvoice.transactionRef}</p>
              </div>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Billed To / Facility Info */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Patient:</span>
                <span className="font-bold text-slate-900">{patientAuth.user?.name || 'Arjun Sharma'} (ABHA ID: 91-8849-2011)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Healthcare Provider:</span>
                <span className="font-semibold text-slate-800">{selectedInvoice.providerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Timestamp:</span>
                <span className="text-slate-700">{selectedInvoice.date} at {selectedInvoice.time}</span>
              </div>
            </div>

            {/* Itemized Table */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="font-semibold text-slate-800">{selectedInvoice.serviceTitle}</span>
                <span className="font-bold text-slate-900">₹{selectedInvoice.amount}</span>
              </div>
              <div className="flex justify-between text-slate-500 text-[11px]">
                <span>Platform Convenience Fee</span>
                <span>₹0.00</span>
              </div>
              <div className="flex justify-between text-slate-500 text-[11px]">
                <span>Applicable Healthcare GST (Exempt)</span>
                <span>₹0.00</span>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between font-extrabold text-sm text-slate-900">
                <span>Total Amount Paid:</span>
                <span className="text-emerald-600">₹{selectedInvoice.amount}</span>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Paid electronically via {selectedInvoice.paymentMethod}</span>
                </div>
                <span className="font-bold uppercase text-[9px] bg-emerald-200/60 px-1.5 py-0.5 rounded">
                  VERIFIED
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleDownloadInvoice(selectedInvoice);
                  setSelectedInvoice(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Receipt</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
