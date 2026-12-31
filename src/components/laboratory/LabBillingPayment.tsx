import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabInvoice, LabInvoiceItem } from '../../types/laboratory';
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
  DollarSign
} from 'lucide-react';

export const LabBillingPayment: React.FC = () => {
  const { showToast } = usePlatform();
  const [invoices, setInvoices] = useState<LabInvoice[]>(labService.getInvoices());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  // Print/view invoice modal
  const [activeInvoice, setActiveInvoice] = useState<LabInvoice | null>(null);

  // New Invoice Modal
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('+91 ');
  const [patientAbha, setPatientAbha] = useState('');
  const [itemName, setItemName] = useState('Executive Health Checkup Package');
  const [itemCategory, setItemCategory] = useState<LabInvoiceItem['category']>('Health Package');
  const [itemPrice, setItemPrice] = useState<number>(1499);
  const [discountVal, setDiscountVal] = useState<number>(100);
  const [paymentMethod, setPaymentMethod] = useState<LabInvoice['paymentMethod']>('UPI');
  const [paymentStatus, setPaymentStatus] = useState<LabInvoice['paymentStatus']>('Paid');

  const refreshData = () => {
    setInvoices(labService.getInvoices({ status: statusFilter, paymentMethod: methodFilter }));
  };

  const filteredInvoices = invoices.filter((inv) => {
    if (statusFilter !== 'all' && inv.paymentStatus !== statusFilter) return false;
    if (methodFilter !== 'all' && inv.paymentMethod !== methodFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        inv.invoiceNo.toLowerCase().includes(q) ||
        inv.patientName.toLowerCase().includes(q) ||
        (inv.orderId && inv.orderId.toLowerCase().includes(q)) ||
        (inv.transactionRef && inv.transactionRef.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const totalCollected = invoices
    .filter((i) => i.paymentStatus === 'Paid')
    .reduce((sum, i) => sum + i.netAmount, 0);

  const totalPending = invoices
    .filter((i) => i.paymentStatus === 'Pending')
    .reduce((sum, i) => sum + i.netAmount, 0);

  const totalTaxes = invoices
    .filter((i) => i.paymentStatus === 'Paid')
    .reduce((sum, i) => sum + i.taxes, 0);

  const handleMarkPaid = (inv: LabInvoice) => {
    labService.updateInvoiceStatus(inv.id, 'Paid');
    refreshData();
    showToast('success', 'Payment Reconciled', `Invoice ${inv.invoiceNo} marked as Paid via ${inv.paymentMethod}.`);
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      showToast('warning', 'Patient Name Required', 'Please enter patient name.');
      return;
    }

    const subtotal = itemPrice;
    const taxes = Number(((subtotal - discountVal) * 0.05).toFixed(2));
    const netAmount = Number((subtotal - discountVal + taxes).toFixed(2));

    labService.createInvoice({
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientAbhaId: patientAbha.trim() || undefined,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [
        {
          id: `item-${Date.now()}`,
          description: itemName.trim(),
          category: itemCategory,
          price: itemPrice,
          quantity: 1
        }
      ],
      subtotal,
      discount: discountVal,
      taxes,
      netAmount,
      paymentMethod,
      paymentStatus,
      transactionRef: paymentStatus === 'Paid' ? `TXN-LAB-${Math.floor(100000 + Math.random() * 900000)}` : undefined,
      billedBy: 'Central Cashier Desk'
    });

    setIsNewInvoiceOpen(false);
    refreshData();
    showToast('success', 'Tax Invoice Created', `Invoice generated for ${patientName} for ₹${netAmount}.`);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
              Finance & Billing Desk
            </span>
            <span className="text-xs text-slate-400 font-semibold">• GST Compliance & Instant Digital Invoicing</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Payment & Billing Ledger Records
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Administer patient diagnostic bills, UPI/Card payment settlements, corporate panels, and official GST tax receipts.
          </p>
        </div>

        <button
          onClick={() => setIsNewInvoiceOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Generate Tax Invoice</span>
        </button>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Revenue Collected</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">₹{totalCollected.toFixed(0)}</span>
            <span className="text-[10px] text-emerald-600 font-bold">Settled</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Pending Receivables</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-700">₹{totalPending.toFixed(0)}</span>
            <span className="text-[10px] text-amber-600 font-bold">Awaiting Cash/UPI</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">GST Tax Collected</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-indigo-700">₹{totalTaxes.toFixed(0)}</span>
            <span className="text-[10px] text-indigo-600 font-bold">5% Healthcare GST</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Invoices Issued</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{invoices.length}</span>
            <span className="text-[10px] text-teal-600 font-bold">Tax Vouchers</span>
          </div>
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
            placeholder="Search by Invoice No (e.g. INV-LAB-2026), Patient Name, Order ID, or Txn..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 text-xs flex-wrap">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Payment Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Refunded">Refunded</option>
          </select>

          {/* Method Filter */}
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Payment Methods</option>
            <option value="UPI">UPI</option>
            <option value="Credit / Debit Card">Credit / Debit Card</option>
            <option value="Cash">Cash</option>
            <option value="Insurance / TPA Coverage">Insurance / TPA</option>
          </select>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
        {filteredInvoices.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-700">No invoices match your search</h4>
            <p className="text-[11px] text-slate-400">Click &ldquo;Generate Tax Invoice&rdquo; to create a new patient bill.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Invoice No & Date</th>
                  <th className="py-3 px-4">Patient Details</th>
                  <th className="py-3 px-4">Items Billed</th>
                  <th className="py-3 px-4">Method & Txn</th>
                  <th className="py-3 px-4 text-right">Net Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Invoice No */}
                    <td className="py-3 px-4">
                      <span className="font-mono font-bold text-slate-900 block">{inv.invoiceNo}</span>
                      <span className="text-[10px] text-slate-400 block">{inv.date} • {inv.time}</span>
                    </td>

                    {/* Patient */}
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block">{inv.patientName}</span>
                      <span className="text-[10px] text-slate-500 block">{inv.patientPhone}</span>
                    </td>

                    {/* Items */}
                    <td className="py-3 px-4">
                      <div className="space-y-0.5 max-w-xs">
                        {inv.items.map((it, idx) => (
                          <div key={idx} className="text-[11px] text-slate-700 truncate">
                            • {it.description}
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Method & Txn */}
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-800 block">{inv.paymentMethod}</span>
                      {inv.transactionRef && (
                        <span className="font-mono text-[10px] text-slate-400 block">{inv.transactionRef}</span>
                      )}
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-4 text-right">
                      <span className="text-sm font-black text-slate-900 block">
                        ₹{inv.netAmount.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-slate-400 block">
                        Subtotal: ₹{inv.subtotal} {inv.discount > 0 && `(Disc ₹${inv.discount})`}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                          inv.paymentStatus === 'Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : inv.paymentStatus === 'Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {inv.paymentStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActiveInvoice(inv)}
                          className="px-2.5 py-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Printer className="w-3.5 h-3.5 text-slate-500" />
                          <span>View Tax Receipt</span>
                        </button>

                        {inv.paymentStatus === 'Pending' && (
                          <button
                            onClick={() => handleMarkPaid(inv)}
                            className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors cursor-pointer"
                          >
                            Mark Paid
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* PRINTABLE TAX INVOICE MODAL */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto font-sans">
            
            {/* Action Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 print:hidden">
              <span className="text-xs font-black uppercase text-slate-400">Official Diagnostic Tax Invoice</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-700 cursor-pointer shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => setActiveInvoice(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Receipt Paper */}
            <div className="mt-4 space-y-4">
              
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-slate-900">Setu247 Diagnostic Laboratory</h3>
                  <p className="text-[11px] text-slate-500">NABL ISO-15189 Accredited Center • GSTIN: 07AAECP1928K1Z5</p>
                  <p className="text-[10px] text-slate-400">Suite 102, Healthcare Boulevard, Metro South</p>
                </div>
                <div className="w-12 h-12 bg-slate-100 rounded-xl p-1 border border-slate-200 flex items-center justify-center">
                  <QrCode className="w-10 h-10 text-slate-800" />
                </div>
              </div>

              {/* Meta Grid */}
              <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Patient Demographics</span>
                  <strong className="text-slate-900 block">{activeInvoice.patientName}</strong>
                  <span className="text-[11px] text-slate-600">{activeInvoice.patientPhone}</span>
                  {activeInvoice.patientAbhaId && (
                    <span className="text-[10px] text-sky-700 block font-mono">ABHA: {activeInvoice.patientAbhaId}</span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Invoice Details</span>
                  <strong className="text-slate-900 block font-mono">{activeInvoice.invoiceNo}</strong>
                  <span className="text-[11px] text-slate-600">{activeInvoice.date} • {activeInvoice.time}</span>
                  <span className="text-[10px] text-emerald-700 block font-bold mt-0.5">
                    Mode: {activeInvoice.paymentMethod}
                  </span>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2 px-3">Description</th>
                      <th className="py-2 px-3">Type</th>
                      <th className="py-2 px-3 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeInvoice.items.map((it, idx) => (
                      <tr key={idx}>
                        <td className="py-2 px-3 font-medium text-slate-800">{it.description}</td>
                        <td className="py-2 px-3 text-[10px] text-slate-500">{it.category}</td>
                        <td className="py-2 px-3 text-right font-bold text-slate-900">₹{it.price.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Calculation Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{activeInvoice.subtotal.toFixed(2)}</span>
                </div>
                {activeInvoice.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Promotional Healthcare Discount</span>
                    <span>-₹{activeInvoice.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>CGST + SGST (5% Applicable Healthcare Rate)</span>
                  <span>₹{activeInvoice.taxes.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Amount Paid</span>
                  <span>₹{activeInvoice.netAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Footer Stamp */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                <div>
                  <span className="block font-bold text-slate-700">Digital Tax Receipt Verified</span>
                  <span className="text-[10px] font-mono">Billed by: {activeInvoice.billedBy}</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>PAID IN FULL</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* CREATE NEW TAX INVOICE MODAL */}
      {isNewInvoiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Generate Diagnostic Tax Invoice</h3>
              <button onClick={() => setIsNewInvoiceOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Patient Name</label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Ananya Sen"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500/20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Phone</label>
                  <input
                    type="text"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ABHA Health ID (Optional)</label>
                  <input
                    type="text"
                    value={patientAbha}
                    onChange={(e) => setPatientAbha(e.target.value)}
                    placeholder="91-XXXX-XXXX"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Diagnostic Item / Package Description</label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value as any)}
                    className="w-full px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="Health Package">Health Package</option>
                    <option value="Diagnostic Test">Individual Test</option>
                    <option value="Home Phlebotomy Fee">Home Pickup</option>
                    <option value="Special Container">Special Container</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Item Fee (₹)</label>
                  <input
                    type="number"
                    value={itemPrice}
                    onChange={(e) => setItemPrice(Number(e.target.value))}
                    className="w-full px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Discount (₹)</label>
                  <input
                    type="number"
                    value={discountVal}
                    onChange={(e) => setDiscountVal(Number(e.target.value))}
                    className="w-full px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="UPI">UPI (Instant QR / VPA)</option>
                    <option value="Credit / Debit Card">Credit / Debit Card</option>
                    <option value="Cash">Cash at Counter</option>
                    <option value="Insurance / TPA Coverage">Insurance / TPA Pre-Auth</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Payment Status</label>
                  <select
                    value={paymentStatus}
                    onChange={(e) => setPaymentStatus(e.target.value as any)}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending Collection</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex justify-between items-center">
                <span>Net Payable (with 5% GST):</span>
                <strong className="text-base font-black">
                  ₹{Number((itemPrice - discountVal + (itemPrice - discountVal) * 0.05).toFixed(2))}
                </strong>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewInvoiceOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs cursor-pointer"
                >
                  Generate Tax Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
