export interface ClinicBranch {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  operatingHours: string;
  assignedDoctorIds: string[];
  appointmentCount: number;
  status: 'Active' | 'Maintenance' | 'New';
  facilities: string[];
  slotDuration?: number;
  bufferDuration?: number;
}

export interface ClinicDoctor {
  id: string;
  name: string;
  specialty: string;
  registrationNumber: string;
  phone: string;
  email: string;
  avatar: string;
  qualification: string;
  experienceYears: number;
  consultationFee: number;
  assignedBranchIds: string[];
  workingDays: string[];
  workingHours: string;
  appointmentCount: number;
  rating: number;
  reviewCount: number;
  status: 'Active' | 'On Leave' | 'Inactive';
  bio?: string;
  slotDuration?: number;
  bufferDuration?: number;
}

export interface ClinicPatient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  emergencyContact: string;
  registrationDate: string;
  lastVisitDate: string;
  nextAppointmentDate: string;
  preferredBranchId: string;
  assignedDoctorId: string;
  medicalHistorySummary: string;
  allergies: string;
  notes: string;
}

export type ClinicAppointmentStatus =
  | 'Scheduled'
  | 'Confirmed'
  | 'Checked In'
  | 'In Consultation'
  | 'Completed'
  | 'Cancelled'
  | 'No Show';

export type AppointmentStatus = ClinicAppointmentStatus;

export interface ClinicAppointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  branchId: string;
  branchName: string;
  date: string;
  timeSlot: string;
  type: 'In-Clinic Consultation' | 'Follow-up Visit' | 'Diagnostic Review' | 'Telehealth';
  status: ClinicAppointmentStatus;
  fee: number;
  paymentStatus: 'Paid' | 'Pending' | 'Partial';
  symptoms: string;
  notes?: string;
  slotDuration?: number;
}

export interface ClinicPrescriptionItem {
  name: string;
  dosage: string;
  form: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Inhaler' | 'Drops';
  frequency: string;
  duration: string;
  instructions: string;
}

export interface ClinicPrescription {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorId: string;
  doctorName: string;
  appointmentId: string;
  branchId: string;
  issueDate: string;
  diagnosis: string;
  medicines: ClinicPrescriptionItem[];
  refillInfo: string;
  followUpNotes: string;
  status: 'Draft' | 'Active' | 'Dispensed' | 'Expired';
}

export interface ClinicInvoiceItem {
  description: string;
  amount: number;
  quantity: number;
}

export interface ClinicInvoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  appointmentId: string;
  doctorId: string;
  doctorName: string;
  branchId: string;
  branchName: string;
  issueDate: string;
  dueDate: string;
  items: ClinicInvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  paymentStatus: 'Paid' | 'Unpaid' | 'Partially Paid' | 'Overdue';
  paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Cash' | 'Insurance Co-pay' | 'Bank Transfer';
  notes?: string;
}

export type PharmacyReferralStatus =
  | 'Draft'
  | 'Sent'
  | 'Accepted'
  | 'Processing'
  | 'Ready for Collection'
  | 'Dispatched'
  | 'Completed'
  | 'Cancelled';

export interface ClinicPharmacyReferral {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  appointmentId: string;
  prescriptionId: string;
  pharmacyName: string;
  referralDate: string;
  medicinesSummary: string;
  deliveryPreference: 'Home Delivery' | 'Pharmacy Pickup';
  status: PharmacyReferralStatus;
  notes?: string;
}

export type LabReferralStatus =
  | 'Draft'
  | 'Sent'
  | 'Accepted'
  | 'Scheduled'
  | 'Sample Collection Pending'
  | 'Processing'
  | 'Report Available'
  | 'Completed'
  | 'Cancelled';

export interface ClinicLabReferral {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  appointmentId: string;
  labName: string;
  testNames: string[];
  referralDate: string;
  sampleCollectionPreference: 'Home Sample Collection' | 'Diagnostic Center Visit';
  branchId: string;
  status: LabReferralStatus;
  reportUrl?: string;
  notes?: string;
}

export interface ClinicNotification {
  id: string;
  type: 'appointment' | 'patient' | 'invoice' | 'referral' | 'verification' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  targetScreen?: string;
}

export interface ClinicProfile {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  specialties: string[];
  contactPerson: string;
  email: string;
  phone: string;
  emergencyLine: string;
  website: string;
  address: string;
  licenseNumber: string;
  accreditations: string[];
  operatingHours: string;
  holidays: string;
  consultationFeesRange: string;
  facilities: string[];
  policies: string[];
  verificationStatus: 'Verified' | 'Pending Verification';
}

export type ClinicScreen =
  | 'dashboard'
  | 'profile'
  | 'branches'
  | 'doctors'
  | 'patients'
  | 'appointments'
  | 'calendar'
  | 'prescriptions'
  | 'billing'
  | 'pharmacy-referrals'
  | 'lab-referrals'
  | 'notifications'
  | 'support'
  | 'settings';

export interface ClinicSlotConfig {
  defaultSlotDuration: number; // in mins: 10, 15, 20, 30, 45, 60, or custom
  bufferDuration: number; // in mins: 0, 5, 10, 15
  customSlotMinutes?: number;
  telehealthSlotDuration?: number;
  inClinicSlotDuration?: number;
  followUpSlotDuration?: number;
  diagnosticSlotDuration?: number;
  shiftTimings: {
    morningStart: string; // e.g. '09:00 AM'
    morningEnd: string;   // e.g. '01:00 PM'
    eveningStart: string; // e.g. '02:00 PM'
    eveningEnd: string;   // e.g. '07:00 PM'
  };
  branchOverrides?: Record<string, { slotDuration: number; bufferDuration: number }>;
  doctorOverrides?: Record<string, { slotDuration: number; bufferDuration: number }>;
}
