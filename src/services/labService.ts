import {
  LabOrder,
  LabParameterDefinition,
  LabPriority,
  SampleStatus,
  TestFlag,
  TestResultItem,
  SampleRejectionReason,
  LabDashboardStats,
  UploadedReportAttachment,
  LabUser,
  LabPackage,
  LabAppointment,
  LabDoctorReferral,
  LabInvoice
} from '../types/laboratory';
import {
  INITIAL_LAB_ORDERS,
  INITIAL_TEST_CATALOG,
  DEFAULT_LAB_USER,
  INITIAL_LAB_PACKAGES,
  INITIAL_LAB_APPOINTMENTS,
  INITIAL_DOCTOR_REFERRALS,
  INITIAL_LAB_INVOICES
} from '../mock/laboratoryMockData';

class LaboratoryService {
  private orders: LabOrder[] = [...INITIAL_LAB_ORDERS];
  private catalog: LabParameterDefinition[] = [...INITIAL_TEST_CATALOG];
  private packages: LabPackage[] = [...INITIAL_LAB_PACKAGES];
  private appointments: LabAppointment[] = [...INITIAL_LAB_APPOINTMENTS];
  private referrals: LabDoctorReferral[] = [...INITIAL_DOCTOR_REFERRALS];
  private invoices: LabInvoice[] = [...INITIAL_LAB_INVOICES];
  private currentUser: LabUser | null = null;
  private isUserAuthenticated: boolean = false;
  private listeners: Array<() => void> = [];

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  // --- STATS & KPI SUMMARY ---
  public getDashboardStats(): LabDashboardStats {
    const pendingSamples = this.orders.filter(
      (o) => o.status === 'ordered' || o.status === 'sample_collected'
    ).length;

    const inProgress = this.orders.filter(
      (o) => o.status === 'sample_received' || o.status === 'in_testing'
    ).length;

    const awaitingVerification = this.orders.filter(
      (o) => o.status === 'results_entered'
    ).length;

    const criticalAlerts = this.orders.filter(
      (o) =>
        (o.status === 'results_entered' || o.status === 'verified' || o.status === 'released') &&
        o.results.some((r) => r.flag === 'CRITICAL')
    ).length;

    const completedToday = this.orders.filter(
      (o) => o.status === 'released' || o.status === 'verified'
    ).length;

    return {
      pendingSamples,
      inProgress,
      awaitingVerification,
      criticalAlerts,
      completedToday,
      totalActive: this.orders.length
    };
  }

  // --- ORDER RETRIEVAL ---
  public getOrders(filters?: {
    search?: string;
    status?: SampleStatus | 'all';
    priority?: LabPriority | 'all';
    category?: string | 'all';
    sortBy?: 'date_desc' | 'date_asc' | 'priority' | 'patient';
  }): LabOrder[] {
    let list = [...this.orders];

    if (filters?.search) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.barcode.toLowerCase().includes(q) ||
          o.patientName.toLowerCase().includes(q) ||
          o.doctorName.toLowerCase().includes(q) ||
          o.testPanelNames.some((p) => p.toLowerCase().includes(q))
      );
    }

    if (filters?.status && filters.status !== 'all') {
      list = list.filter((o) => o.status === filters.status);
    }

    if (filters?.priority && filters.priority !== 'all') {
      list = list.filter((o) => o.priority === filters.priority);
    }

    if (filters?.category && filters.category !== 'all') {
      list = list.filter((o) =>
        o.testPanelNames.some((p) => p.toLowerCase().includes(filters.category!.toLowerCase()))
      );
    }

    // Sorting
    list.sort((a, b) => {
      // STAT priority always has precedence if priority sort or default
      if (filters?.sortBy === 'priority') {
        const score = (p: LabPriority) => (p === 'STAT' ? 3 : p === 'Urgent' ? 2 : 1);
        return score(b.priority) - score(a.priority);
      }
      if (filters?.sortBy === 'patient') {
        return a.patientName.localeCompare(b.patientName);
      }
      if (filters?.sortBy === 'date_asc') {
        return a.id.localeCompare(b.id);
      }
      // default: newest first (with STAT prioritization)
      if (a.priority === 'STAT' && b.priority !== 'STAT') return -1;
      if (b.priority === 'STAT' && a.priority !== 'STAT') return 1;
      return b.id.localeCompare(a.id);
    });

    return list;
  }

  public getOrderById(idOrBarcode: string): LabOrder | undefined {
    const q = idOrBarcode.trim().toLowerCase();
    return this.orders.find(
      (o) => o.id.toLowerCase() === q || o.barcode.toLowerCase() === q
    );
  }

  // --- CLINICAL AUTO-FLAGGING & DELTA CHECK LOGIC ---
  public evaluateFlag(
    value: number | string,
    parameterCode: string,
    gender: 'Male' | 'Female' | 'Other' = 'Male',
    age: number = 30
  ): { flag: TestFlag; rangeDisplay: string; hint?: string } {
    const num = typeof value === 'number' ? value : parseFloat(value as string);
    const param = this.catalog.find((c) => c.code.toUpperCase() === parameterCode.toUpperCase());

    if (isNaN(num) || !param) {
      return { flag: 'NORMAL', rangeDisplay: 'Standard' };
    }

    // Match best reference range rule
    const rule =
      param.referenceRanges.find(
        (r) =>
          (r.gender === gender || r.gender === 'All') &&
          age >= r.minAge &&
          age <= r.maxAge
      ) || param.referenceRanges[0];

    const rangeDisplay = rule?.displayRange || `${rule?.low} - ${rule?.high} ${param.unit}`;

    // Critical checks
    if (rule.criticalHigh !== undefined && num >= rule.criticalHigh) {
      return {
        flag: 'CRITICAL',
        rangeDisplay,
        hint: `Critical high elevation (>= ${rule.criticalHigh} ${param.unit})! Urgent medical intervention indicated.`
      };
    }
    if (rule.criticalLow !== undefined && num <= rule.criticalLow) {
      return {
        flag: 'CRITICAL',
        rangeDisplay,
        hint: `Critical low alert (<= ${rule.criticalLow} ${param.unit})! Immediate clinical action required.`
      };
    }

    // Standard high/low checks
    if (num > rule.high) {
      return {
        flag: 'HIGH',
        rangeDisplay,
        hint: `Result exceeds normal reference range upper threshold (${rule.high} ${param.unit}).`
      };
    }
    if (num < rule.low) {
      return {
        flag: 'LOW',
        rangeDisplay,
        hint: `Result below standard reference range lower threshold (${rule.low} ${param.unit}).`
      };
    }

    return {
      flag: 'NORMAL',
      rangeDisplay,
      hint: 'Value within normal healthy physiological range.'
    };
  }

  public checkDelta(
    currentVal: number,
    previousVal: number | undefined,
    paramCode: string
  ): { deltaWarning: boolean; deltaChangePercent: number } {
    if (previousVal === undefined || previousVal === 0 || isNaN(currentVal)) {
      return { deltaWarning: false, deltaChangePercent: 0 };
    }

    const param = this.catalog.find((c) => c.code.toUpperCase() === paramCode.toUpperCase());
    const threshold = param?.deltaThresholdPercent || 25;

    const diff = currentVal - previousVal;
    const changePercent = Number(((diff / previousVal) * 100).toFixed(1));
    const isWarning = Math.abs(changePercent) >= threshold;

    return { deltaWarning: isWarning, deltaChangePercent: changePercent };
  }

  // --- ACTIONS: RECEIVING & REJECTION ---
  public receiveSample(orderId: string, technicianName: string = 'Suresh Patil (MLT)'): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    this.orders[idx] = {
      ...this.orders[idx],
      status: 'sample_received',
      receivedTime: new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' }),
      technicianName
    };
    this.notify();
    return true;
  }

  public rejectSample(
    orderId: string,
    reason: SampleRejectionReason,
    notes: string,
    requestRecollection: boolean = true
  ): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    this.orders[idx] = {
      ...this.orders[idx],
      status: 'sample_rejected',
      rejectionReason: reason,
      rejectionNotes: notes,
      recollectionRequested: requestRecollection
    };
    this.notify();
    return true;
  }

  // --- ACTIONS: RESULT ENTRY ---
  public saveDraftResults(orderId: string, results: TestResultItem[], technicianName: string): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    this.orders[idx] = {
      ...this.orders[idx],
      status: 'in_testing',
      technicianName,
      results
    };
    this.notify();
    return true;
  }

  public submitResultsForVerification(
    orderId: string,
    results: TestResultItem[],
    technicianName: string,
    attachments?: UploadedReportAttachment[]
  ): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    this.orders[idx] = {
      ...this.orders[idx],
      status: 'results_entered',
      technicianName,
      results,
      uploadedAttachments: attachments || this.orders[idx].uploadedAttachments
    };
    this.notify();
    return true;
  }

  // --- ACTIONS: PATHOLOGIST VERIFICATION ---
  public approveAndReleaseReport(
    orderId: string,
    pathologistRemarks: string,
    pathologistName: string = 'Dr. Meenakshi Iyer, MD'
  ): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    const now = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' });

    this.orders[idx] = {
      ...this.orders[idx],
      status: 'released',
      verifiedTime: now,
      releasedTime: now,
      pathologistName,
      pathologistRemarks: pathologistRemarks || 'Results medically validated under standard operating calibration protocols.'
    };
    this.notify();
    return true;
  }

  public returnForCorrection(
    orderId: string,
    correctionComment: string,
    pathologistName: string = 'Dr. Meenakshi Iyer, MD'
  ): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    this.orders[idx] = {
      ...this.orders[idx],
      status: 'in_testing',
      pathologistName,
      pathologistRemarks: `RETURNED FOR CORRECTION: ${correctionComment}`
    };
    this.notify();
    return true;
  }

  public amendReleasedReport(
    orderId: string,
    amendedResults: TestResultItem[],
    amendmentReason: string,
    pathologistName: string
  ): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    const now = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' });

    this.orders[idx] = {
      ...this.orders[idx],
      isAmended: true,
      amendedReason: amendmentReason,
      amendedAt: now,
      results: amendedResults,
      pathologistName
    };
    this.notify();
    return true;
  }

  // --- DOCTOR ORDER CREATION ---
  public createDoctorOrder(orderData: {
    patientId: string;
    patientName: string;
    patientAge: number;
    patientGender: 'Male' | 'Female' | 'Other';
    patientPhone: string;
    patientAbhaId?: string;
    doctorId: string;
    doctorName: string;
    doctorSpecialty: string;
    testPanelNames: string[];
    priority: LabPriority;
    clinicalNotes?: string;
  }): LabOrder {
    const newId = `ORD-2026-${Math.floor(8810 + Math.random() * 1000)}`;
    const barcode = `BC-${newId.split('-')[2]}-${orderData.priority.substring(0, 4).toUpperCase()}`;

    // Generate initial blank result placeholders from catalog parameters matching the panels
    const matchedParams = this.catalog.filter((param) =>
      orderData.testPanelNames.some(
        (panel) =>
          param.category.toLowerCase().includes(panel.toLowerCase()) ||
          panel.toLowerCase().includes(param.category.toLowerCase()) ||
          param.name.toLowerCase().includes(panel.toLowerCase())
      )
    );

    const initialResults: TestResultItem[] = (matchedParams.length > 0 ? matchedParams : this.catalog.slice(0, 3)).map((p) => {
      const rule = p.referenceRanges[0];
      return {
        parameterId: p.id,
        parameterName: p.name,
        code: p.code,
        value: '',
        unit: p.unit,
        referenceRangeDisplay: rule ? rule.displayRange : `${p.unit}`,
        flag: 'NORMAL'
      };
    });

    const newOrder: LabOrder = {
      id: newId,
      barcode,
      patientId: orderData.patientId,
      patientName: orderData.patientName,
      patientAge: orderData.patientAge,
      patientGender: orderData.patientGender,
      patientPhone: orderData.patientPhone,
      patientAbhaId: orderData.patientAbhaId,
      doctorId: orderData.doctorId,
      doctorName: orderData.doctorName,
      doctorSpecialty: orderData.doctorSpecialty,
      testPanelNames: orderData.testPanelNames,
      sampleType: 'Whole Blood / Serum',
      priority: orderData.priority,
      status: 'ordered',
      collectionTime: new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' }),
      clinicalNotes: orderData.clinicalNotes,
      labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
      accreditationNumber: 'NABL-MED-2026-0914',
      sharedWithPatient: true,
      results: initialResults
    };

    this.orders.unshift(newOrder);
    this.notify();
    return newOrder;
  }

  // --- PATIENT SHARING TOGGLE ---
  public toggleReportSharing(orderId: string): boolean {
    const idx = this.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;

    this.orders[idx] = {
      ...this.orders[idx],
      sharedWithPatient: !this.orders[idx].sharedWithPatient
    };
    this.notify();
    return this.orders[idx].sharedWithPatient;
  }

  // --- TEST CATALOG ACCESS & ADMIN ---
  public getCatalog(): LabParameterDefinition[] {
    return [...this.catalog];
  }

  public saveCatalogItem(item: LabParameterDefinition): void {
    const idx = this.catalog.findIndex((c) => c.id === item.id);
    if (idx >= 0) {
      this.catalog[idx] = item;
    } else {
      this.catalog.push(item);
    }
    this.notify();
  }

  // --- AUTHENTICATION & SESSION ---
  public getAuthStatus(): { isAuthenticated: boolean; user: LabUser | null } {
    return {
      isAuthenticated: this.isUserAuthenticated,
      user: this.currentUser
    };
  }

  public loginLab(userOverrides?: Partial<LabUser>): LabUser {
    const user: LabUser = {
      ...DEFAULT_LAB_USER,
      ...userOverrides
    };
    this.currentUser = user;
    this.isUserAuthenticated = true;
    this.notify();
    return user;
  }

  public registerLab(details: {
    name: string;
    email: string;
    phone: string;
    role: LabUser['role'];
    facilityName: string;
    licenseNo: string;
    nablAccreditationNo: string;
  }): LabUser {
    const newUser: LabUser = {
      id: `lab-usr-${Date.now()}`,
      name: details.name,
      email: details.email,
      phone: details.phone,
      role: details.role,
      facilityName: details.facilityName,
      licenseNo: details.licenseNo,
      nablAccreditationNo: details.nablAccreditationNo || 'NABL-PENDING-AUDIT',
      avatar: 'https://images.unsplash.com/photo-1594824813583-05452f4ce2fa?auto=format&fit=crop&q=80&w=300',
      verificationStatus: 'verified'
    };
    this.currentUser = newUser;
    this.isUserAuthenticated = true;
    this.notify();
    return newUser;
  }

  public logoutLab(): void {
    this.currentUser = null;
    this.isUserAuthenticated = false;
    this.notify();
  }

  // --- HEALTH PACKAGES & PRICING ---
  public getPackages(category?: string): LabPackage[] {
    if (!category || category === 'all') return [...this.packages];
    return this.packages.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  public savePackage(pkg: LabPackage): void {
    const idx = this.packages.findIndex((p) => p.id === pkg.id);
    if (idx >= 0) {
      this.packages[idx] = pkg;
    } else {
      this.packages.unshift(pkg);
    }
    this.notify();
  }

  public deletePackage(packageId: string): boolean {
    const prevLen = this.packages.length;
    this.packages = this.packages.filter((p) => p.id !== packageId);
    if (this.packages.length !== prevLen) {
      this.notify();
      return true;
    }
    return false;
  }

  // --- APPOINTMENTS & PHLEBOTOMY SCHEDULING ---
  public getAppointments(filters?: { date?: string; type?: string; status?: string }): LabAppointment[] {
    let list = [...this.appointments];
    if (filters?.date) {
      list = list.filter((a) => a.slotDate === filters.date);
    }
    if (filters?.type && filters.type !== 'all') {
      list = list.filter((a) => a.type === filters.type);
    }
    if (filters?.status && filters.status !== 'all') {
      list = list.filter((a) => a.status === filters.status);
    }
    return list;
  }

  public createAppointment(data: Omit<LabAppointment, 'id' | 'bookingRef' | 'status'>): LabAppointment {
    const num = Math.floor(300 + this.appointments.length + 1);
    const newApt: LabAppointment = {
      ...data,
      id: `apt-lab-${num}`,
      bookingRef: `PRAN-LAB-${num}`,
      status: 'confirmed'
    };
    this.appointments.unshift(newApt);
    this.notify();
    return newApt;
  }

  public updateAppointmentStatus(appointmentId: string, status: LabAppointment['status']): boolean {
    const idx = this.appointments.findIndex((a) => a.id === appointmentId);
    if (idx === -1) return false;
    this.appointments[idx] = { ...this.appointments[idx], status };
    this.notify();
    return true;
  }

  public assignPhlebotomist(
    appointmentId: string,
    phlebotomistName: string,
    phlebotomistPhone: string = '+91 98110 55432'
  ): boolean {
    const idx = this.appointments.findIndex((a) => a.id === appointmentId);
    if (idx === -1) return false;
    this.appointments[idx] = {
      ...this.appointments[idx],
      phlebotomistName,
      phlebotomistPhone,
      status: 'phlebotomist_assigned'
    };
    this.notify();
    return true;
  }

  // --- DOCTOR REFERRALS ---
  public getDoctorReferrals(): LabDoctorReferral[] {
    return [...this.referrals];
  }

  public createDoctorReferral(data: Omit<LabDoctorReferral, 'id' | 'referralCode' | 'paymentSettled'>): LabDoctorReferral {
    const id = `ref-doc-${Math.floor(500 + this.referrals.length + 1)}`;
    const referralCode = `DR${data.doctorName.replace(/[^a-zA-Z]/g, '').toUpperCase()}-2026`;
    const newRef: LabDoctorReferral = {
      ...data,
      id,
      referralCode,
      paymentSettled: false
    };
    this.referrals.unshift(newRef);
    this.notify();
    return newRef;
  }

  public settleDoctorReferral(referralId: string): boolean {
    const idx = this.referrals.findIndex((r) => r.id === referralId);
    if (idx === -1) return false;
    this.referrals[idx] = { ...this.referrals[idx], paymentSettled: true };
    this.notify();
    return true;
  }

  // --- BILLING & INVOICES ---
  public getInvoices(filters?: { status?: string; paymentMethod?: string }): LabInvoice[] {
    let list = [...this.invoices];
    if (filters?.status && filters.status !== 'all') {
      list = list.filter((i) => i.paymentStatus === filters.status);
    }
    if (filters?.paymentMethod && filters.paymentMethod !== 'all') {
      list = list.filter((i) => i.paymentMethod === filters.paymentMethod);
    }
    return list;
  }

  public createInvoice(data: Omit<LabInvoice, 'id' | 'invoiceNo'>): LabInvoice {
    const invCount = 810 + this.invoices.length + 1;
    const newInv: LabInvoice = {
      ...data,
      id: `inv-lab-${invCount}`,
      invoiceNo: `INV-LAB-2026-0${invCount}`
    };
    this.invoices.unshift(newInv);
    this.notify();
    return newInv;
  }

  public updateInvoiceStatus(invoiceId: string, status: LabInvoice['paymentStatus']): boolean {
    const idx = this.invoices.findIndex((i) => i.id === invoiceId);
    if (idx === -1) return false;
    this.invoices[idx] = { ...this.invoices[idx], paymentStatus: status };
    this.notify();
    return true;
  }
}

export const labService = new LaboratoryService();

