import { 
  ImagingServiceItem, 
  ImagingOrder, 
  ImagingAppointment, 
  ImagingDashboardStats,
  ImagingModality,
  BodyRegion,
  RadiologyUser,
  ImagingInvoice,
  ImagingDoctorReferral
} from '../types/imaging';
import { 
  INITIAL_IMAGING_SERVICES, 
  INITIAL_IMAGING_ORDERS, 
  INITIAL_IMAGING_APPOINTMENTS, 
  INITIAL_DASHBOARD_STATS,
  MODALITY_UTILIZATION_DATA,
  RECENT_ACTIVITY_LOG,
  DEFAULT_RADIOLOGY_USER,
  INITIAL_IMAGING_INVOICES,
  INITIAL_IMAGING_REFERRALS
} from '../mock/imagingMockData';

type Listener = () => void;

class ImagingService {
  private services: ImagingServiceItem[] = [...INITIAL_IMAGING_SERVICES];
  private orders: ImagingOrder[] = [...INITIAL_IMAGING_ORDERS];
  private appointments: ImagingAppointment[] = [...INITIAL_IMAGING_APPOINTMENTS];
  private activityLog = [...RECENT_ACTIVITY_LOG];
  private utilization = [...MODALITY_UTILIZATION_DATA];
  private currentUser: RadiologyUser = { ...DEFAULT_RADIOLOGY_USER };
  private invoices: ImagingInvoice[] = [...INITIAL_IMAGING_INVOICES];
  private referrals: ImagingDoctorReferral[] = [...INITIAL_IMAGING_REFERRALS];
  private listeners: Set<Listener> = new Set();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  // --- Auth / Staff Profile Management ---
  public getCurrentUser(): RadiologyUser {
    return { ...this.currentUser };
  }

  public login(credentials: { email?: string; licenseNo?: string; role?: RadiologyUser['role'] }): RadiologyUser {
    let chosenName = 'Dr. Vikramaditya Sen, MD';
    let chosenRole: RadiologyUser['role'] = credentials.role || 'Chief Radiologist';

    if (chosenRole === 'CT/MRI Lead Technologist') {
      chosenName = 'Naveen Kumar, Lead Radiologic Technologist';
    } else if (chosenRole === 'Ultrasound Sonologist') {
      chosenName = 'Dr. Meenakshi Sundaram, DMRD';
    } else if (chosenRole === 'Imaging Receptionist & Billing') {
      chosenName = 'Anita Rao, Radiology Operations Coordinator';
    } else if (chosenRole === 'Senior Consultant Radiologist') {
      chosenName = 'Dr. Sunanda Kulkarni, DMRD';
    }

    this.currentUser = {
      ...this.currentUser,
      name: chosenName,
      role: chosenRole,
      email: credentials.email || this.currentUser.email,
      licenseNo: credentials.licenseNo || this.currentUser.licenseNo,
      isAuthenticated: true
    };

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Staff Sign In',
      description: `${this.currentUser.name} (${this.currentUser.role}) logged in to PACS / RIS workstation.`,
      type: 'progress'
    });

    this.notify();
    return { ...this.currentUser };
  }

  public register(userData: {
    name: string;
    role: RadiologyUser['role'];
    email: string;
    licenseNo: string;
    facilityName: string;
    aerbRegistrationNo: string;
  }): RadiologyUser {
    this.currentUser = {
      id: `rad-usr-${Date.now()}`,
      name: userData.name,
      role: userData.role,
      email: userData.email,
      licenseNo: userData.licenseNo,
      facilityName: userData.facilityName,
      aerbRegistrationNo: userData.aerbRegistrationNo,
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=250',
      isAuthenticated: true
    };

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'New Staff Registered',
      description: `${userData.name} registered as ${userData.role} under AERB cert ${userData.aerbRegistrationNo}.`,
      type: 'checkin'
    });

    this.notify();
    return { ...this.currentUser };
  }

  public logout(): void {
    this.currentUser = {
      ...this.currentUser,
      isAuthenticated: false
    };
    this.notify();
  }

  // --- Services Catalog ---
  public getServices(filter?: {
    search?: string;
    modality?: ImagingModality | 'All';
    bodyRegion?: BodyRegion | 'All';
    availabilityOnly?: boolean;
  }): ImagingServiceItem[] {
    let result = [...this.services];
    if (!filter) return result;

    if (filter.modality && filter.modality !== 'All') {
      result = result.filter(s => s.modality === filter.modality);
    }
    if (filter.bodyRegion && filter.bodyRegion !== 'All') {
      result = result.filter(s => s.bodyRegion === filter.bodyRegion);
    }
    if (filter.availabilityOnly) {
      result = result.filter(s => s.isAvailable);
    }
    if (filter.search && filter.search.trim()) {
      const q = filter.search.toLowerCase().trim();
      result = result.filter(s => 
        s.name.toLowerCase().includes(q) ||
        s.modality.toLowerCase().includes(q) ||
        s.bodyRegion.toLowerCase().includes(q) ||
        s.cptCode.toLowerCase().includes(q) ||
        s.clinicalIndications.some(ci => ci.toLowerCase().includes(q))
      );
    }
    return result;
  }

  public getServiceById(id: string): ImagingServiceItem | undefined {
    return this.services.find(s => s.id === id);
  }

  // --- Orders ---
  public getOrders(): ImagingOrder[] {
    return [...this.orders];
  }

  public getOrderById(id: string): ImagingOrder | undefined {
    return this.orders.find(o => o.id === id);
  }

  public createOrder(input: Omit<ImagingOrder, 'id' | 'orderedAt' | 'status'> & { status?: ImagingOrder['status'] }): ImagingOrder {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrderId = `RAD-2026-${randomSuffix}`;
    const nowStr = new Date().toISOString();

    const newOrder: ImagingOrder = {
      ...input,
      id: newOrderId,
      orderedAt: nowStr,
      status: input.status || 'scheduled',
      scheduledAt: `${input.preferredDate}T${input.preferredTime.includes(':') ? '10:00:00' : '09:00:00'}Z`
    };

    this.orders.unshift(newOrder);

    // Also auto-generate an appointment in the scheduler
    const newAptId = `APT-RAD-${Math.floor(800 + Math.random() * 199)}`;
    const newAppointment: ImagingAppointment = {
      id: newAptId,
      orderId: newOrderId,
      patientId: input.patientId,
      patientName: input.patientName,
      patientAge: input.patientAge,
      patientGender: input.patientGender,
      patientPhone: input.patientPhone,
      examinationName: input.examinationName,
      modality: input.modality,
      facility: input.facility,
      equipment: input.equipment,
      appointmentDate: input.preferredDate,
      appointmentTime: input.preferredTime,
      durationMinutes: 30,
      status: 'scheduled',
      preparationChecklist: [
        'Order generated via clinical entry',
        input.contrastRequirement !== 'None' ? `Contrast: ${input.contrastRequirement}` : 'Non-contrast study',
        'Patient screening verification pending'
      ]
    };
    this.appointments.unshift(newAppointment);

    // Auto-generate a pending invoice for the newly prescribed order
    const srv = this.services.find(s => s.id === input.examinationId);
    const orderPrice = srv?.price || 2500;
    const orderOrig = srv?.originalPrice || orderPrice + 400;
    const invSuffix = Math.floor(400 + Math.random() * 599);
    
    this.invoices.unshift({
      id: `inv-rad-${invSuffix}`,
      invoiceNo: `INV-RAD-2026-${invSuffix}`,
      orderId: newOrderId,
      patientName: input.patientName,
      patientPhone: input.patientPhone,
      patientAbha: input.patientAbhaId,
      date: input.preferredDate,
      time: input.preferredTime,
      items: [
        { id: `it-${Date.now()}`, name: input.examinationName, modality: input.modality, price: orderPrice, originalPrice: orderOrig }
      ],
      subtotal: orderPrice,
      discount: 100,
      taxGst: Math.round(orderPrice * 0.05),
      totalAmount: Math.round(orderPrice - 100 + (orderPrice * 0.05)),
      paymentMethod: 'UPI',
      paymentStatus: 'Pending',
      transactionRef: `PENDING-${newOrderId}`
    });

    // Log Activity
    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: input.priority === 'STAT' ? 'STAT Order Placed' : 'Imaging Order Created',
      description: `${input.priority} order ${newOrderId} for ${input.patientName} (${input.examinationName})`,
      type: input.priority === 'STAT' ? 'urgent' : 'progress'
    });

    this.notify();
    return newOrder;
  }

  public updateOrderStatus(orderId: string, status: ImagingOrder['status']): void {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      // Also update linked appointment if exists
      const apt = this.appointments.find(a => a.orderId === orderId);
      if (apt) {
        if (status === 'checked_in') apt.status = 'checked_in';
        if (status === 'in_progress') apt.status = 'in_progress';
        if (status === 'completed') apt.status = 'completed';
        if (status === 'cancelled') apt.status = 'cancelled';
      }
      this.notify();
    }
  }

  // --- Appointments ---
  public getAppointments(): ImagingAppointment[] {
    return [...this.appointments];
  }

  public getAppointmentById(id: string): ImagingAppointment | undefined {
    return this.appointments.find(a => a.id === id);
  }

  public checkInPatient(appointmentId: string): boolean {
    const apt = this.appointments.find(a => a.id === appointmentId);
    if (!apt) return false;

    apt.status = 'checked_in';
    const order = this.orders.find(o => o.id === apt.orderId);
    if (order && order.status === 'scheduled') {
      order.status = 'checked_in';
    }

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Patient Checked In',
      description: `${apt.patientName} checked in for ${apt.examinationName} (${apt.modality})`,
      type: 'checkin'
    });

    this.notify();
    return true;
  }

  public rescheduleAppointment(appointmentId: string, newDate: string, newTime: string): boolean {
    const apt = this.appointments.find(a => a.id === appointmentId);
    if (!apt) return false;

    const oldDate = apt.appointmentDate;
    const oldTime = apt.appointmentTime;
    apt.appointmentDate = newDate;
    apt.appointmentTime = newTime;
    if (apt.status === 'cancelled') {
      apt.status = 'scheduled';
    }

    const order = this.orders.find(o => o.id === apt.orderId);
    if (order) {
      order.preferredDate = newDate;
      order.preferredTime = newTime;
      if (order.status === 'cancelled') {
        order.status = 'scheduled';
      }
    }

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Appointment Rescheduled',
      description: `${apt.patientName} moved from ${oldDate} ${oldTime} to ${newDate} ${newTime}`,
      type: 'progress'
    });

    this.notify();
    return true;
  }

  public cancelAppointment(appointmentId: string, reason?: string): boolean {
    const apt = this.appointments.find(a => a.id === appointmentId);
    if (!apt) return false;

    apt.status = 'cancelled';
    apt.notes = reason ? `Cancelled: ${reason}` : 'Cancelled by department';

    const order = this.orders.find(o => o.id === apt.orderId);
    if (order) {
      order.status = 'cancelled';
    }

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Appointment Cancelled',
      description: `${apt.examinationName} for ${apt.patientName} was cancelled.${reason ? ` Reason: ${reason}` : ''}`,
      type: 'urgent'
    });

    this.notify();
    return true;
  }

  // --- Payment & Billing Records ---
  public getInvoices(filter?: { status?: string; paymentMethod?: string; search?: string }): ImagingInvoice[] {
    let list = [...this.invoices];
    if (!filter) return list;

    if (filter.status && filter.status !== 'all') {
      list = list.filter(i => i.paymentStatus === filter.status);
    }
    if (filter.paymentMethod && filter.paymentMethod !== 'all') {
      list = list.filter(i => i.paymentMethod === filter.paymentMethod);
    }
    if (filter.search && filter.search.trim()) {
      const q = filter.search.toLowerCase().trim();
      list = list.filter(i => 
        i.invoiceNo.toLowerCase().includes(q) ||
        i.patientName.toLowerCase().includes(q) ||
        (i.orderId && i.orderId.toLowerCase().includes(q)) ||
        i.transactionRef.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public getInvoiceById(id: string): ImagingInvoice | undefined {
    return this.invoices.find(i => i.id === id);
  }

  public createInvoice(data: Omit<ImagingInvoice, 'id' | 'invoiceNo' | 'date' | 'time'>): ImagingInvoice {
    const randomSuffix = Math.floor(500 + Math.random() * 499);
    const invoiceNo = `INV-RAD-2026-${randomSuffix}`;
    const newInvoice: ImagingInvoice = {
      ...data,
      id: `inv-rad-${randomSuffix}`,
      invoiceNo,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    this.invoices.unshift(newInvoice);

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Invoice Generated',
      description: `Invoice ${invoiceNo} generated for ${data.patientName} (₹${data.totalAmount}) via ${data.paymentMethod}.`,
      type: 'progress'
    });

    this.notify();
    return newInvoice;
  }

  public updateInvoiceStatus(invoiceId: string, status: ImagingInvoice['paymentStatus'], transactionRef?: string): void {
    const inv = this.invoices.find(i => i.id === invoiceId);
    if (inv) {
      inv.paymentStatus = status;
      if (transactionRef) inv.transactionRef = transactionRef;

      this.activityLog.unshift({
        id: `act-${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        event: 'Payment Status Updated',
        description: `Invoice ${inv.invoiceNo} status changed to ${status}.`,
        type: status === 'Paid' ? 'verified' : 'progress'
      });

      this.notify();
    }
  }

  // --- Doctor Referral Management ---
  public getDoctorReferrals(filter?: { status?: string; search?: string }): ImagingDoctorReferral[] {
    let list = [...this.referrals];
    if (!filter) return list;

    if (filter.status && filter.status !== 'all') {
      list = list.filter(r => r.status === filter.status);
    }
    if (filter.search && filter.search.trim()) {
      const q = filter.search.toLowerCase().trim();
      list = list.filter(r => 
        r.doctorName.toLowerCase().includes(q) ||
        r.patientName.toLowerCase().includes(q) ||
        r.referralCode.toLowerCase().includes(q) ||
        r.hospitalOrClinic.toLowerCase().includes(q) ||
        r.referredExam.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public createDoctorReferral(input: Omit<ImagingDoctorReferral, 'id' | 'referralCode' | 'date'>): ImagingDoctorReferral {
    const codeSuffix = Math.floor(890 + Math.random() * 109);
    const newRef: ImagingDoctorReferral = {
      ...input,
      id: `ref-rad-${Date.now()}`,
      referralCode: `REF-IMG-2026-${codeSuffix}`,
      date: new Date().toISOString().split('T')[0]
    };

    this.referrals.unshift(newRef);

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Physician Referral Received',
      description: `${input.doctorName} referred ${input.patientName} for ${input.referredExam} (${input.modality}).`,
      type: 'checkin'
    });

    this.notify();
    return newRef;
  }

  public settleReferralPayout(referralId: string): boolean {
    const ref = this.referrals.find(r => r.id === referralId);
    if (!ref) return false;

    ref.payoutSettled = true;
    ref.payoutDate = new Date().toISOString().split('T')[0];

    this.activityLog.unshift({
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event: 'Referral Payout Settled',
      description: `Incentive payout of ₹${ref.commissionAmount} settled for ${ref.doctorName} (${ref.referralCode}).`,
      type: 'verified'
    });

    this.notify();
    return true;
  }

  // --- Dynamic Dashboard Stats ---
  public getDashboardStats(): ImagingDashboardStats {
    const totalOrders = this.orders.length;
    const scheduledExaminations = this.orders.filter(o => o.status === 'scheduled' || o.status === 'checked_in').length;
    const inProgressExaminations = this.orders.filter(o => o.status === 'in_progress').length;
    const reportsPending = this.orders.filter(o => o.status === 'report_pending').length;
    const reportsCompleted = this.orders.filter(o => o.status === 'completed').length;
    const urgentQueueCount = this.orders.filter(o => (o.priority === 'STAT' || o.priority === 'Urgent') && o.status !== 'completed' && o.status !== 'cancelled').length;
    const totalBillingRevenue = this.invoices.filter(i => i.paymentStatus === 'Paid').reduce((sum, i) => sum + i.totalAmount, 0);
    const pendingInvoicesCount = this.invoices.filter(i => i.paymentStatus === 'Pending').length;
    const activeDoctorReferralsCount = this.referrals.length;

    return {
      totalOrders,
      scheduledExaminations,
      inProgressExaminations,
      reportsPending,
      reportsCompleted,
      urgentQueueCount,
      totalBillingRevenue,
      pendingInvoicesCount,
      activeDoctorReferralsCount
    };
  }

  public getActivityLog() {
    return [...this.activityLog];
  }

  public getUtilizationData() {
    return [...this.utilization];
  }

  public resetToDefault() {
    this.services = [...INITIAL_IMAGING_SERVICES];
    this.orders = [...INITIAL_IMAGING_ORDERS];
    this.appointments = [...INITIAL_IMAGING_APPOINTMENTS];
    this.activityLog = [...RECENT_ACTIVITY_LOG];
    this.utilization = [...MODALITY_UTILIZATION_DATA];
    this.currentUser = { ...DEFAULT_RADIOLOGY_USER };
    this.invoices = [...INITIAL_IMAGING_INVOICES];
    this.referrals = [...INITIAL_IMAGING_REFERRALS];
    this.notify();
  }
}

export const imagingService = new ImagingService();
