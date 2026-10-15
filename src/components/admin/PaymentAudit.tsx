import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  DollarSign, 
  Search, 
  Filter, 
  Download, 
  Receipt, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  CreditCard, 
  Building2, 
  FileText, 
  Eye, 
  X, 
  ArrowUpRight, 
  ShieldCheck,
  Stethoscope,
  FlaskConical,
  Pill,
  Siren,
  Activity,
  Layers
} from 'lucide-react';
import { PaymentRecord } from '../../types';

export const PaymentAudit: React.FC = () => {
  const { paymentRecords, showToast } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedInvoiceModal, setSelectedInvoiceModal] = useState<PaymentRecord | null>(null);

  const categories = [
    'All',
    'Doctor Consultation',
    'Diagnostic Labs',
    'Pharmacy Order',
    'Ambulance SOS',
    'Medical Equipment',
    'Refund'
  ];

  const statuses = ['All', 'Successful', 'Pending', 'Refunded'];

  const filteredRecords = paymentRecords.filter((rec) => {
    const matchesSearch = 
      rec.transactionRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.serviceTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || rec.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || rec.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Financial Calculations
  const grossVolume = paymentRecords
    .filter(r => r.status === 'Successful')
    .reduce((sum, r) => sum + r.amount, 0);

  const platformCommission = Math.round(grossVolume * 0.15);
  const providerPayouts = grossVolume - platformCommission;
  const refundTotal = paymentRecords
    .filter(r => r.status === 'Refunded')
    .reduce((sum, r) => sum + r.amount, 0);

  const handleExportCSV = () => {
    showToast('success', 'Financial Ledger Exported', 'Downloaded full transaction statement with GST & TDS audit trails.');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Doctor Consultation':
        return <Stethoscope className="w-4 h-4 text-sky-600" />;
      case 'Diagnostic Labs':
        return <FlaskConical className="w-4 h-4 text-tealbrand-600" />;
      case 'Pharmacy Order':
        return <Pill className="w-4 h-4 text-indigo-600" />;
      case 'Ambulance SOS':
        return <Siren className="w-4 h-4 text-rose-600" />;
      case 'Medical Equipment':
        return <Activity className="w-4 h-4 text-amber-600" />;
      default:
        return <DollarSign className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Payments & Financial Audit</h2>
              <p className="text-xs text-slate-500">Universal transactions log, provider payouts, 15% platform commissions & refunds</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Financial Ledger (CSV)</span>
        </button>
      </div>

      {/* Financial Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Gross Platform Volume</span>
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            ₹{grossVolume.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Across all healthcare verticals</p>
        </div>

        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Platform Commission (15%)</span>
            <span className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <Layers className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-sky-900 mt-2">
            ₹{platformCommission.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-sky-600 font-semibold mt-0.5">Prancura Net Revenue retained</p>
        </div>

        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Provider Payouts (85%)</span>
            <span className="p-2 rounded-xl bg-tealbrand-50 text-tealbrand-600">
              <Building2 className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            ₹{providerPayouts.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-tealbrand-700 font-semibold mt-0.5">Doctors & Clinic Disbursements</p>
        </div>

        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Total Transactions</span>
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Receipt className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {paymentRecords.length} <span className="text-xs font-normal text-slate-400">records</span>
          </p>
          <p className="text-[11px] text-slate-500 font-medium mt-0.5">
            ₹{refundTotal.toLocaleString('en-IN')} refunded
          </p>
        </div>

      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-card space-y-3">
        
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          
          {/* Search Bar */}
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 flex-1 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 transition-all">
            <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <input
              id="admin-search-payments"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by TXN ID, Invoice No, Service, Provider or UPI..."
              className="w-full text-xs text-slate-900 bg-transparent focus:outline-none font-medium placeholder-slate-400"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600 text-xs">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Status Filter */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200 text-xs font-semibold">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  selectedStatus === st
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Payments History Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">TXN Ref & Invoice</th>
                <th className="py-3.5 px-4">Healthcare Service</th>
                <th className="py-3.5 px-4">Provider / Facility</th>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Payment Method</th>
                <th className="py-3.5 px-4 text-right">Gross (₹)</th>
                <th className="py-3.5 px-4 text-right">Platform Fee (15%)</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-slate-400">
                    <Receipt className="w-8 h-8 mx-auto text-slate-300 mb-2 opacity-50" />
                    <p className="font-semibold text-slate-600">No payment records found.</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Try clearing the search query or category filters.</p>
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => {
                  const platformFee = Math.round(rec.amount * 0.15);

                  return (
                    <tr key={rec.id} className="hover:bg-slate-50/70 transition-colors">
                      
                      {/* Ref & Invoice */}
                      <td className="py-3 px-4">
                        <span className="font-mono font-extrabold text-slate-900 block text-[11px]">
                          {rec.transactionRef}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {rec.invoiceNo}
                        </span>
                      </td>

                      {/* Service Category & Title */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                            {getCategoryIcon(rec.category)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 block text-xs truncate max-w-[200px]">
                              {rec.serviceTitle}
                            </span>
                            <span className="text-[10px] text-sky-700 font-semibold">
                              {rec.category}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Provider */}
                      <td className="py-3 px-4">
                        <span className="text-slate-800 font-semibold block text-xs truncate max-w-[180px]">
                          {rec.providerName}
                        </span>
                      </td>

                      {/* Timestamp */}
                      <td className="py-3 px-4">
                        <span className="text-slate-700 block text-[11px] font-medium">{rec.date}</span>
                        <span className="text-[10px] text-slate-400">{rec.time}</span>
                      </td>

                      {/* Payment Method */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <CreditCard className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="text-[11px] font-medium truncate max-w-[130px]">
                            {rec.paymentMethod}
                          </span>
                        </div>
                      </td>

                      {/* Gross Amount */}
                      <td className="py-3 px-4 text-right">
                        <span className="font-extrabold text-slate-900 text-xs">
                          ₹{rec.amount.toLocaleString('en-IN')}
                        </span>
                      </td>

                      {/* Platform Fee */}
                      <td className="py-3 px-4 text-right">
                        <span className="font-extrabold text-sky-700 text-xs">
                          {rec.status === 'Refunded' ? '₹0' : `₹${platformFee.toLocaleString('en-IN')}`}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4 text-center">
                        {rec.status === 'Successful' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.8 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            Paid
                          </span>
                        )}
                        {rec.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.8 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            <Clock className="w-3 h-3" />
                            Pending
                          </span>
                        )}
                        {rec.status === 'Refunded' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.8 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            <AlertCircle className="w-3 h-3" />
                            Refunded
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <button
                          id={`pay-view-${rec.id}`}
                          onClick={() => setSelectedInvoiceModal(rec)}
                          className="p-1.5 rounded-xl text-slate-600 hover:text-sky-600 hover:bg-sky-50 border border-slate-200 transition-colors cursor-pointer"
                          title="Inspect Tax Invoice & Settlement Breakdown"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================ */}
      {/* TAX INVOICE & SETTLEMENT BREAKDOWN MODAL */}
      {/* ============================================================ */}
      {selectedInvoiceModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Tax Invoice & Payout Audit</h3>
              </div>
              <button
                onClick={() => setSelectedInvoiceModal(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Invoice Header */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Invoice Number:</span>
                <span className="font-mono font-bold text-slate-900">{selectedInvoiceModal.invoiceNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Transaction Reference:</span>
                <span className="font-mono font-bold text-sky-700">{selectedInvoiceModal.transactionRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Service Provider:</span>
                <span className="font-bold text-slate-800">{selectedInvoiceModal.providerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Date & Timestamp:</span>
                <span className="font-semibold text-slate-700">{selectedInvoiceModal.date} at {selectedInvoiceModal.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Payment Mode:</span>
                <span className="font-semibold text-slate-800">{selectedInvoiceModal.paymentMethod}</span>
              </div>
            </div>

            {/* Financial Breakdown */}
            <div className="border border-slate-200 rounded-2xl p-4 text-xs space-y-2.5">
              <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-2">
                Fee & Commission Split
              </h4>
              
              <div className="flex justify-between text-slate-600">
                <span>Gross Patient Charge:</span>
                <span className="font-bold text-slate-900">₹{selectedInvoiceModal.amount}</span>
              </div>

              <div className="flex justify-between text-sky-700 font-semibold">
                <span>Prancura Platform Commission (15%):</span>
                <span>₹{Math.round(selectedInvoiceModal.amount * 0.15)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>GST on Platform Service (18% included):</span>
                <span>₹{Math.round(selectedInvoiceModal.amount * 0.15 * 0.18)}</span>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between font-extrabold text-slate-900 text-sm">
                <span>Net Provider Settlement:</span>
                <span className="text-emerald-700">
                  ₹{selectedInvoiceModal.status === 'Refunded' ? '0' : selectedInvoiceModal.amount - Math.round(selectedInvoiceModal.amount * 0.15)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                RBI / NPCI Compliant Gateway
              </span>

              <button
                onClick={() => {
                  showToast('success', 'PDF Invoice Generated', `Downloaded ${selectedInvoiceModal.invoiceNo}.pdf.`);
                  setSelectedInvoiceModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF Invoice</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
