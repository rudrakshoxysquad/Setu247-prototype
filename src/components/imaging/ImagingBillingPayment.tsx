import React, { useState, useMemo } from 'react';
import { useImaging } from '../../hooks/useImaging';
import { ImagingInvoice, ImagingInvoiceItem, ImagingModality } from '../../types/imaging';
import { INITIAL_PATIENT_USERS } from '../../mock/mockData';
import {
  CreditCard,
  Receipt,
  Plus,
  Search,
  Printer,
  Download,
  CheckCircle2,
  Clock,
  RotateCcw,
  Building,
  Check,
  X,
  ShieldCheck,
  QrCode,
  DollarSign,
  FileText,
  BadgePercent,
  AlertCircle
} from 'lucide-react';
import { ModalityBadge } from './shared/ImagingBadges';

export const ImagingBillingPayment: React.FC = () => {
  const { invoices, createInvoice, updateInvoiceStatus, getServices } = useImaging();
  const allServices = getServices();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  // Print/View Tax Invoice Modal
  const [activeInvoice, setActiveInvoice] = useState<ImagingInvoice | null>(null);

  // New Invoice Modal
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [patientId, setPatientId] = useState(INITIAL_PATIENT_USERS[0]?.id || 'pat-101');
  const [patientName, setPatientName] = useState(INITIAL_PATIENT_USERS[0]?.name || 'Arjun Sharma');
  const [patientPhone, setPatientPhone] = useState(INITIAL_PATIENT_USERS[0]?.phone || '+91 98765 43210');
  const [patientAbha, setPatientAbha] = useState(INITIAL_PATIENT_USERS[0]?.abhaId || '');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(allServices[0]?.id || '');
  const [itemPrice, setItemPrice] = useState<number>(allServices[0]?.price || 450);
  const [discountVal, setDiscountVal] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<ImagingInvoice['paymentMethod']>('UPI');
  const [paymentStatus, setPaymentStatus] = useState<ImagingInvoice['paymentStatus']>('Paid');

  // Notice
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  // Sync selected service
  const handleServiceChange = (sId: string) => {
    setSelectedServiceId(sId);
    const s = allServices.find(srv => srv.id === sId);
    if (s) {
      setItemPrice(s.price);
    }
  };

  // Sync selected patient
  const handlePatientChange = (pId: string) => {
    setPatientId(pId);
    const p = INITIAL_PATIENT_USERS.find(pat => pat.id === pId);
    if (p) {
      setPatientName(p.name);
      setPatientPhone(p.phone);
      setPatientAbha(p.abhaId || '');
    }
  };

  const handleCreateNewInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const service = allServices.find(s => s.id === selectedServiceId) || allServices[0];
    const sub = itemPrice;
    const tax = Math.round((sub - discountVal) * 0.05); // 5% GST
    const total = Math.max(0, sub - discountVal + tax);

    const newInv = createInvoice({
      orderId: `RAD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName,
      patientPhone,
      patientAbha,
      items: [
        {
          id: `it-${Date.now()}`,
          name: service?.name || 'Diagnostic Procedure',
          modality: service?.modality || 'CT Scan',
          price: sub,
          originalPrice: service?.originalPrice || sub + 500
        }
      ],
      subtotal: sub,
      discount: discountVal,
      taxGst: tax,
      totalAmount: total,
      paymentMethod,
      paymentStatus,
      transactionRef: paymentMethod === 'UPI' ? `UPI/${Date.now()}` : `TXN-REC-${Math.floor(10000 + Math.random() * 90000)}`
    });

    setIsNewInvoiceOpen(false);
    showNotice(`Invoice ${newInv.invoiceNo} generated for ${patientName} (₹${total.toLocaleString('en-IN')}).`);
  };

  const handleMarkAsPaid = (inv: ImagingInvoice) => {
    updateInvoiceStatus(inv.id, 'Paid', `UPI/${Date.now()}`);
    showNotice(`Payment collected for ${inv.invoiceNo}. Status updated to Paid.`);
  };

  // Filtered invoices
  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      if (statusFilter !== 'all' && inv.paymentStatus !== statusFilter) return false;
      if (methodFilter !== 'all' && inv.paymentMethod !== methodFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const match =
          inv.invoiceNo.toLowerCase().includes(q) ||
          inv.patientName.toLowerCase().includes(q) ||
          (inv.orderId && inv.orderId.toLowerCase().includes(q)) ||
          inv.transactionRef.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [invoices, statusFilter, methodFilter, searchQuery]);

  // Totals
  const totalRevenue = invoices.filter(i => i.paymentStatus === 'Paid').reduce((sum, i) => sum + i.totalAmount, 0);
  const paidCount = invoices.filter(i => i.paymentStatus === 'Paid').length;
  const pendingCount = invoices.filter(i => i.paymentStatus === 'Pending').length;
  const insuranceCount = invoices.filter(i => i.paymentMethod === 'TPA Cashless Insurance').length;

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

      {/* Header & New Invoice Trigger */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Receipt className="w-6 h-6 text-sky-600" />
            <span>Diagnostic Imaging Payment & Billing Records</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time OPD counter billing, TPA Cashless Insurance pre-auth claims, GST tax invoices, and payment receipts.
          </p>
        </div>

        <button
          onClick={() => setIsNewInvoiceOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-indigo-500 hover:to-sky-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-sky-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Generate New Invoice</span>
        </button>
      </div>

      {/* Revenue KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">Total Collected Revenue</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
            <Check className="w-3 h-3" />
            <span>{paidCount} Settled Invoices</span>
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">Pending Collections</span>
          <div className="text-xl sm:text-2xl font-black text-amber-600">
            {pendingCount} Bills
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Awaiting patient counter payment</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">TPA Cashless Claims</span>
          <div className="text-xl sm:text-2xl font-black text-sky-600">
            {insuranceCount} Claims
          </div>
          <p className="text-[11px] text-sky-600 font-medium mt-1">Star Health, MediAssist & TPAs</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block mb-1">GST / Tax Rate</span>
          <div className="text-xl sm:text-2xl font-black text-teal-600">
            5% / Exempt
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Healthcare Diagnostic SAC 9993</p>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search invoice number, patient name, order ID, or transaction..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Payment Statuses</option>
            <option value="Paid">Paid & Cleared</option>
            <option value="Pending">Pending Payment</option>
            <option value="Insurance Pre-Auth Approved">Insurance Pre-Auth Approved</option>
            <option value="Refunded">Refunded</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={methodFilter}
            onChange={e => setMethodFilter(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Payment Modes</option>
            <option value="UPI">UPI / QR Code</option>
            <option value="Credit/Debit Card">Credit/Debit Card</option>
            <option value="Cash">Cash</option>
            <option value="TPA Cashless Insurance">TPA Cashless Insurance</option>
          </select>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Invoice No & Date</th>
                <th className="py-3 px-4">Patient Details</th>
                <th className="py-3 px-4">Imaging Service Item</th>
                <th className="py-3 px-4">Payment Mode</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No billing records found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-mono font-bold text-slate-900">{inv.invoiceNo}</div>
                      <div className="text-[11px] text-slate-400">{inv.date} at {inv.time}</div>
                      {inv.orderId && (
                        <div className="text-[10px] text-sky-600 font-mono">Ref: {inv.orderId}</div>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{inv.patientName}</div>
                      <div className="text-[11px] text-slate-500">{inv.patientPhone}</div>
                      {inv.patientAbha && (
                        <div className="text-[10px] text-slate-400 font-mono">ABHA: {inv.patientAbha}</div>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 line-clamp-1">{inv.items[0]?.name}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <ModalityBadge modality={inv.items[0]?.modality} size="sm" />
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-700 font-medium">
                      <span className="flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                        <span>{inv.paymentMethod}</span>
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        inv.paymentStatus === 'Paid'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : inv.paymentStatus === 'Pending'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : inv.paymentStatus === 'Insurance Pre-Auth Approved'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {inv.paymentStatus === 'Paid' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        {inv.paymentStatus === 'Pending' && <Clock className="w-3 h-3 text-amber-600" />}
                        <span>{inv.paymentStatus}</span>
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-black text-slate-900 text-sm">
                        ₹{inv.totalAmount.toLocaleString('en-IN')}
                      </div>
                      {inv.discount > 0 && (
                        <div className="text-[10px] text-emerald-600">Disc: ₹{inv.discount}</div>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {inv.paymentStatus === 'Pending' && (
                          <button
                            onClick={() => handleMarkAsPaid(inv)}
                            className="px-2.5 py-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs transition-colors cursor-pointer"
                          >
                            Collect
                          </button>
                        )}
                        <button
                          onClick={() => setActiveInvoice(inv)}
                          className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-sky-600 bg-white border border-slate-200 hover:border-sky-300 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Receipt</span>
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

      {/* Modal 1: Generate New Invoice */}
      {isNewInvoiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase">Billing Counter Entry</span>
                <h3 className="text-base font-bold text-slate-900">
                  Generate Diagnostic Imaging Bill
                </h3>
              </div>
              <button
                onClick={() => setIsNewInvoiceOpen(false)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewInvoice} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Select Patient</label>
                <select
                  value={patientId}
                  onChange={e => handlePatientChange(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                >
                  {INITIAL_PATIENT_USERS.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.phone})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Select Imaging Examination</label>
                <select
                  value={selectedServiceId}
                  onChange={e => handleServiceChange(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                >
                  {allServices.map(s => (
                    <option key={s.id} value={s.id}>
                      [{s.modality}] {s.name} — ₹{s.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Procedure Price (₹)</label>
                  <input
                    type="number"
                    value={itemPrice}
                    onChange={e => setItemPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Discount (₹)</label>
                  <input
                    type="number"
                    value={discountVal}
                    onChange={e => setDiscountVal(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Payment Mode</label>
                  <select
                    value={paymentMethod}
                    onChange={e => setPaymentMethod(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="UPI">UPI / QR Code</option>
                    <option value="Credit/Debit Card">Credit/Debit Card</option>
                    <option value="Cash">Cash</option>
                    <option value="TPA Cashless Insurance">TPA Cashless Insurance</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Payment Status</label>
                  <select
                    value={paymentStatus}
                    onChange={e => setPaymentStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Insurance Pre-Auth Approved">Pre-Auth Approved</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-sky-50 rounded-xl border border-sky-200 flex justify-between items-center text-xs">
                <span className="font-bold text-sky-900">Calculated Total with 5% GST:</span>
                <span className="text-base font-black text-slate-900">
                  ₹{Math.max(0, itemPrice - discountVal + Math.round((itemPrice - discountVal) * 0.05)).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewInvoiceOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Create & Print Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Official Tax Invoice & Receipt Preview */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden max-h-[92vh] flex flex-col">
            {/* Printable Invoice Header */}
            <div className="p-6 bg-slate-900 text-white flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30 px-2 py-0.5 rounded">
                    TAX INVOICE / RECEIPT
                  </span>
                  <span className="text-xs text-slate-400">GSTIN: 07AAAAP1234F1Z8</span>
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Setu247 Diagnostic Imaging Pavilion
                </h3>
                <p className="text-xs text-slate-300">
                  AERB & NABH Certified • Metro Medical Campus, Suite 104
                </p>
              </div>
              <button
                onClick={() => setActiveInvoice(null)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Invoice Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Meta details */}
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 block font-medium">Invoice Number</span>
                  <span className="font-mono font-bold text-slate-900">{activeInvoice.invoiceNo}</span>
                  <span className="text-slate-400 block font-medium mt-1">Date & Time</span>
                  <span className="text-slate-800">{activeInvoice.date} at {activeInvoice.time}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Billed To (Patient)</span>
                  <span className="font-bold text-slate-900">{activeInvoice.patientName}</span>
                  <span className="text-slate-600 block">{activeInvoice.patientPhone}</span>
                  {activeInvoice.patientAbha && (
                    <span className="text-slate-500 font-mono text-[11px] block">ABHA: {activeInvoice.patientAbha}</span>
                  )}
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2 px-3">Examination Description</th>
                      <th className="py-2 px-3">Modality</th>
                      <th className="py-2 px-3 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeInvoice.items.map((it, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-medium text-slate-800">{it.name}</td>
                        <td className="py-2.5 px-3">
                          <ModalityBadge modality={it.modality} size="sm" />
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                          ₹{it.price.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financial Breakdown */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal Amount:</span>
                  <span>₹{activeInvoice.subtotal.toLocaleString('en-IN')}</span>
                </div>
                {activeInvoice.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Diagnostic Discount Applied:</span>
                    <span>- ₹{activeInvoice.discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>GST (Tax):</span>
                  <span>₹{activeInvoice.taxGst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Amount Paid / Authorized:</span>
                  <span>₹{activeInvoice.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Payment & Insurance info */}
              <div className="p-3 bg-sky-50/70 border border-sky-200 rounded-xl text-slate-900 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[11px] text-sky-700 uppercase block">Payment Verification</span>
                  <span>Mode: <strong>{activeInvoice.paymentMethod}</strong> • Ref: <span className="font-mono">{activeInvoice.transactionRef}</span></span>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  {activeInvoice.paymentStatus}
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                Computer Generated Invoice • No Signature Required
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    showNotice(`Receipt sent to printer and patient SMS.`);
                    setActiveInvoice(null);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl transition-colors cursor-pointer text-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => setActiveInvoice(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl transition-colors cursor-pointer text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
