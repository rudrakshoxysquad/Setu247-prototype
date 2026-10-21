import {
  EquipmentItem,
  EquipmentCategory,
  EquipmentCondition,
  EquipmentAvailabilityStatus,
  EquipmentType,
  EquipmentDonation,
  DonationStatus,
  EquipmentRequest,
  RequestStatus,
  ReservationRecord,
  HandoverRecord,
  HandoverStatus,
  EquipmentNotification,
  EquipmentMessage,
  EquipmentHubUser,
  EquipmentHubStats,
  EquipmentHubRole
} from '../types/equipment';

import {
  DEMO_USERS,
  INITIAL_EQUIPMENT_ITEMS,
  INITIAL_EQUIPMENT_DONATIONS,
  INITIAL_EQUIPMENT_REQUESTS,
  INITIAL_RESERVATIONS,
  INITIAL_HANDOVERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
  INITIAL_HUB_STATS
} from '../mock/equipmentMockData';

type Listener = () => void;

class EquipmentService {
  private users: Record<string, EquipmentHubUser> = { ...DEMO_USERS };
  private currentUser: EquipmentHubUser = { ...DEMO_USERS.admin };
  private equipment: EquipmentItem[] = INITIAL_EQUIPMENT_ITEMS.map(e => ({
    ...e,
    quantityAvailable: e.availableQuantity ?? 1,
    quantityReserved: e.reservedQuantity ?? 0,
    location: `${e.locationCity}, ${e.locationArea}`
  }));
  private donations: EquipmentDonation[] = INITIAL_EQUIPMENT_DONATIONS.map(d => ({
    ...d,
    referenceNumber: d.id,
    imageUrl: d.photos?.[0] || 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600',
    submissionDate: d.submittedDate,
    collectionMethod: d.preferredCollection || d.collectionMethod || 'Free Hub Courier Pickup',
    accessories: (d.accessoriesIncluded || []).join(', ')
  }));
  private requests: EquipmentRequest[] = INITIAL_EQUIPMENT_REQUESTS.map(r => ({
    ...r,
    referenceNumber: r.id,
    equipmentNameOrSpec: r.equipmentName,
    deliveryPreference: r.pickupDeliveryPreference || r.deliveryPreference || 'Organization Delivery'
  }));
  private reservations: ReservationRecord[] = [...INITIAL_RESERVATIONS];
  private handovers: HandoverRecord[] = INITIAL_HANDOVERS.map(h => ({
    ...h,
    referenceNumber: h.id,
    recipientName: h.partyName,
    scheduledTimeWindow: h.scheduledTime,
    collectionType: h.method || 'Self-Pickup',
    area: h.locationArea,
    city: 'Bengaluru'
  }));
  private notifications: EquipmentNotification[] = INITIAL_NOTIFICATIONS.map(n => ({
    ...n,
    relatedReference: n.relatedId
  }));
  private messages: EquipmentMessage[] = [...INITIAL_MESSAGES];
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

  // --- User & Auth ---
  public getCurrentUser(): EquipmentHubUser {
    return { ...this.currentUser };
  }

  public switchDemoUser(role: 'admin' | 'donor' | 'requester' | 'organization'): EquipmentHubUser {
    if (this.users[role]) {
      this.currentUser = { ...this.users[role], isAuthenticated: true };
      this.notify();
    }
    return { ...this.currentUser };
  }

  public login(email: string): EquipmentHubUser {
    // Check if matches one of demo users or default
    const foundKey = Object.keys(this.users).find(k => this.users[k].email.toLowerCase() === email.toLowerCase());
    if (foundKey) {
      this.currentUser = { ...this.users[foundKey], isAuthenticated: true };
    } else {
      this.currentUser = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0],
        email,
        phone: '+91 98000 00000',
        accountType: 'Individual Requester / Patient Caregiver',
        role: 'requester',
        city: 'Mumbai',
        state: 'Maharashtra',
        preferredContact: 'Email',
        verificationStatus: 'Under Review',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
        isAuthenticated: true
      };
    }
    this.notify();
    return { ...this.currentUser };
  }

  public register(data: {
    name: string;
    email: string;
    phone: string;
    accountType: EquipmentHubUser['accountType'];
    organizationName?: string;
    city: string;
    state: string;
    address?: string;
  }): EquipmentHubUser {
    let role: EquipmentHubRole = 'requester';
    if (data.accountType === 'Individual Donor') role = 'donor';
    else if (data.accountType === 'Hospital or Clinic' || data.accountType === 'Healthcare NGO / Nonprofit' || data.accountType === 'Medical Equipment Provider') role = 'organization';
    else if (data.accountType === 'Hub Administrator') role = 'admin';

    const newUser: EquipmentHubUser = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      accountType: data.accountType,
      role,
      organizationName: data.organizationName,
      city: data.city,
      state: data.state,
      address: data.address,
      preferredContact: 'Email',
      verificationStatus: role === 'donor' || role === 'requester' ? 'Verified' : 'Under Review',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      isAuthenticated: true
    };

    this.currentUser = newUser;
    this.users[newUser.id] = newUser;

    this.addNotification({
      title: 'Welcome to Medical Equipment Resource Hub',
      message: `Account created successfully as ${data.accountType}. Explore the catalog or submit donations & requests.`,
      relatedType: 'inventory'
    });

    this.notify();
    return newUser;
  }

  public logout(): void {
    this.currentUser = {
      ...this.currentUser,
      isAuthenticated: false
    };
    this.notify();
  }

  public updateProfile(updated: Partial<EquipmentHubUser>): EquipmentHubUser {
    this.currentUser = {
      ...this.currentUser,
      ...updated
    };
    this.notify();
    return { ...this.currentUser };
  }

  // --- Equipment Catalog ---
  public getEquipment(filter?: {
    search?: string;
    category?: EquipmentCategory | 'All';
    condition?: EquipmentCondition | 'All';
    availability?: EquipmentAvailabilityStatus | 'All';
    location?: string | 'All';
    equipmentType?: EquipmentType | 'All';
    sortBy?: 'recently-added' | 'availability' | 'location';
    includeArchived?: boolean;
  }): EquipmentItem[] {
    let list = this.equipment.filter(e => filter?.includeArchived ? true : !e.isArchived);

    if (!filter) return list;

    if (filter.category && filter.category !== 'All') {
      list = list.filter(e => e.category === filter.category);
    }
    if (filter.condition && filter.condition !== 'All') {
      list = list.filter(e => e.condition === filter.condition);
    }
    if (filter.availability && filter.availability !== 'All') {
      list = list.filter(e => e.availabilityStatus === filter.availability);
    }
    if (filter.location && filter.location !== 'All') {
      list = list.filter(e => e.locationCity.toLowerCase().includes(filter.location!.toLowerCase()));
    }
    if (filter.equipmentType && filter.equipmentType !== 'All') {
      list = list.filter(e => e.equipmentType === filter.equipmentType);
    }
    if (filter.search && filter.search.trim()) {
      const q = filter.search.toLowerCase().trim();
      list = list.filter(e => 
        e.name.toLowerCase().includes(q) ||
        e.brand.toLowerCase().includes(q) ||
        e.model.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.locationCity.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (Array.isArray(e.specifications)
          ? e.specifications.some((s: string) => s.toLowerCase().includes(q))
          : typeof e.specifications === 'string' && (e.specifications as string).toLowerCase().includes(q))
      );
    }

    if (filter.sortBy === 'availability') {
      list.sort((a, b) => b.availableQuantity - a.availableQuantity);
    } else if (filter.sortBy === 'location') {
      list.sort((a, b) => a.locationCity.localeCompare(b.locationCity));
    } else {
      // recently added
      list.sort((a, b) => new Date(b.dateListed || b.dateAdded || 0).getTime() - new Date(a.dateListed || a.dateAdded || 0).getTime());
    }

    return list;
  }

  public getEquipmentById(id: string): EquipmentItem | undefined {
    return this.equipment.find(e => e.id === id);
  }

  public addEquipment(item: Omit<EquipmentItem, 'id' | 'dateListed'>): EquipmentItem {
    const newId = `EQ-2026-${Math.floor(100 + Math.random() * 899)}`;
    const newItem: EquipmentItem = {
      ...item,
      id: newId,
      dateListed: new Date().toISOString().split('T')[0]
    };
    this.equipment.unshift(newItem);
    this.notify();
    return newItem;
  }

  public updateEquipment(id: string, updates: Partial<EquipmentItem>): boolean {
    const idx = this.equipment.findIndex(e => e.id === id);
    if (idx === -1) return false;
    this.equipment[idx] = { ...this.equipment[idx], ...updates };
    this.notify();
    return true;
  }

  public archiveEquipment(id: string): boolean {
    return this.updateEquipment(id, { isArchived: true, availabilityStatus: 'Unavailable' });
  }

  // --- Reservation Flow ---
  public reserveEquipment(
    equipmentId: string,
    requesterId: string,
    requesterName: string,
    quantity: number,
    preferredDate: string,
    deliveryMethod: 'Self-Pickup' | 'Organization Delivery'
  ): { success: boolean; message: string; reservation?: ReservationRecord } {
    const item = this.equipment.find(e => e.id === equipmentId);
    if (!item) {
      return { success: false, message: 'Equipment not found.' };
    }
    if (item.availableQuantity < quantity) {
      return { 
        success: false, 
        message: `Only ${item.availableQuantity} item(s) currently available. Cannot reserve ${quantity}.` 
      };
    }

    // Decrement available, increment reserved
    item.availableQuantity -= quantity;
    item.reservedQuantity += quantity;
    if (item.availableQuantity === 0) {
      item.availabilityStatus = 'Temporarily Reserved';
    } else if (item.availableQuantity <= 2) {
      item.availabilityStatus = 'Limited Stock';
    }

    const resId = `RES-2026-${Math.floor(100 + Math.random() * 899)}`;
    const newReservation: ReservationRecord = {
      id: resId,
      equipmentId: item.id,
      equipmentName: item.name,
      requesterId,
      requesterName,
      quantity,
      preferredDate,
      deliveryMethod,
      status: 'Pending Approval',
      requestedAt: new Date().toLocaleString()
    };
    this.reservations.unshift(newReservation);

    // Create Notification
    this.addNotification({
      title: 'Reservation Request Placed',
      message: `Reservation request for ${quantity}x ${item.name} placed by ${requesterName}.`,
      relatedType: 'inventory',
      relatedId: item.id
    });

    this.notify();
    return { 
      success: true, 
      message: `Reservation ${resId} submitted successfully for ${quantity}x ${item.name}.`,
      reservation: newReservation
    };
  }

  public getReservations(): ReservationRecord[] {
    return [...this.reservations];
  }

  // --- Donations ---
  public getDonations(filter?: { donorId?: string; status?: DonationStatus | 'All' }): EquipmentDonation[] {
    let list = [...this.donations];
    if (!filter) return list;

    if (filter.donorId) {
      list = list.filter(d => d.donorId === filter.donorId);
    }
    if (filter.status && filter.status !== 'All') {
      list = list.filter(d => d.status === filter.status);
    }
    return list;
  }

  public getDonationById(id: string): EquipmentDonation | undefined {
    return this.donations.find(d => d.id === id);
  }

  public createDonation(input: Omit<EquipmentDonation, 'id' | 'status' | 'submittedDate' | 'statusHistory'>): EquipmentDonation {
    const donId = `DON-2026-${Math.floor(800 + Math.random() * 199)}`;
    const now = new Date().toISOString().split('T')[0];

    const newDonation: EquipmentDonation = {
      ...input,
      id: donId,
      status: 'Pending Review',
      submittedDate: now,
      statusHistory: [
        { status: 'Submitted', date: `${now} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`, note: 'Donation submitted by donor.' }
      ]
    };

    this.donations.unshift(newDonation);

    this.addNotification({
      title: 'Equipment Donation Submitted',
      message: `Your donation of ${input.quantity}x ${input.equipmentName} (${donId}) has been registered and is under review.`,
      relatedType: 'donation',
      relatedId: donId
    });

    this.notify();
    return newDonation;
  }

  public updateDonationStatus(
    id: string, 
    status: DonationStatus, 
    notes?: string,
    approvedAsCatalogItem: boolean = false
  ): boolean {
    const don = this.donations.find(d => d.id === id);
    if (!don) return false;

    don.status = status;
    if (notes) {
      don.adminNotes = notes;
    }
    don.statusHistory.unshift({
      status,
      date: new Date().toLocaleString(),
      note: notes || `Donation status updated to ${status}.`
    });

    // If approved and requested to publish to catalog, add/update item in equipment catalog
    if (status === 'Approved' && approvedAsCatalogItem) {
      const existing = this.equipment.find(e => e.id === don.matchedListingId);
      if (existing) {
        existing.availableQuantity += don.quantity;
        existing.totalQuantity += don.quantity;
        existing.availabilityStatus = 'Available Now';
      } else {
        const newItem = this.addEquipment({
          name: don.equipmentName,
          category: don.category,
          brand: don.brand,
          model: don.model,
          condition: don.condition,
          availabilityStatus: 'Available Now',
          totalQuantity: don.quantity,
          availableQuantity: don.quantity,
          reservedQuantity: 0,
          pendingInspectionQuantity: 0,
          locationCity: don.city,
          locationArea: don.area,
          location: `${don.city}, ${don.area}`,
          equipmentType: 'Donation',
          description: don.description,
          imageUrl: don.imageUrl || (don.photos && don.photos[0]) || 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600',
          specifications: ['Standard donor provided specifications'],
          includedAccessories: don.accessoriesIncluded || (don.accessories ? [don.accessories] : []),
          requiresProfessionalInstallation: !!don.professionalAssessmentNeeded,
          requiresClinicalSupervision: don.category === 'Hospital and Clinical Equipment' || don.category === 'Respiratory Care',
          donorOrganization: don.donorName,
          donorId: don.donorId,
          donorType: don.donorType,
          quantityAvailable: don.quantity,
          quantityReserved: 0,
          pickupOptions: ['Self-Pickup', 'Volunteer Delivery']
        });
        don.matchedListingId = newItem.id;
      }
    }

    this.addNotification({
      title: `Donation Status: ${status}`,
      message: `Donation ${don.id} (${don.equipmentName}) has been updated to ${status}.${notes ? ` Note: ${notes}` : ''}`,
      relatedType: 'donation',
      relatedId: don.id
    });

    this.notify();
    return true;
  }

  // --- Requests ---
  public getRequests(filter?: { requesterId?: string; status?: RequestStatus | 'All' }): EquipmentRequest[] {
    let list = [...this.requests];
    if (!filter) return list;

    if (filter.requesterId) {
      list = list.filter(r => r.requesterId === filter.requesterId);
    }
    if (filter.status && filter.status !== 'All') {
      list = list.filter(r => r.status === filter.status);
    }
    return list;
  }

  public getRequestById(id: string): EquipmentRequest | undefined {
    return this.requests.find(r => r.id === id);
  }

  public createRequest(input: Omit<EquipmentRequest, 'id' | 'status' | 'submittedDate' | 'statusHistory'>): EquipmentRequest {
    const reqId = `REQ-2026-${Math.floor(500 + Math.random() * 499)}`;
    const now = new Date().toISOString().split('T')[0];

    const newRequest: EquipmentRequest = {
      ...input,
      id: reqId,
      status: 'Submitted',
      submittedDate: now,
      statusHistory: [
        { status: 'Submitted', date: `${now} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`, note: 'Request registered on platform.' }
      ]
    };

    // Auto-check if there's an exact available item in catalog
    const potentialMatch = this.equipment.find(
      e => e.category === input.category && e.availableQuantity >= input.quantityRequired
    );
    if (potentialMatch) {
      newRequest.matchedEquipmentId = potentialMatch.id;
      newRequest.matchedEquipmentName = potentialMatch.name;
      newRequest.status = 'Matching Equipment';
      newRequest.matchProposedAt = new Date().toLocaleString();
      newRequest.matchApprovedByAdmin = false;
      newRequest.statusHistory.unshift({
        status: 'Matching Equipment',
        date: new Date().toLocaleString(),
        note: `Potential match found: ${potentialMatch.name}. Awaiting Admin Review.`
      });
    }

    this.requests.unshift(newRequest);

    this.addNotification({
      title: 'Equipment Request Registered',
      message: `Your request ${reqId} for ${input.quantityRequired}x ${input.equipmentName} has been received.`,
      relatedType: 'request',
      relatedId: reqId
    });

    this.notify();
    return newRequest;
  }

  public proposeRequestMatch(requestId: string, equipmentId: string): boolean {
    const req = this.requests.find(r => r.id === requestId);
    const item = this.equipment.find(e => e.id === equipmentId);
    if (!req || !item) return false;

    req.matchedEquipmentId = item.id;
    req.matchedEquipmentName = item.name;
    req.matchProposedAt = new Date().toLocaleString();
    req.matchApprovedByAdmin = true;
    req.status = 'Matching Equipment';
    req.statusHistory.unshift({
      status: 'Matching Equipment',
      date: new Date().toLocaleString(),
      note: `Admin proposed match: ${item.name} (${item.id}). Awaiting requester acceptance.`
    });

    this.addNotification({
      title: 'Equipment Match Proposed',
      message: `A suitable match (${item.name}) has been proposed for request ${req.id}. Please review and accept.`,
      relatedType: 'request',
      relatedId: req.id
    });

    this.notify();
    return true;
  }

  public acceptRequestMatch(requestId: string): boolean {
    const req = this.requests.find(r => r.id === requestId);
    if (!req || !req.matchedEquipmentId) return false;

    const item = this.equipment.find(e => e.id === req.matchedEquipmentId);
    if (!item) return false;

    // Check availability
    if (item.availableQuantity < req.quantityRequired) {
      req.adminNotes = `Item availability changed. Available: ${item.availableQuantity}`;
      return false;
    }

    // Reserve items in catalog
    item.availableQuantity -= req.quantityRequired;
    item.reservedQuantity += req.quantityRequired;

    req.matchAcceptedByRequester = true;
    req.status = 'Approved';
    req.statusHistory.unshift({
      status: 'Approved',
      date: new Date().toLocaleString(),
      note: 'Match accepted by requester. Equipment officially allocated.'
    });

    // Auto-create Handover record
    const hoId = `HO-2026-${Math.floor(900 + Math.random() * 99)}`;
    this.handovers.unshift({
      id: hoId,
      referenceId: req.id,
      referenceNumber: hoId,
      type: 'Request Distribution',
      equipmentName: item.name,
      quantity: req.quantityRequired,
      partyName: req.requesterName,
      recipientName: req.requesterName,
      contactPhone: '+91 99000 11223',
      method: (req.deliveryPreference || req.pickupDeliveryPreference) === 'Self-Pickup' ? 'Self-Pickup' : 'Organization Delivery',
      collectionType: (req.deliveryPreference || req.pickupDeliveryPreference) === 'Self-Pickup' ? 'Self-Pickup' : 'Organization Delivery',
      scheduledDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      scheduledTime: '11:00 AM',
      scheduledTimeWindow: '11:00 AM - 01:00 PM',
      locationArea: `${item.locationCity} — ${item.locationArea}`,
      area: item.locationArea,
      city: item.locationCity,
      status: 'Scheduled',
      contactInstructions: `Please show Request ID ${req.id} upon arrival.`,
      notes: 'Handover scheduled following match acceptance.'
    });

    this.addNotification({
      title: 'Request Match Approved & Scheduled',
      message: `Request ${req.id} for ${item.name} is approved. Handover ${hoId} has been scheduled.`,
      relatedType: 'request',
      relatedId: req.id
    });

    this.notify();
    return true;
  }

  public updateRequestStatus(requestId: string, status: RequestStatus, notes?: string): boolean {
    const req = this.requests.find(r => r.id === requestId);
    if (!req) return false;

    req.status = status;
    if (notes) req.adminNotes = notes;
    req.statusHistory.unshift({
      status,
      date: new Date().toLocaleString(),
      note: notes || `Request updated to ${status}.`
    });

    this.notify();
    return true;
  }

  // --- Handover & Logistics ---
  public getHandovers(): HandoverRecord[] {
    return [...this.handovers];
  }

  public updateHandoverStatus(id: string, status: HandoverStatus, notes?: string): boolean {
    const ho = this.handovers.find(h => h.id === id);
    if (!ho) return false;

    ho.status = status;
    if (notes) ho.notes = notes;

    // If handover confirmed, update corresponding request to fulfilled if applicable
    if (status === 'Handover Confirmed' || status === 'Delivered' || status === 'Collected') {
      const relatedReq = this.requests.find(r => r.id === ho.referenceId);
      if (relatedReq) {
        relatedReq.status = 'Fulfilled';
        relatedReq.statusHistory.unshift({
          status: 'Fulfilled',
          date: new Date().toLocaleString(),
          note: `Handover confirmed via logistics receipt ${ho.id}.`
        });
      }
    }

    this.addNotification({
      title: `Handover ${status}`,
      message: `Equipment handover ${ho.id} for ${ho.partyName} is now marked as ${status}.`,
      relatedType: 'handover',
      relatedId: ho.id
    });

    this.notify();
    return true;
  }

  // --- Notifications & Messaging ---
  public getNotifications(): EquipmentNotification[] {
    return [...this.notifications];
  }

  public addNotification(n: Omit<EquipmentNotification, 'id' | 'timestamp' | 'read'>): EquipmentNotification {
    const newNotif: EquipmentNotification = {
      ...n,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    this.notifications.unshift(newNotif);
    this.notify();
    return newNotif;
  }

  public markNotificationAsRead(id: string): void {
    const n = this.notifications.find(item => item.id === id);
    if (n) {
      n.read = true;
      this.notify();
    }
  }

  public markAllNotificationsRead(): void {
    this.notifications.forEach(n => n.read = true);
    this.notify();
  }

  public getMessages(threadId?: string): EquipmentMessage[] {
    if (threadId) {
      return this.messages.filter(m => m.threadId === threadId);
    }
    return [...this.messages];
  }

  public sendMessage(threadId: string, subject: string, content: string, recipientName: string): EquipmentMessage {
    const newMsg: EquipmentMessage = {
      id: `msg-${Date.now()}`,
      threadId,
      senderId: this.currentUser.id,
      senderName: this.currentUser.name,
      senderRole: this.currentUser.role === 'admin' ? 'Administrator' : this.currentUser.role === 'donor' ? 'Donor' : 'Requester',
      recipientName,
      subject,
      content,
      timestamp: 'Just now',
      read: false
    };
    this.messages.push(newMsg);
    this.notify();
    return newMsg;
  }

  // --- Stats Computation ---
  public getStats(): EquipmentHubStats {
    const totalListings = this.equipment.filter(e => !e.isArchived).length;
    const availableEquipment = this.equipment.filter(e => !e.isArchived && e.availableQuantity > 0).reduce((sum, e) => sum + e.availableQuantity, 0);
    const activeDonations = this.donations.filter(d => d.status !== 'Draft' && d.status !== 'Cancelled' && d.status !== 'Rejected').length;
    const totalDonations = this.donations.length;
    const donationsAwaitingReview = this.donations.filter(d => d.status === 'Pending Review' || d.status === 'Inspection Required').length;
    const pendingRequests = this.requests.filter(r => r.status === 'Submitted' || r.status === 'Under Review' || r.status === 'Matching Equipment').length;
    const activeRequests = this.requests.filter(r => r.status !== 'Fulfilled' && r.status !== 'Cancelled').length;
    const requestsAwaitingAction = this.requests.filter(r => r.status === 'Submitted' || r.status === 'Under Review' || r.status === 'Matching Equipment').length;
    const requestsFulfilled = this.requests.filter(r => r.status === 'Fulfilled').length;
    const itemsUnderInspection = this.equipment.filter(e => e.availabilityStatus === 'Pending Inspection').length + this.donations.filter(d => d.status === 'Inspection Required' || d.status === 'Pending Review').length;
    const itemsAwaitingReview = this.donations.filter(d => d.status === 'Inspection Required' || d.status === 'Pending Review').length;
    const reservationsPending = this.reservations.filter(res => res.status === 'Pending Approval').length;
    const completedDistributions = this.handovers.filter(h => h.status === 'Handover Confirmed' || h.status === 'Delivered' || h.status === 'Collected').length;

    return {
      totalListings,
      availableEquipment,
      activeDonations,
      totalDonations,
      donationsAwaitingReview,
      pendingRequests,
      activeRequests,
      requestsAwaitingAction,
      requestsFulfilled,
      itemsUnderInspection,
      itemsAwaitingReview,
      reservationsPending,
      completedDistributions
    };
  }

  public resetToDefault(): void {
    this.users = { ...DEMO_USERS };
    this.currentUser = { ...DEMO_USERS.admin };
    this.equipment = INITIAL_EQUIPMENT_ITEMS.map(e => ({
      ...e,
      quantityAvailable: e.availableQuantity ?? 1,
      quantityReserved: e.reservedQuantity ?? 0,
      location: `${e.locationCity}, ${e.locationArea}`
    }));
    this.donations = INITIAL_EQUIPMENT_DONATIONS.map(d => ({
      ...d,
      referenceNumber: d.id,
      imageUrl: d.photos?.[0] || 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600',
      submissionDate: d.submittedDate,
      collectionMethod: d.preferredCollection || d.collectionMethod || 'Free Hub Courier Pickup',
      accessories: (d.accessoriesIncluded || []).join(', ')
    }));
    this.requests = INITIAL_EQUIPMENT_REQUESTS.map(r => ({
      ...r,
      referenceNumber: r.id,
      equipmentNameOrSpec: r.equipmentName,
      deliveryPreference: r.pickupDeliveryPreference || r.deliveryPreference || 'Organization Delivery'
    }));
    this.reservations = [...INITIAL_RESERVATIONS];
    this.handovers = INITIAL_HANDOVERS.map(h => ({
      ...h,
      referenceNumber: h.id,
      recipientName: h.partyName,
      scheduledTimeWindow: h.scheduledTime,
      collectionType: h.method || 'Self-Pickup',
      area: h.locationArea,
      city: 'Bengaluru'
    }));
    this.notifications = INITIAL_NOTIFICATIONS.map(n => ({
      ...n,
      relatedReference: n.relatedId
    }));
    this.messages = [...INITIAL_MESSAGES];
    this.notify();
  }
}

export const equipmentService = new EquipmentService();
