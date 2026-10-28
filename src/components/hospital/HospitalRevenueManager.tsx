import React, { useState, useMemo } from 'react';
import {
  HospitalInvoice,
  HospitalInvoiceItem,
  HospitalProfile
} from '../../mock/hospitalMockData';
import { INITIAL_PATIENT_USERS } from '../../mock/mockData';
import { usePlatform } from '../../context/PlatformContext';
import {
  Receipt,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  AlertCircle,
  Eye,
  Printer,
  CreditCard,
  Building,
  User,
  Calendar,
  Download,
  IndianRupee,
  FileText,
  ShieldCheck,
  TrendingUp,
  Percent,
  X,
  PlusCircle,
  Trash2,
  ArrowRight,
  Sparkles,
  Check
} from 'lucide-react';

interface HospitalRevenueManagerProps {
  invoices: HospitalInvoice[];
  hospitalProfile: HospitalProfile;
  onAddInvoice: (invoice: HospitalInvoice) => void;
  onUpdateInvoiceStatus: (
    invoiceId: string,
    status: HospitalInvoice['paymentStatus'],
    amountPaid?: number,
    notes?: string
  ) => void;
}

export const HospitalRevenueManager: React.FC<HospitalRevenueManagerProps> = ({
  invoices,
  hospitalProfile,
  onAddInvoice,
  onUpdateInvoiceStatus
}) => {
  const { showToast } = usePlatform();

  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [encounterFilter, setEncounterFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentMethodFilter, setPaymentMethodFilter] = useState<string>('all');

  // Active Modals
  const [activeInvoice, setActiveInvoice] = useState<HospitalInvoice | null>(null);
  const [settlingInvoice, setSettlingInvoice] = useState<HospitalInvoice | null>(null);
  const [settleAmount, setSettleAmount] = useState<number>(0);
  const [settleMethod, setSettleMethod] = useState<'UPI' | 'Credit/Debit Card' | 'Cash' | 'TPA / Cashless Health Insurance'>('UPI');
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);

  // New Invoice Form State
  const [newPatientId, setNewPatientId] = useState<string>(INITIAL_PATIENT_USERS[0]?.id || 'pat-101');
  const [newPatientName, setNewPatientName] = useState<string>(INITIAL_PATIENT_USERS[0]?.name || 'Arjun Sharma');
  const [newPatientPhone, setNewPatientPhone] = useState<string>(INITIAL_PATIENT_USERS[0]?.phone || '+91 98765 43210');
  const [newPatientAbha, setNewPatientAbha] = useState<string>(INITIAL_PATIENT_USERS[0]?.abhaId || '91-8849-2011-4029');
  const [newDepartment, setNewDepartment] = useState<HospitalInvoice['department']>('Cardiology');
  const [newDoctorName, setNewDoctorName] = useState<string>('Dr. Priya Sharma');
  const [newEncounterType, setNewEncounterType] = useState<HospitalInvoice['encounterType']>('Inpatient (IPD) Admission');
  const [newWardBed, setNewWardBed] = useState<string>('Deluxe Ward 402');
  const [newAdmissionDate, setNewAdmissionDate] = useState<string>('24 Oct 2026');
  const [newDischargeDate, setNewDischargeDate] = useState<string>('26 Oct 2026');
  const [newPaymentMethod, setNewPaymentMethod] = useState<HospitalInvoice['paymentMethod']>('TPA / Cashless Health Insurance');
  const [newPaymentStatus, setNewPaymentStatus] = useState<HospitalInvoice['paymentStatus']>('Paid');
  const [newInsuranceProvider, setNewInsuranceProvider] = useState<string>('Star Health Allied Insurance');
  const [newClaimId, setNewClaimId] = useState<string>('SH-CLM-99401');

  // Form line items
  const [newItems, setNewItems] = useState<HospitalInvoiceItem[]>([
    {
      id: 'item-1',
      category: 'Bed & Room Charges',
      description: 'Deluxe Patient Room (2 days @ ₹8,500)',
      quantity: 2,
      unitPrice: 8500,
      totalPrice: 17000
    },
    {
      id: 'item-2',
      category: 'Doctor Rounds & Consultations',
      description: 'Sr. Consultant Rounds & Clinical Reviews',
      quantity: 2,
      unitPrice: 3500,
      totalPrice: 7000
    }
  ]);
  const [newDiscount, setNewDiscount] = useState<number>(0);

  // When patient selection changes in new invoice modal
  const handlePatientSelectChange = (patId: string) => {
    setNewPatientId(patId);
    const pat = INITIAL_PATIENT_USERS.find(p => p.id === patId);
    if (pat) {
      setNewPatientName(pat.name);
      setNewPatientPhone(pat.phone);
      setNewPatientAbha(pat.abhaId || '');
    }
  };

  const handleAddItem = () => {
    const newItem: HospitalInvoiceItem = {
      id: `item-${Date.now()}`,
      category: 'Surgical & Procedure Fee',
      description: 'Procedure / Diagnostic Service',
      quantity: 1,
      unitPrice: 10000,
      totalPrice: 10000
    };
    setNewItems([...newItems, newItem]);
  };

  const handleRemoveItem = (index: number) => {
    if (newItems.length <= 1) return;
    setNewItems(newItems.filter((_, i) => i !== index));
  };

  const handleItemFieldChange = (index: number, field: keyof HospitalInvoiceItem, value: any) => {
    const updated = [...newItems];
    const it = { ...updated[index], [field]: value };
    if (field === 'quantity' || field === 'unitPrice') {
      it.totalPrice = Number(it.quantity || 1) * Number(it.unitPrice || 0);
    }
    updated[index] = it;
    setNewItems(updated);
  };

  const calculatedSubtotal = useMemo(() => {
    return newItems.reduce((acc, it) => acc + (it.totalPrice || 0), 0);
  }, [newItems]);

  const calculatedTotal = useMemo(() => {
    return Math.max(0, calculatedSubtotal - newDiscount);
  }, [calculatedSubtotal, newDiscount]);

  // Executive KPI Calculations
  const metrics = useMemo(() => {
    const totalBilled = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
    const totalRealized = invoices.reduce((acc, inv) => acc + inv.amountPaid, 0);
    const totalPendingInsurance = invoices
      .filter(inv => inv.paymentStatus === 'Pending Insurance Claim')
      .reduce((acc, inv) => acc + inv.balanceDue, 0);
    const totalPatientDue = invoices
      .filter(inv => inv.paymentStatus === 'Partially Paid' || inv.paymentStatus === 'Overdue')
      .reduce((acc, inv) => acc + inv.balanceDue, 0);

    const paidCount = invoices.filter(i => i.paymentStatus === 'Paid').length;
    const partialCount = invoices.filter(i => i.paymentStatus === 'Partially Paid').length;
    const pendingInsuranceCount = invoices.filter(i => i.paymentStatus === 'Pending Insurance Claim').length;
    const realizationRate = totalBilled > 0 ? (totalRealized / totalBilled) * 100 : 0;

    // Departmental revenue breakdown
    const deptMap: Record<string, { total: number; count: number }> = {};
    invoices.forEach(inv => {
      if (!deptMap[inv.department]) {
        deptMap[inv.department] = { total: 0, count: 0 };
      }
      deptMap[inv.department].total += inv.totalAmount;
      deptMap[inv.department].count += 1;
    });

    const deptBreakdown = Object.entries(deptMap).map(([dept, data]) => ({
      dept,
      total: data.total,
      count: data.count,
      percentage: totalBilled > 0 ? (data.total / totalBilled) * 100 : 0
    })).sort((a, b) => b.total - a.total);

    // Payer channel breakdown
    const payerMap: Record<string, number> = {};
    invoices.forEach(inv => {
      payerMap[inv.paymentMethod] = (payerMap[inv.paymentMethod] || 0) + inv.totalAmount;
    });

    const payerBreakdown = Object.entries(payerMap).map(([method, amount]) => ({
      method,
      amount,
      percentage: totalBilled > 0 ? (amount / totalBilled) * 100 : 0
    })).sort((a, b) => b.amount - a.amount);

    return {
      totalBilled,
      totalRealized,
      totalPendingInsurance,
      totalPatientDue,
      realizationRate,
      paidCount,
      partialCount,
      pendingInsuranceCount,
      deptBreakdown,
      payerBreakdown
    };
  }, [invoices]);

  // Filtered invoices
  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesSearch =
        inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (inv.insuranceDetails?.claimId && inv.insuranceDetails.claimId.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesDept = departmentFilter === 'all' || inv.department === departmentFilter;
      const matchesEncounter = encounterFilter === 'all' || inv.encounterType === encounterFilter;
      const matchesStatus = statusFilter === 'all' || inv.paymentStatus === statusFilter;
      const matchesMethod = paymentMethodFilter === 'all' || inv.paymentMethod === paymentMethodFilter;

      return matchesSearch && matchesDept && matchesEncounter && matchesStatus && matchesMethod;
    });
  }, [invoices, searchQuery, departmentFilter, encounterFilter, statusFilter, paymentMethodFilter]);

  // Submit new invoice
  const handleCreateInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newInvoice: HospitalInvoice = {
      id: `hosp-inv-${Math.floor(1000 + Math.random() * 9000)}`,
      invoiceNumber: `APL-2026-${Math.floor(8000 + Math.random() * 1999)}`,
      patientId: newPatientId,
      patientName: newPatientName,
      patientPhone: newPatientPhone,
      patientAbhaId: newPatientAbha,
      encounterType: newEncounterType,
      department: newDepartment,
      doctorName: newDoctorName,
      admissionDate: newAdmissionDate,
      dischargeDate: newDischargeDate,
      wardBed: newWardBed,
      items: newItems,
      subtotal: calculatedSubtotal,
      tax: 0,
      discount: newDiscount,
      totalAmount: calculatedTotal,
      amountPaid: newPaymentStatus === 'Paid' ? calculatedTotal : newPaymentStatus === 'Partially Paid' ? Math.round(calculatedTotal * 0.6) : 0,
      balanceDue: newPaymentStatus === 'Paid' ? 0 : newPaymentStatus === 'Partially Paid' ? Math.round(calculatedTotal * 0.4) : calculatedTotal,
      paymentStatus: newPaymentStatus,
      paymentMethod: newPaymentMethod,
      insuranceDetails: newPaymentMethod === 'TPA / Cashless Health Insurance' ? {
        provider: newInsuranceProvider,
        policyNumber: 'POL-ACTIVE-2026',
        claimId: newClaimId,
        claimStatus: newPaymentStatus === 'Paid' ? 'Approved & Settled' : 'Pre-Auth Approved',
        approvedAmount: calculatedTotal,
        coPayAmount: 0
      } : undefined,
      billingDate: '28 Oct 2026',
      notes: `Official hospital bill raised by ${hospitalProfile.staffName}.`
    };

    onAddInvoice(newInvoice);
    setIsNewInvoiceOpen(false);
    showToast('success', 'Hospital Bill Generated', `Invoice ${newInvoice.invoiceNumber} for ₹${newInvoice.totalAmount.toLocaleString('en-IN')} created.`);
  };

  // Submit payment settlement
  const handleSettleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settlingInvoice) return;

    const newAmountPaid = settlingInvoice.amountPaid + settleAmount;
    const isFullyPaid = newAmountPaid >= settlingInvoice.totalAmount;
    const newStatus: HospitalInvoice['paymentStatus'] = isFullyPaid ? 'Paid' : 'Partially Paid';

    onUpdateInvoiceStatus(
      settlingInvoice.id,
      newStatus,
      newAmountPaid,
      `Payment of ₹${settleAmount.toLocaleString('en-IN')} received via ${settleMethod}.`
    );

    setSettlingInvoice(null);
    showToast('success', 'Payment Recorded', `₹${settleAmount.toLocaleString('en-IN')} collected for ${settlingInvoice.invoiceNumber}.`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Top Financial Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Hospital Financial Performance & Revenue Management
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                NABH Audited Realization
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Hospital Invoicing & Revenue Analytics
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Comprehensive real-time tracking of Inpatient (IPD), ICU, Cath Lab, Emergency, and TPA Insurance Cashless billing at {hospitalProfile.name}.
            </p>
          </div>

          <button
            onClick={() => setIsNewInvoiceOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 cursor-pointer flex items-center gap-2 self-start lg:self-auto transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Generate Hospital Bill</span>
          </button>
        </div>

        {/* 5 Executive KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 mt-5">
          {/* Gross Billed Revenue */}
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Gross Billed Revenue
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                ₹{(metrics.totalBilled / 100000).toFixed(2)}L
              </span>
            </div>
            <span className="text-[10px] text-slate-500 block font-medium">
              {invoices.length} Patient Encounters
            </span>
          </div>

          {/* Realized Revenue */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
              Realized Collections
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-emerald-950 font-mono">
                ₹{(metrics.totalRealized / 100000).toFixed(2)}L
              </span>
            </div>
            <span className="text-[10px] text-emerald-700 font-semibold block flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              {metrics.realizationRate.toFixed(1)}% Realization Rate
            </span>
          </div>

          {/* Pending TPA / Insurance */}
          <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block">
              Pending Insurance (TPA)
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-sky-950 font-mono">
                ₹{(metrics.totalPendingInsurance / 100000).toFixed(2)}L
              </span>
            </div>
            <span className="text-[10px] text-sky-700 font-semibold block">
              {metrics.pendingInsuranceCount} Claim Pre-Auths Active
            </span>
          </div>

          {/* Patient Out-of-Pocket Due */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
              Patient Out-of-Pocket Due
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-amber-950 font-mono">
                ₹{(metrics.totalPatientDue).toLocaleString('en-IN')}
              </span>
            </div>
            <span className="text-[10px] text-amber-700 font-semibold block">
              {metrics.partialCount} Split/Co-pay Balances
            </span>
          </div>

          {/* Average Bed/IPD Realization */}
          <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200/80 space-y-1 col-span-2 lg:col-span-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 block">
              Avg. Encounter Realization
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-purple-950 font-mono">
                ₹{Math.round(metrics.totalBilled / (invoices.length || 1)).toLocaleString('en-IN')}
              </span>
            </div>
            <span className="text-[10px] text-purple-700 font-semibold block">
              High-Acuity Surgical Mix
            </span>
          </div>
        </div>
      </div>

      {/* DEPARTMENTAL REVENUE & PAYER MIX INSIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-sky-600" />
                Departmental Revenue Contribution
              </h3>
              <p className="text-xs text-slate-500">Gross revenue generated across specialty departments</p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-700">
              Total: ₹{(metrics.totalBilled / 100000).toFixed(2)} Lakhs
            </span>
          </div>

          <div className="space-y-3">
            {metrics.deptBreakdown.map(d => (
              <div key={d.dept} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    {d.dept}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 font-medium">{d.count} patients</span>
                    <span className="font-mono font-bold text-slate-900">
                      ₹{d.total.toLocaleString('en-IN')}
                    </span>
                    <span className="font-bold text-sky-700 w-12 text-right">
                      {d.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 transition-all duration-500"
                    style={{ width: `${Math.max(5, d.percentage)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payer Mix / Reimbursement Channels */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              Payer Channel Distribution
            </h3>
            <p className="text-xs text-slate-500">Breakdown of insurance, PM-JAY &amp; self-pay</p>
          </div>

          <div className="space-y-3">
            {metrics.payerBreakdown.map(p => (
              <div key={p.method} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span className="truncate max-w-[170px]">{p.method}</span>
                  <span className="font-mono text-emerald-700">₹{(p.amount / 1000).toFixed(0)}k</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Share of Total</span>
                  <span className="font-semibold text-slate-700">{p.percentage.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* INVOICES & FINANCIAL LEDGER TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        
        {/* Table Header and Filters */}
        <div className="p-5 sm:p-6 border-b border-slate-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Hospital Billing Ledger &amp; Invoices</h3>
              <p className="text-xs text-slate-500">
                Detailed billing records with itemized procedures, TPA claim pre-auths, and discharge settlements
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">
                Showing <strong>{filteredInvoices.length}</strong> of {invoices.length} invoices
              </span>
            </div>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient, invoice, claim ID..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            {/* Department Filter */}
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
            >
              <option value="all">All Departments</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Critical Care">Critical Care / ICU</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="General Surgery">General Surgery</option>
              <option value="Neurology">Neurology</option>
              <option value="Oncology">Oncology</option>
              <option value="Emergency & Trauma">Emergency &amp; Trauma</option>
              <option value="Pediatrics">Pediatrics</option>
            </select>

            {/* Encounter Filter */}
            <select
              value={encounterFilter}
              onChange={(e) => setEncounterFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
            >
              <option value="all">All Encounter Types</option>
              <option value="Inpatient (IPD) Admission">Inpatient (IPD) Admission</option>
              <option value="ICU Critical Care">ICU Critical Care</option>
              <option value="Day Surgery / Cath Lab">Day Surgery / Cath Lab</option>
              <option value="Emergency & Trauma">Emergency &amp; Trauma</option>
              <option value="Outpatient (OPD)">Outpatient (OPD)</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
            >
              <option value="all">All Payment Statuses</option>
              <option value="Paid">Paid (Full)</option>
              <option value="Partially Paid">Partially Paid</option>
              <option value="Pending Insurance Claim">Pending Insurance Claim</option>
              <option value="Overdue">Overdue</option>
            </select>

            {/* Payment Method Filter */}
            <select
              value={paymentMethodFilter}
              onChange={(e) => setPaymentMethodFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
            >
              <option value="all">All Payment Channels</option>
              <option value="TPA / Cashless Health Insurance">TPA / Cashless Insurance</option>
              <option value="Ayushman Bharat (PM-JAY)">Ayushman Bharat (PM-JAY)</option>
              <option value="UPI">UPI Digital</option>
              <option value="Credit/Debit Card">Credit/Debit Card</option>
              <option value="Cash">Cash Counter</option>
              <option value="Corporate Cashless">Corporate Cashless</option>
            </select>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/75 border-b border-slate-200/80 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4 font-bold">Invoice &amp; Date</th>
                <th className="py-3.5 px-4 font-bold">Patient &amp; UHID</th>
                <th className="py-3.5 px-4 font-bold">Department &amp; Doctor</th>
                <th className="py-3.5 px-4 font-bold">Encounter &amp; Bed</th>
                <th className="py-3.5 px-4 font-bold">Total Bill</th>
                <th className="py-3.5 px-4 font-bold">Paid / Due</th>
                <th className="py-3.5 px-4 font-bold">Payer Channel</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-slate-400 text-xs">
                    No hospital invoices match the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-50/60 transition-colors">
                    
                    {/* Invoice ID & Date */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-sky-700">{inv.invoiceNumber}</span>
                      <p className="text-[11px] text-slate-500 mt-0.5">{inv.billingDate}</p>
                    </td>

                    {/* Patient & UHID */}
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900">{inv.patientName}</p>
                      {inv.patientAbhaId && (
                        <p className="text-[10px] text-slate-400 font-mono">{inv.patientAbhaId}</p>
                      )}
                    </td>

                    {/* Department & Doctor */}
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-800">{inv.department}</span>
                      <p className="text-[11px] text-slate-500">{inv.doctorName}</p>
                    </td>

                    {/* Encounter & Bed */}
                    <td className="py-3.5 px-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {inv.encounterType}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1">{inv.wardBed}</p>
                    </td>

                    {/* Total Bill */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900 text-sm">
                      ₹{inv.totalAmount.toLocaleString('en-IN')}
                    </td>

                    {/* Paid / Due */}
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-xs text-emerald-700 font-semibold">
                        ₹{inv.amountPaid.toLocaleString('en-IN')}
                      </div>
                      {inv.balanceDue > 0 ? (
                        <div className="font-mono text-[10px] text-amber-700 font-bold">
                          Due: ₹{inv.balanceDue.toLocaleString('en-IN')}
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400">Nil Due</span>
                      )}
                    </td>

                    {/* Payer Channel */}
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] font-semibold text-slate-800 block truncate max-w-[140px]">
                        {inv.paymentMethod}
                      </span>
                      {inv.insuranceDetails?.claimId && (
                        <span className="text-[9px] font-mono text-sky-700 font-bold block mt-0.5">
                          Claim: {inv.insuranceDetails.claimId}
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        inv.paymentStatus === 'Paid'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : inv.paymentStatus === 'Pending Insurance Claim'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : inv.paymentStatus === 'Partially Paid'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {inv.paymentStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActiveInvoice(inv)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                          title="View Tax Invoice"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {inv.balanceDue > 0 && (
                          <button
                            onClick={() => {
                              setSettlingInvoice(inv);
                              setSettleAmount(inv.balanceDue);
                            }}
                            className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold cursor-pointer"
                            title="Collect / Settle Balance"
                          >
                            Settle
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

      {/* MODAL 1: VIEW DETAILED TAX INVOICE */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in zoom-in-95 space-y-6">
            
            {/* Invoice Top Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Official Hospital Tax Invoice
                  </span>
                </div>
                <h2 className="text-lg font-black text-slate-900">{hospitalProfile.name}</h2>
                <p className="text-xs text-slate-500">{hospitalProfile.address}</p>
                <p className="text-[10px] text-slate-400 font-mono">NABH Reg: {hospitalProfile.regNumber} &bull; GSTIN: 07AAAAP1209M1ZR</p>
              </div>

              <div className="text-right">
                <span className="font-mono font-bold text-sm text-sky-700 block">{activeInvoice.invoiceNumber}</span>
                <span className="text-xs text-slate-500 block">Date: {activeInvoice.billingDate}</span>
                <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                  activeInvoice.paymentStatus === 'Paid'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {activeInvoice.paymentStatus}
                </span>
              </div>
            </div>

            {/* Patient & Encounter Details Grid */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Patient Name</span>
                <span className="font-bold text-slate-900">{activeInvoice.patientName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">ABHA ID / UHID</span>
                <span className="font-mono font-bold text-slate-800">{activeInvoice.patientAbhaId || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Department</span>
                <span className="font-bold text-slate-800">{activeInvoice.department}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Attending Consultant</span>
                <span className="font-bold text-slate-800">{activeInvoice.doctorName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Admission &bull; Discharge</span>
                <span className="font-medium text-slate-700">{activeInvoice.admissionDate} - {activeInvoice.dischargeDate}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Ward / Bed Category</span>
                <span className="font-bold text-slate-800">{activeInvoice.wardBed}</span>
              </div>
            </div>

            {/* Itemized Charges Table */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Itemized Clinical Tariff</h4>
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100/75 text-slate-500 uppercase text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Service / Item Description</th>
                      <th className="py-2.5 px-3 text-center">Category</th>
                      <th className="py-2.5 px-3 text-center">Qty</th>
                      <th className="py-2.5 px-3 text-right">Unit Price</th>
                      <th className="py-2.5 px-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeInvoice.items.map(it => (
                      <tr key={it.id}>
                        <td className="py-2 px-3 font-medium text-slate-900">{it.description}</td>
                        <td className="py-2 px-3 text-center text-[10px] text-slate-500">{it.category}</td>
                        <td className="py-2 px-3 text-center font-mono">{it.quantity}</td>
                        <td className="py-2 px-3 text-right font-mono text-slate-600">₹{it.unitPrice.toLocaleString('en-IN')}</td>
                        <td className="py-2 px-3 text-right font-mono font-bold text-slate-900">₹{it.totalPrice.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Financial Summary & Insurance Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {activeInvoice.insuranceDetails ? (
                <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 text-xs space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-sky-800 block">TPA / Cashless Health Insurance Details</span>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Provider:</span>
                    <span className="font-bold text-slate-900">{activeInvoice.insuranceDetails.provider}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-500">Claim ID:</span>
                    <span className="font-bold text-sky-800">{activeInvoice.insuranceDetails.claimId}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-500">Approved Amount:</span>
                    <span className="font-bold text-emerald-700">₹{activeInvoice.insuranceDetails.approvedAmount.toLocaleString('en-IN')}</span>
                  </div>
                  {activeInvoice.insuranceDetails.coPayAmount > 0 && (
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-500">Patient Co-Pay:</span>
                      <span className="font-bold text-amber-700">₹{activeInvoice.insuranceDetails.coPayAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Payment Information</span>
                  <p className="font-bold text-slate-800">{activeInvoice.paymentMethod}</p>
                  <p className="text-[11px] text-slate-500">{activeInvoice.notes || 'Full settlement completed.'}</p>
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span>₹{activeInvoice.subtotal.toLocaleString('en-IN')}</span>
                </div>
                {activeInvoice.discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount:</span>
                    <span>-₹{activeInvoice.discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
                  <span>Total Bill:</span>
                  <span>₹{activeInvoice.totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Amount Paid:</span>
                  <span>₹{activeInvoice.amountPaid.toLocaleString('en-IN')}</span>
                </div>
                {activeInvoice.balanceDue > 0 && (
                  <div className="flex justify-between text-amber-700 font-bold pt-1 border-t border-slate-200">
                    <span>Balance Due:</span>
                    <span>₹{activeInvoice.balanceDue.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Bill</span>
              </button>

              <button
                onClick={() => setActiveInvoice(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: GENERATE NEW HOSPITAL BILL */}
      {isNewInvoiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-7 animate-in zoom-in-95 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">Generate Inpatient / OPD Hospital Bill</h3>
                  <p className="text-xs text-slate-500">Record a new patient encounter with itemized tariff items</p>
                </div>
              </div>
              <button
                onClick={() => setIsNewInvoiceOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoiceSubmit} className="space-y-4 text-xs">
              
              {/* Patient Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Select Patient</label>
                  <select
                    value={newPatientId}
                    onChange={(e) => handlePatientSelectChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {INITIAL_PATIENT_USERS.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ABHA ID / UHID</label>
                  <input
                    type="text"
                    value={newPatientAbha}
                    onChange={(e) => setNewPatientAbha(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-slate-900"
                  />
                </div>
              </div>

              {/* Department & Doctor */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
                  <select
                    value={newDepartment}
                    onChange={(e) => setNewDepartment(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Critical Care">Critical Care / ICU</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="General Surgery">General Surgery</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Emergency & Trauma">Emergency &amp; Trauma</option>
                    <option value="Pediatrics">Pediatrics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Attending Physician</label>
                  <input
                    type="text"
                    value={newDoctorName}
                    onChange={(e) => setNewDoctorName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Encounter Type</label>
                  <select
                    value={newEncounterType}
                    onChange={(e) => setNewEncounterType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    <option value="Inpatient (IPD) Admission">Inpatient (IPD) Admission</option>
                    <option value="ICU Critical Care">ICU Critical Care</option>
                    <option value="Day Surgery / Cath Lab">Day Surgery / Cath Lab</option>
                    <option value="Emergency & Trauma">Emergency &amp; Trauma</option>
                    <option value="Outpatient (OPD)">Outpatient (OPD)</option>
                  </select>
                </div>
              </div>

              {/* Ward, Admission, Discharge */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ward / Bed Number</label>
                  <input
                    type="text"
                    value={newWardBed}
                    onChange={(e) => setNewWardBed(e.target.value)}
                    placeholder="e.g. Ward 402 or ICU-04"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Admission Date</label>
                  <input
                    type="text"
                    value={newAdmissionDate}
                    onChange={(e) => setNewAdmissionDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Discharge Date</label>
                  <input
                    type="text"
                    value={newDischargeDate}
                    onChange={(e) => setNewDischargeDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  />
                </div>
              </div>

              {/* Dynamic Line Items */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Itemized Billing Charges ({newItems.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="text-xs text-sky-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Service / Item
                  </button>
                </div>

                <div className="space-y-2">
                  {newItems.map((item, idx) => (
                    <div key={item.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-2 items-center">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleItemFieldChange(idx, 'description', e.target.value)}
                        placeholder="Service / procedure description"
                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white text-slate-900"
                        required
                      />
                      <select
                        value={item.category}
                        onChange={(e) => handleItemFieldChange(idx, 'category', e.target.value)}
                        className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white text-slate-700"
                      >
                        <option value="Bed & Room Charges">Bed &amp; Room Charges</option>
                        <option value="Surgical & Procedure Fee">Surgical &amp; Procedure Fee</option>
                        <option value="Doctor Rounds & Consultations">Doctor Rounds</option>
                        <option value="Diagnostic & Imaging">Diagnostics &amp; Imaging</option>
                        <option value="Pharmacy & Consumables">Pharmacy &amp; Consumables</option>
                        <option value="Nursing & ICU Care">Nursing &amp; ICU Care</option>
                      </select>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) => handleItemFieldChange(idx, 'quantity', parseInt(e.target.value, 10) || 1)}
                          className="w-12 px-2 py-1.5 rounded-lg border border-slate-200 text-xs text-center bg-white font-mono"
                        />
                        <span className="text-slate-400">×</span>
                        <input
                          type="number"
                          min={0}
                          value={item.unitPrice}
                          onChange={(e) => handleItemFieldChange(idx, 'unitPrice', parseInt(e.target.value, 10) || 0)}
                          className="w-20 px-2 py-1.5 rounded-lg border border-slate-200 text-xs text-right bg-white font-mono"
                        />
                      </div>
                      <span className="w-20 text-right font-mono font-bold text-slate-900">
                        ₹{(item.totalPrice || 0).toLocaleString('en-IN')}
                      </span>
                      {newItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(idx)}
                          className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Payment Method</label>
                  <select
                    value={newPaymentMethod}
                    onChange={(e) => setNewPaymentMethod(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    <option value="TPA / Cashless Health Insurance">TPA / Cashless Health Insurance</option>
                    <option value="Ayushman Bharat (PM-JAY)">Ayushman Bharat (PM-JAY)</option>
                    <option value="UPI">UPI</option>
                    <option value="Credit/Debit Card">Credit/Debit Card</option>
                    <option value="Cash">Cash</option>
                    <option value="Corporate Cashless">Corporate Cashless</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Payment Status</label>
                  <select
                    value={newPaymentStatus}
                    onChange={(e) => setNewPaymentStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white font-bold"
                  >
                    <option value="Paid">Paid (Full Settlement)</option>
                    <option value="Partially Paid">Partially Paid (Advance)</option>
                    <option value="Pending Insurance Claim">Pending Insurance Claim</option>
                  </select>
                </div>
              </div>

              {/* Total Calculation Display */}
              <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center justify-between font-mono">
                <div>
                  <span className="text-xs text-sky-800 font-bold">Total Billable Amount:</span>
                  <span className="text-slate-500 text-[10px] block font-sans">Zero tax on inpatient medical tariff</span>
                </div>
                <span className="text-xl font-black text-sky-950">
                  ₹{calculatedTotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewInvoiceOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold cursor-pointer shadow-sm"
                >
                  Save &amp; Issue Bill
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: SETTLE BALANCE / COLLECT PAYMENT */}
      {settlingInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in zoom-in-95 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-900">Settle Balance &amp; Collect Payment</h3>
              <button
                onClick={() => setSettlingInvoice(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Patient:</span>
                <span className="font-bold text-slate-900">{settlingInvoice.patientName}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-400">Invoice:</span>
                <span className="font-bold text-sky-700">{settlingInvoice.invoiceNumber}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-400">Current Balance Due:</span>
                <span className="font-bold text-amber-700">₹{settlingInvoice.balanceDue.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <form onSubmit={handleSettleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Collection Amount (₹)</label>
                <input
                  type="number"
                  max={settlingInvoice.balanceDue}
                  min={1}
                  value={settleAmount}
                  onChange={(e) => setSettleAmount(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-base font-bold text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Payment Method</label>
                <select
                  value={settleMethod}
                  onChange={(e) => setSettleMethod(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                >
                  <option value="UPI">UPI Digital Payment</option>
                  <option value="Credit/Debit Card">Credit/Debit Card</option>
                  <option value="Cash">Cash at Hospital Cashier</option>
                  <option value="TPA / Cashless Health Insurance">Insurance Disbursal / Settlement</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSettlingInvoice(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  Confirm Settlement
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

