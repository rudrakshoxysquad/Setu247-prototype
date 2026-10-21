export type EquipmentCategory = 
  | 'Mobility and Daily Living'
  | 'Monitoring and Diagnostics'
  | 'Respiratory Care'
  | 'Hospital and Clinical Equipment'
  | 'Rehabilitation'
  | 'Other Equipment';

export type EquipmentCondition = 
  | 'New'
  | 'Excellent'
  | 'Good'
  | 'Fair'
  | 'Requires Inspection';

export type EquipmentAvailabilityStatus = 
  | 'Available Now'
  | 'Limited Stock'
  | 'Temporarily Reserved'
  | 'Pending Inspection'
  | 'Available Soon'
  | 'Unavailable';

export type EquipmentType = 
  | 'Donation' 
  | 'Transfer' 
  | 'Loan';

export interface EquipmentItem {
  id: string;
  name: string;
  category: EquipmentCategory;
  brand: string;
  model: string;
  serialNumber?: string;
  condition: EquipmentCondition;
  availabilityStatus: EquipmentAvailabilityStatus;
  totalQuantity: number;
  availableQuantity: number;
  quantityAvailable: number; // alias
  reservedQuantity: number;
  quantityReserved: number; // alias
  pendingInspectionQuantity: number;
  locationCity: string;
  locationArea: string;
  location: string; // alias
  equipmentType: EquipmentType;
  description: string;
  imageUrl: string;
  additionalImages?: string[];
  specifications: string | string[];
  accessories?: string;
  includedAccessories: string[];
  maintenanceInfo?: string;
  lastServiceDate?: string;
  calibrationStatus?: string;
  inspectionStatus?: string;
  eligibilityNotes?: string;
  requiresProfessionalInstallation?: boolean;
  requiresClinicalSupervision?: boolean;
  donorOrganization: string;
  donorId?: string;
  donorType?: string;
  dateAdded?: string;
  dateListed?: string;
  pickupOptions?: ('Self-Pickup' | 'Volunteer Delivery' | 'Organization Transit')[];
  isArchived?: boolean;
}

export type DonationStatus = 
  | 'Draft'
  | 'Submitted'
  | 'Pending Review'
  | 'Inspection Required'
  | 'Approved'
  | 'Available'
  | 'Reserved'
  | 'Collected'
  | 'Distributed'
  | 'Rejected'
  | 'Cancelled';

export interface EquipmentDonation {
  id: string;
  referenceNumber?: string; // alias for id
  donorId: string;
  donorName: string;
  donorType: 'Individual Donor' | 'Hospital or Clinic' | 'Healthcare NGO / Nonprofit' | 'Medical Equipment Provider' | string;
  donorContact?: string;
  equipmentName: string;
  category: EquipmentCategory;
  brand: string;
  model: string;
  quantity: number;
  condition: EquipmentCondition;
  yearPurchased?: number | string;
  serialNumber?: string;
  description: string;
  accessories?: string;
  accessoriesIncluded?: string[];
  photos?: string[];
  imageUrl?: string;
  ownershipConfirmed?: boolean;
  knownDefects?: string;
  lastMaintenanceDate?: string;
  lastServiceDate?: string;
  isFunctional: boolean;
  professionalAssessmentNeeded?: boolean;
  specialHandling?: string;
  city: string;
  area: string;
  preferredCollection?: 'Pickup' | 'Drop-off' | string;
  collectionMethod?: string;
  availableDates: string;
  status: DonationStatus;
  submittedDate: string;
  submissionDate?: string; // alias
  inspectionNotes?: string;
  adminNotes?: string;
  matchedListingId?: string;
  donorNotes?: string;
  statusHistory: { status: DonationStatus; date: string; note?: string; notes?: string }[];
}

export type RequestStatus = 
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'More Information Required'
  | 'Matching Equipment'
  | 'Approved'
  | 'Ready for Collection'
  | 'Out for Delivery'
  | 'Fulfilled'
  | 'Unavailable'
  | 'Cancelled';

export interface EquipmentRequest {
  id: string;
  referenceNumber?: string; // alias
  requesterId: string;
  requesterName: string;
  requesterType: 'Individual Requester / Patient Caregiver' | 'Hospital or Clinic' | 'Healthcare NGO / Nonprofit' | 'Medical Equipment Provider' | 'Individual Patient' | 'Individual Caregiver' | 'Hospital' | 'Healthcare NGO' | 'Community Clinic' | string;
  organizationName?: string;
  category: EquipmentCategory;
  equipmentName: string;
  equipmentNameOrSpec?: string; // alias
  quantityRequired: number;
  purpose: string;
  intendedSetting: 'Home Care' | 'Clinic' | 'Hospital' | 'Rehabilitation' | 'Community Care';
  requiredByDate: string;
  preferredLocation: string;
  pickupDeliveryPreference?: 'Self-Pickup' | 'Delivery Requested' | 'Any' | string;
  deliveryPreference?: string; // alias
  budgetRange?: string;
  additionalRequirements?: string;
  contactPreference: 'Phone' | 'Email' | 'Platform Messages' | 'WhatsApp';
  status: RequestStatus;
  submittedDate: string;
  submissionDate?: string;
  matchedEquipmentId?: string;
  matchedEquipmentName?: string;
  matchProposedAt?: string;
  matchApprovedByAdmin?: boolean;
  matchAcceptedByRequester?: boolean;
  adminNotes?: string;
  statusHistory: { status: RequestStatus; date: string; note?: string; notes?: string }[];
}

export interface ReservationRecord {
  id: string;
  equipmentId: string;
  equipmentName: string;
  requesterId: string;
  requesterName: string;
  quantity: number;
  preferredDate: string;
  deliveryMethod: 'Self-Pickup' | 'Organization Delivery';
  status: 'Pending Approval' | 'Approved' | 'Ready' | 'Collected' | 'Cancelled';
  requestedAt: string;
}

export type HandoverStatus = 
  | 'Awaiting Scheduling'
  | 'Scheduled'
  | 'Ready for Collection'
  | 'In Transit'
  | 'Delivered'
  | 'Collected'
  | 'Handover Confirmed'
  | 'Rescheduled'
  | 'Cancelled';

export interface HandoverRecord {
  id: string;
  referenceId: string;
  referenceNumber?: string; // alias
  type: 'Donation Pickup' | 'Request Distribution' | string;
  equipmentName: string;
  quantity: number;
  partyName: string;
  recipientName?: string; // alias
  contactPhone: string;
  method?: 'Self-Pickup' | 'Organization Delivery' | 'Volunteer Transport' | string;
  collectionType?: string; // alias
  scheduledDate: string;
  scheduledTime: string;
  scheduledTimeWindow?: string; // alias
  locationArea: string;
  area?: string; // alias
  city?: string; // alias
  specialTransportRequirements?: string;
  status: HandoverStatus;
  contactInstructions?: string;
  notes?: string;
}

export interface EquipmentNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  relatedType: 'donation' | 'request' | 'handover' | 'inventory';
  relatedId?: string;
  relatedReference?: string;
}

export interface EquipmentMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderRole: 'Requester' | 'Donor' | 'Hub Coordinator' | 'Administrator' | string;
  recipientName: string;
  subject: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export type EquipmentUserRole = 'donor' | 'requester' | 'organization' | 'admin' | 'hospital' | 'ngo' | 'provider';
export type EquipmentHubRole = EquipmentUserRole;

export interface EquipmentHubUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  accountType: 'Individual Donor' | 'Individual Requester / Patient Caregiver' | 'Hospital or Clinic' | 'Healthcare NGO / Nonprofit' | 'Medical Equipment Provider' | 'Hub Administrator' | string;
  role: EquipmentHubRole;
  organizationName?: string;
  organizationType?: string;
  serviceArea?: string;
  city: string;
  state: string;
  address?: string;
  preferredContact?: 'Email' | 'Phone' | 'App' | string;
  verificationStatus: 'Not Submitted' | 'Under Review' | 'Verified';
  avatar: string;
  isAuthenticated: boolean;
}

export interface EquipmentHubStats {
  totalListings: number;
  availableEquipment: number;
  activeDonations: number;
  totalDonations: number;
  donationsAwaitingReview: number;
  pendingRequests: number;
  activeRequests: number;
  requestsAwaitingAction: number;
  requestsFulfilled: number;
  itemsUnderInspection: number;
  itemsAwaitingReview: number;
  reservationsPending: number;
  completedDistributions: number;
}
