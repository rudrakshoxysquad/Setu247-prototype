export type LabPriority = 'Routine' | 'Urgent' | 'STAT';

export type SampleStatus = 
  | 'ordered' 
  | 'sample_collected' 
  | 'sample_received' 
  | 'sample_rejected' 
  | 'in_testing' 
  | 'results_entered' 
  | 'verified' 
  | 'released' 
  | 'amended';

export type TestFlag = 'NORMAL' | 'LOW' | 'HIGH' | 'CRITICAL';

export type SampleRejectionReason = 
  | 'hemolyzed' 
  | 'insufficient_volume' 
  | 'wrong_container' 
  | 'clotted' 
  | 'labeling_error' 
  | 'other';

export interface ReferenceRangeRule {
  gender: 'All' | 'Male' | 'Female';
  minAge: number;
  maxAge: number;
  low: number;
  high: number;
  criticalLow?: number;
  criticalHigh?: number;
  displayRange: string;
}

export interface LabParameterDefinition {
  id: string;
  name: string;
  code: string;
  category: string;
  unit: string;
  sampleType: string;
  fastingRequired: boolean;
  tatHours: number;
  price: number;
  description: string;
  referenceRanges: ReferenceRangeRule[];
  deltaThresholdPercent: number; // default delta change alerting threshold
}

export interface TestResultItem {
  parameterId: string;
  parameterName: string;
  code: string;
  value: number | string;
  unit: string;
  referenceRangeDisplay: string;
  flag: TestFlag;
  previousValue?: number;
  previousDate?: string;
  deltaWarning?: boolean;
  deltaChangePercent?: number;
  clinicalHint?: string;
}

export interface UploadedReportAttachment {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  url?: string;
}

export interface LabOrder {
  id: string;
  barcode: string;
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
  sampleType: string;
  priority: LabPriority;
  status: SampleStatus;
  collectionTime: string;
  receivedTime?: string;
  verifiedTime?: string;
  releasedTime?: string;
  clinicalNotes?: string;
  technicianName?: string;
  pathologistName?: string;
  results: TestResultItem[];
  rejectionReason?: SampleRejectionReason;
  rejectionNotes?: string;
  recollectionRequested?: boolean;
  pathologistRemarks?: string;
  isAmended?: boolean;
  amendedReason?: string;
  amendedAt?: string;
  uploadedAttachments?: UploadedReportAttachment[];
  sharedWithPatient: boolean;
  labFacilityName: string;
  accreditationNumber: string;
}

export interface LabDashboardStats {
  pendingSamples: number;
  inProgress: number;
  awaitingVerification: number;
  criticalAlerts: number;
  completedToday: number;
  totalActive: number;
}

export interface LabUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Chief Pathologist' | 'Senior Lab Technician' | 'Lab Operations Director' | 'Phlebotomy Lead';
  facilityName: string;
  licenseNo: string;
  nablAccreditationNo: string;
  avatar: string;
  verificationStatus: 'verified' | 'pending';
}

export interface LabPackage {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Body' | 'Cardiac' | 'Diabetes & Renal' | 'Women Wellness' | 'Senior Citizen' | 'Fever & Infection';
  testCount: number;
  testsIncluded: string[];
  price: number;
  originalPrice: number;
  discountPercent: number;
  fastingRequired: boolean;
  fastingHours?: number;
  tatHours: number;
  homeCollectionEligible: boolean;
  sampleTypes: string[];
  popularBadge?: string;
  description: string;
}

export interface LabAppointment {
  id: string;
  bookingRef: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  patientPhone: string;
  patientAddress?: string;
  patientPincode?: string;
  type: 'center_visit' | 'home_collection';
  slotDate: string;
  timeSlot: string;
  packageOrTestNames: string[];
  sampleType: string;
  phlebotomistName?: string;
  phlebotomistPhone?: string;
  status: 'confirmed' | 'phlebotomist_assigned' | 'sample_collected' | 'completed' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'pay_on_collection';
  totalFee: number;
  specialInstructions?: string;
}

export interface LabDoctorReferral {
  id: string;
  referralCode: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  hospitalOrClinic: string;
  doctorPhone: string;
  patientName: string;
  patientPhone: string;
  referredTests: string[];
  date: string;
  commissionEarned: number;
  rewardPoints: number;
  status: 'Prescription Uploaded' | 'Sample Collected' | 'Results Verified' | 'Report Dispatched';
  clinicalNotes?: string;
  paymentSettled: boolean;
}

export interface LabInvoiceItem {
  id: string;
  description: string;
  category: 'Diagnostic Test' | 'Health Package' | 'Home Phlebotomy Fee' | 'Special Container';
  price: number;
  quantity: number;
}

export interface LabInvoice {
  id: string;
  invoiceNo: string;
  orderId?: string;
  appointmentId?: string;
  patientName: string;
  patientPhone: string;
  patientAbhaId?: string;
  date: string;
  time: string;
  items: LabInvoiceItem[];
  subtotal: number;
  discount: number;
  taxes: number; // GST
  netAmount: number;
  paymentMethod: 'UPI' | 'Credit / Debit Card' | 'Net Banking' | 'Cash' | 'Insurance / TPA Coverage';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  transactionRef?: string;
  billedBy: string;
}

