import React, { useState } from 'react';
import { 
  ClinicInvoice, 
  ClinicBranch, 
  ClinicPatient, 
  ClinicDoctor, 
  ClinicInvoiceItem 
} from '../../types/clinic';
import { 
  Receipt, 
  Search, 
  Plus, 
  Filter, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  AlertCircle, 
  Eye, 
  Printer, 
  CreditCard, 
  DollarSign, 
  Trash2, 
  X, 
  Building, 
  User, 
  Calendar,
  Download,
  IndianRupee,
  FileText
} from 'lucide-react';

interface ClinicBillingManagerProps {
  invoices: ClinicInvoice[];
  branches: ClinicBranch[];
  patients: ClinicPatient[];
  doctors: ClinicDoctor[];
  activeBranchFilter: string;
  autoOpenCreateModal?: boolean;
  onAddInvoice: (invoice: ClinicInvoice) => void;
  onUpdateInvoiceStatus: (invoiceId: string, status: 'Paid' | 'Unpaid' | 'Partially Paid' | 'Overdue', amountPaid?: number) => void;
}

export const ClinicBillingManager: React.FC<ClinicBillingManagerProps> = ({
  invoices,
  branches,
  patients,
  doctors,
  activeBranchFilter,
  autoOpenCreateModal = false,
  onAddInvoice,
  onUpdateInvoiceStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Paid' | 'Unpaid' | 'Partially Paid' | 'Overdue'>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<ClinicInvoice | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(autoOpenCreateModal);

  React.useEffect(() => {
    if (autoOpenCreateModal) {
      setIsCreateModalOpen(true);
    }
  }, [autoOpenCreateModal]);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [partialPaymentAmount, setPartialPaymentAmount] = useState<number>(0);

  // New Invoice Form State
  const [formPatientId, setFormPatientId] = useState('');
  const [formDoctorId, setFormDoctorId] = useState('');
  const [formBranchId, setFormBranchId] = useState(branches[0]?.id || 'b1');
  const [formAppointmentId, setFormAppointmentId] = useState('Walk-in / Direct Billing');
  const [formPaymentMethod, setFormPaymentMethod] = useState<'UPI' | 'Credit/Debit Card' | 'Cash' | 'Insurance Co-pay' | 'Bank Transfer'>('UPI');
  const [formItems, setFormItems] = useState<ClinicInvoiceItem[]>([
    { description: 'Specialist Consultation Fee', amount: 800, quantity: 1 }
  ]);
  const [formDiscount, setFormDiscount] = useState<number>(0);
  const [formTaxRate, setFormTaxRate] = useState<number>(5); // 5% GST
  const [formInitialPaid, setFormInitialPaid] = useState<number>(840);
  const [formNotes, setFormNotes] = useState('Standard outpatient consultation and service charges.');

  // Filter logic
  const filteredInvoices = invoices.filter(inv => {
    const matchesBranch = activeBranchFilter === 'all' || inv.branchId === activeBranchFilter;
    const matchesStatus = statusFilter === 'all' || inv.paymentStatus === statusFilter;
    const matchesSearch = inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inv.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inv.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBranch && matchesStatus && matchesSearch;
  });

  // Calculate Summary Metrics
  const branchInvoices = activeBranchFilter === 'all' ? invoices : invoices.filter(i => i.branchId === activeBranchFilter);
  const totalBilled = branchInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const totalPaid = branchInvoices.reduce((sum, inv) => sum + inv.amountPaid, 0);
  const totalOutstanding = branchInvoices.reduce((sum, inv) => sum + inv.balanceDue, 0);
  const paidCount = branchInvoices.filter(i => i.paymentStatus === 'Paid').length;
  const unpaidCount = branchInvoices.filter(i => i.paymentStatus === 'Unpaid').length;
  const partialCount = branchInvoices.filter(i => i.paymentStatus === 'Partially Paid').length;
  const overdueCount = branchInvoices.filter(i => i.paymentStatus === 'Overdue').length;

  // New item helpers
  const handleAddItem = () => {
    setFormItems([...formItems, { description: '', amount: 500, quantity: 1 }]);
  };

  const handleRemoveItem = (index: number) => {
    if (formItems.length === 1) return;
    setFormItems(formItems.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: keyof ClinicInvoiceItem, value: any) => {
    const updated = [...formItems];
    updated[index] = { ...updated[index], [field]: value };
    setFormItems(updated);
  };

  // Calculations for create form
  const formSubtotal = formItems.reduce((acc, it) => acc + (it.amount * it.quantity), 0);
  const formTax = Math.round(formSubtotal * (formTaxRate / 100));
  const formTotal = Math.max(0, formSubtotal + formTax - formDiscount);
  const formBalanceDue = Math.max(0, formTotal - formInitialPaid);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === formPatientId) || patients[0];
    const doc = doctors.find(d => d.id === formDoctorId) || doctors[0];
    const br = branches.find(b => b.id === formBranchId) || branches[0];

    let payStatus: 'Paid' | 'Unpaid' | 'Partially Paid' | 'Overdue' = 'Unpaid';
    if (formInitialPaid >= formTotal) {
      payStatus = 'Paid';
    } else if (formInitialPaid > 0) {
      payStatus = 'Partially Paid';
    }

    const newInvoice: ClinicInvoice = {
      id: `inv-${Date.now().toString().slice(-4)}`,
      invoiceNumber: `INV-2026-${String(invoices.length + 101).padStart(3, '0')}`,
      patientId: pat.id,
      patientName: pat.name,
      appointmentId: formAppointmentId || 'APT-DIRECT',
      doctorId: doc.id,
      doctorName: doc.name,
      branchId: br.id,
      branchName: br.name,
      issueDate: '2026-10-26',
      dueDate: '2026-11-02',
      items: formItems,
      subtotal: formSubtotal,
      tax: formTax,
      discount: formDiscount,
      totalAmount: formTotal,
      amountPaid: formInitialPaid,
      balanceDue: formBalanceDue,
      paymentStatus: payStatus,
      paymentMethod: formPaymentMethod,
      notes: formNotes
    };

    onAddInvoice(newInvoice);
    setIsCreateModalOpen(false);
  };

  const handleRecordPartial = () => {
    if (!selectedInvoice) return;
    const newPaid = Math.min(selectedInvoice.totalAmount, selectedInvoice.amountPaid + partialPaymentAmount);
    const newStatus = newPaid >= selectedInvoice.totalAmount ? 'Paid' : 'Partially Paid';
    onUpdateInvoiceStatus(selectedInvoice.id, newStatus, newPaid);
    setSelectedInvoice({
      ...selectedInvoice,
      amountPaid: newPaid,
      balanceDue: selectedInvoice.totalAmount - newPaid,
      paymentStatus: newStatus
    });
    setIsPaymentModalOpen(false);
  };

  const handleMarkAsFullPaid = (inv: ClinicInvoice) => {
    onUpdateInvoiceStatus(inv.id, 'Paid', inv.totalAmount);
    if (selectedInvoice && selectedInvoice.id === inv.id) {
      setSelectedInvoice({
        ...selectedInvoice,
        amountPaid: selectedInvoice.totalAmount,
        balanceDue: 0,
        paymentStatus: 'Paid'
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle className="w-3.5 h-3.5" /> Paid</span>;
      case 'Partially Paid':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200"><Clock className="w-3.5 h-3.5" /> Partial</span>;
      case 'Unpaid':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><AlertCircle className="w-3.5 h-3.5" /> Unpaid</span>;
      case 'Overdue':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200"><AlertTriangle className="w-3.5 h-3.5" /> Overdue</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1">
            <Receipt className="w-4 h-4" />
            Revenue & Outpatient Billing Module
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinic Invoices & Revenue</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage outpatient consultation fees, procedures, pharmacy items, invoices, and payment tracking across branches.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Direct Clinic Accounts (Excl. Super Admin Platform Fees)
          </div>
          <button
            onClick={() => {
              if (patients.length > 0 && !formPatientId) setFormPatientId(patients[0].id);
              if (doctors.length > 0 && !formDoctorId) setFormDoctorId(doctors[0].id);
              setIsCreateModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Generate Invoice
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Total Billed</span>
            <Receipt className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">₹{totalBilled.toLocaleString('en-IN')}</p>
          <span className="text-[11px] text-slate-500 font-medium">{branchInvoices.length} invoices generated</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Collected</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-bold text-emerald-600">₹{totalPaid.toLocaleString('en-IN')}</p>
          <span className="text-[11px] text-emerald-700 font-medium">{paidCount} fully settled</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Outstanding Due</span>
            <AlertCircle className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xl font-bold text-amber-600">₹{totalOutstanding.toLocaleString('en-IN')}</p>
          <span className="text-[11px] text-amber-700 font-medium">Pending collection</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Unpaid</span>
            <Clock className="w-4 h-4 text-slate-600" />
          </div>
          <p className="text-xl font-bold text-slate-800">{unpaidCount}</p>
          <span className="text-[11px] text-slate-500">Awaiting payment</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Partially Paid</span>
            <CreditCard className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-xl font-bold text-sky-600">{partialCount}</p>
          <span className="text-[11px] text-sky-700">Installments active</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Overdue</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-xl font-bold text-rose-600">{overdueCount}</p>
          <span className="text-[11px] text-rose-700">&gt; 7 days past due</span>
        </div>
      </div>

      {/* Directory & Controls */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Invoice #, Patient, or Doctor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Status:
            </span>
            {(['all', 'Paid', 'Partially Paid', 'Unpaid', 'Overdue'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-sky-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {st === 'all' ? 'All Invoices' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Invoice Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Invoice #</th>
                <th className="px-4 py-3.5">Patient Details</th>
                <th className="px-4 py-3.5">Doctor & Branch</th>
                <th className="px-4 py-3.5">Issue Date</th>
                <th className="px-4 py-3.5 text-right">Total Amount</th>
                <th className="px-4 py-3.5 text-right">Balance Due</th>
                <th className="px-4 py-3.5 text-center">Payment Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                    <Receipt className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    No clinic invoices found matching the selected filter.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <div className="font-semibold text-sky-600">{inv.invoiceNumber}</div>
                      <div className="text-xs text-slate-400">{inv.paymentMethod}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-slate-900">{inv.patientName}</div>
                      <div className="text-xs text-slate-500">ID: {inv.patientId}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-slate-800 font-medium">{inv.doctorName}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1">
                        <Building className="w-3 h-3 text-slate-400" />
                        {inv.branchName}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 text-xs whitespace-nowrap">
                      <div>Issued: {inv.issueDate}</div>
                      <div className="text-slate-400">Due: {inv.dueDate}</div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-slate-900 whitespace-nowrap">
                      ₹{inv.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {inv.balanceDue > 0 ? (
                        <span className="font-semibold text-rose-600">₹{inv.balanceDue.toLocaleString('en-IN')}</span>
                      ) : (
                        <span className="text-emerald-600 font-medium text-xs">Cleared</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      {getStatusBadge(inv.paymentStatus)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedInvoice(inv)}
                          title="View Invoice Details"
                          className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedInvoice(inv);
                            setIsPrintModalOpen(true);
                          }}
                          title="Print Invoice"
                          className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        {inv.paymentStatus !== 'Paid' && (
                          <button
                            onClick={() => handleMarkAsFullPaid(inv)}
                            title="Mark Full Paid (Demo)"
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-lg border border-emerald-200 transition-colors"
                          >
                            Mark Paid
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW / EDIT INVOICE MODAL */}
      {selectedInvoice && !isPrintModalOpen && !isPaymentModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-slate-900">{selectedInvoice.invoiceNumber}</span>
                  {getStatusBadge(selectedInvoice.paymentStatus)}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Issued on {selectedInvoice.issueDate} • Due on {selectedInvoice.dueDate} • {selectedInvoice.paymentMethod}
                </p>
              </div>
              <button 
                onClick={() => setSelectedInvoice(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4">
              {/* Patient & Doctor metadata */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-medium">Billed To (Patient):</span>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{selectedInvoice.patientName}</p>
                  <p className="text-slate-500">ID: {selectedInvoice.patientId}</p>
                  <p className="text-slate-500">Ref: {selectedInvoice.appointmentId}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Healthcare Provider:</span>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{selectedInvoice.doctorName}</p>
                  <p className="text-slate-500">{selectedInvoice.branchName}</p>
                  <p className="text-slate-500">Method: {selectedInvoice.paymentMethod}</p>
                </div>
              </div>

              {/* Items Breakdown Table */}
              <div>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Service Line Items</h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-2.5 text-left">Description</th>
                        <th className="px-3 py-2.5 text-center">Qty</th>
                        <th className="px-3 py-2.5 text-right">Unit Price</th>
                        <th className="px-4 py-2.5 text-right">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedInvoice.items.map((it, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-medium text-slate-800">{it.description}</td>
                          <td className="px-3 py-2.5 text-center text-slate-600">{it.quantity}</td>
                          <td className="px-3 py-2.5 text-right text-slate-600">₹{it.amount.toLocaleString('en-IN')}</td>
                          <td className="px-4 py-2.5 text-right font-medium text-slate-900">
                            ₹{(it.amount * it.quantity).toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Calculations summary */}
              <div className="flex justify-end">
                <div className="w-64 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span>₹{selectedInvoice.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Applicable Tax (GST):</span>
                    <span>₹{selectedInvoice.tax.toLocaleString('en-IN')}</span>
                  </div>
                  {selectedInvoice.discount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Discount Applied:</span>
                      <span>-₹{selectedInvoice.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total Bill:</span>
                    <span>₹{selectedInvoice.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Amount Paid:</span>
                    <span>₹{selectedInvoice.amountPaid.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-rose-600 font-bold border-t border-dashed border-slate-200 pt-1">
                    <span>Balance Due:</span>
                    <span>₹{selectedInvoice.balanceDue.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {selectedInvoice.notes && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                  <span className="font-semibold">Billing Notes:</span> {selectedInvoice.notes}
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setIsPrintModalOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print-Friendly View
              </button>

              <div className="flex items-center gap-2">
                {selectedInvoice.paymentStatus !== 'Paid' && (
                  <>
                    <button
                      onClick={() => {
                        setPartialPaymentAmount(selectedInvoice.balanceDue);
                        setIsPaymentModalOpen(true);
                      }}
                      className="px-3.5 py-2 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors"
                    >
                      Record Payment
                    </button>
                    <button
                      onClick={() => handleMarkAsFullPaid(selectedInvoice)}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-colors"
                    >
                      Mark Full Paid
                    </button>
                  </>
                )}
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RECORD PARTIAL PAYMENT MODAL */}
      {isPaymentModalOpen && selectedInvoice && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Record Outpatient Payment</h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter the amount collected for invoice {selectedInvoice.invoiceNumber}.
            </p>

            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex justify-between">
                <span>Current Balance Due:</span>
                <span className="font-bold text-rose-600">₹{selectedInvoice.balanceDue.toLocaleString('en-IN')}</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Amount to Credit (₹)</label>
                <div className="relative">
                  <IndianRupee className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    value={partialPaymentAmount}
                    onChange={(e) => setPartialPaymentAmount(Number(e.target.value))}
                    max={selectedInvoice.balanceDue}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleRecordPartial}
                  className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-xs"
                >
                  Confirm & Update Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRINT-FRIENDLY INVOICE MODAL */}
      {isPrintModalOpen && selectedInvoice && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl border border-slate-300">
            {/* Printable Paper Canvas */}
            <div className="border border-slate-200 p-6 rounded-2xl bg-white shadow-xs">
              {/* Header */}
              <div className="flex justify-between items-start border-b-2 border-slate-900 pb-5 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center text-white font-bold text-sm">
                      CP
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-900 tracking-tight">CarePlus Multi-Specialty Clinics</h2>
                      <p className="text-[11px] text-slate-500 font-medium">Govt License: CLN-2024-MH-8921 • NABH Accredited</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2 max-w-sm">
                    {selectedInvoice.branchName} • Emergency Care & Multi-Specialty Outpatient Services
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs uppercase font-bold tracking-wider text-sky-600">Official Clinic Receipt</span>
                  <div className="text-lg font-black text-slate-900 mt-1">{selectedInvoice.invoiceNumber}</div>
                  <div className="text-xs text-slate-500">Date: {selectedInvoice.issueDate}</div>
                </div>
              </div>

              {/* Patient & Doctor */}
              <div className="grid grid-cols-2 gap-6 text-xs mb-6">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Patient Information:</span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedInvoice.patientName}</p>
                  <p className="text-slate-600">Patient ID: {selectedInvoice.patientId}</p>
                  <p className="text-slate-600">Consultation Reference: {selectedInvoice.appointmentId}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Attending Consultant:</span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedInvoice.doctorName}</p>
                  <p className="text-slate-600">Location: {selectedInvoice.branchName}</p>
                  <p className="text-slate-600">Mode: {selectedInvoice.paymentMethod}</p>
                </div>
              </div>

              {/* Items table */}
              <table className="w-full text-xs mb-6 border border-slate-200">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="p-2.5 text-left border-b border-slate-200">Particulars / Service Description</th>
                    <th className="p-2.5 text-center border-b border-slate-200">Qty</th>
                    <th className="p-2.5 text-right border-b border-slate-200">Rate (₹)</th>
                    <th className="p-2.5 text-right border-b border-slate-200">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedInvoice.items.map((it, i) => (
                    <tr key={i}>
                      <td className="p-2.5 font-medium text-slate-800">{it.description}</td>
                      <td className="p-2.5 text-center text-slate-600">{it.quantity}</td>
                      <td className="p-2.5 text-right text-slate-600">{it.amount.toLocaleString('en-IN')}</td>
                      <td className="p-2.5 text-right font-bold text-slate-900">{(it.amount * it.quantity).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Total Summary */}
              <div className="flex justify-between items-start text-xs mb-8">
                <div className="text-[11px] text-slate-500 max-w-xs">
                  <p className="font-semibold text-slate-700 mb-1">Clinic Terms & Declaration:</p>
                  <p>1. Computer generated receipt, valid without clinic physical stamp.</p>
                  <p>2. Keep this invoice for health insurance claims and tax exemptions.</p>
                </div>
                <div className="w-56 space-y-1">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span>₹{selectedInvoice.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>GST (5%):</span>
                    <span>₹{selectedInvoice.tax.toLocaleString('en-IN')}</span>
                  </div>
                  {selectedInvoice.discount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Discount:</span>
                      <span>-₹{selectedInvoice.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-300">
                    <span>Total Billed:</span>
                    <span>₹{selectedInvoice.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-bold text-emerald-700">
                    <span>Amount Received:</span>
                    <span>₹{selectedInvoice.amountPaid.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-700 border-t border-dashed border-slate-200 pt-1">
                    <span>Balance Due:</span>
                    <span>₹{selectedInvoice.balanceDue.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Signature Line */}
              <div className="flex justify-between items-end pt-6 border-t border-slate-200 text-[11px] text-slate-500">
                <div>
                  Payment Status:{' '}
                  <span className="font-bold text-slate-900 uppercase">{selectedInvoice.paymentStatus}</span>
                </div>
                <div className="text-right">
                  <div className="w-40 border-b border-slate-400 mb-1"></div>
                  <span>Authorized Clinic Cashier / Officer</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-5 mt-4 border-t border-slate-200">
              <span className="text-xs text-slate-500 italic">Press Print or Save to export PDF</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPrintModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => alert(`Simulated: Printing official receipt ${selectedInvoice.invoiceNumber}`)}
                  className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print Receipt / Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CREATE INVOICE MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Generate Outpatient Invoice</h3>
                <p className="text-xs text-slate-500">Create a direct clinic bill for consultation, procedure, or diagnostic charges.</p>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="py-4 space-y-4">
              {/* Select Patient & Branch */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Select Patient *</label>
                  <select
                    value={formPatientId}
                    onChange={(e) => setFormPatientId(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.id}) - {p.phone}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Attending Doctor *</label>
                  <select
                    value={formDoctorId}
                    onChange={(e) => {
                      setFormDoctorId(e.target.value);
                      const doc = doctors.find(d => d.id === e.target.value);
                      if (doc && formItems.length > 0) {
                        const updated = [...formItems];
                        updated[0] = { ...updated[0], amount: doc.consultationFee };
                        setFormItems(updated);
                      }
                    }}
                    required
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.specialty}) - ₹{d.consultationFee}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Clinic Branch *</label>
                  <select
                    value={formBranchId}
                    onChange={(e) => setFormBranchId(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Appointment Reference</label>
                  <input
                    type="text"
                    value={formAppointmentId}
                    onChange={(e) => setFormAppointmentId(e.target.value)}
                    placeholder="e.g. APT-8012 or Walk-in"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              {/* Service Line Items */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Service Line Items
                  </label>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="flex items-center gap-1 text-xs text-sky-600 font-semibold hover:text-sky-700"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Item
                  </button>
                </div>

                <div className="space-y-2">
                  {formItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <input
                        type="text"
                        placeholder="Service name (e.g. ECG Test, Dressing, Consultation)"
                        value={item.description}
                        onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                        required
                        className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500"
                      />
                      <div className="w-20">
                        <input
                          type="number"
                          placeholder="Qty"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 1)}
                          required
                          className="w-full px-2 py-1.5 text-xs text-center bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                      <div className="w-28 relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">₹</span>
                        <input
                          type="number"
                          placeholder="Price"
                          min="0"
                          value={item.amount}
                          onChange={(e) => handleItemChange(index, 'amount', parseInt(e.target.value) || 0)}
                          required
                          className="w-full pl-6 pr-2 py-1.5 text-xs text-right bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                      {formItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(index)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial calculations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Discount (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={formDiscount}
                    onChange={(e) => setFormDiscount(Number(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">GST Tax (%)</label>
                  <select
                    value={formTaxRate}
                    onChange={(e) => setFormTaxRate(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    <option value={0}>0% (Tax Exempt)</option>
                    <option value={5}>5% (Standard Medical GST)</option>
                    <option value={12}>12% (Devices & Consumables)</option>
                    <option value={18}>18% (Aesthetic Services)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Payment Method</label>
                  <select
                    value={formPaymentMethod}
                    onChange={(e) => setFormPaymentMethod(e.target.value as any)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    <option value="UPI">UPI (GooglePay / PhonePe / Paytm)</option>
                    <option value="Credit/Debit Card">Credit/Debit Card POS</option>
                    <option value="Cash">Cash at Counter</option>
                    <option value="Insurance Co-pay">Insurance Co-pay</option>
                    <option value="Bank Transfer">Bank Transfer / NEFT</option>
                  </select>
                </div>
              </div>

              {/* Real-time total calculation box */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Items Subtotal:</span>
                  <span className="font-semibold text-slate-900">₹{formSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Applicable Tax ({formTaxRate}%):</span>
                  <span>+₹{formTax.toLocaleString('en-IN')}</span>
                </div>
                {formDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount:</span>
                    <span>-₹{formDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
                  <span>Calculated Invoice Total:</span>
                  <span>₹{formTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dashed border-slate-200">
                  <span className="font-medium text-slate-700">Amount Paid Upfront (₹):</span>
                  <input
                    type="number"
                    min="0"
                    max={formTotal}
                    value={formInitialPaid}
                    onChange={(e) => setFormInitialPaid(Number(e.target.value) || 0)}
                    className="w-32 px-2.5 py-1 text-right text-xs font-bold border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div className="flex justify-between font-bold text-rose-600">
                  <span>Remaining Balance Due:</span>
                  <span>₹{formBalanceDue.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Instructions</label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-xs transition-colors"
                >
                  Generate & Save Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
