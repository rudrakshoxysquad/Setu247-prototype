export type ImagingModality = 
  | 'X-ray / Radiography'
  | 'CT Scan'
  | 'MRI'
  | 'Ultrasound'
  | 'Mammography'
  | 'Nuclear Medicine'
  | 'DEXA Scan'
  | 'Interventional Radiology';

export type BodyRegion = 
  | 'Head & Brain'
  | 'Chest & Thorax'
  | 'Abdomen & Pelvis'
  | 'Spine & Musculoskeletal'
  | 'Cardiovascular & Vascular'
  | 'Breast'
  | 'Obstetrics & Gynecology'
  | 'Dental & Maxillofacial'
  | 'Full Body';

export interface ImagingServiceItem {
  id: string;
  name: string;
  modality: ImagingModality;
  bodyRegion: BodyRegion;
  cptCode: string;
  price: number;
  originalPrice?: number;
  turnaroundTime: string; // e.g. "2 hours", "12 hours", "24 hours"
  durationMinutes: number; // scan acquisition duration
  fastingRequired: boolean;
  fastingHours?: number;
  contrastRequirement: 'None' | 'Oral Contrast' | 'IV Iodinated' | 'IV Gadolinium' | 'Oral & IV';
  preparationInstructions: string;
  clinicalIndications: string[];
  contraindications: string[];
  screeningReminders: string[];
  equipment: string;
  isAvailable: boolean;
  radiationExposure?: 'None' | 'Low' | 'Moderate' | 'High';
}

export interface ImagingOrder {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  patientPhone: string;
  patientAbhaId?: string;
  referringDoctorId: string;
  referringDoctorName: string;
  referringDoctorSpecialty: string;
  modality: ImagingModality;
  examinationId: string;
  examinationName: string;
  bodyRegion: BodyRegion;
  laterality?: 'Left' | 'Right' | 'Bilateral' | 'Not Applicable';
  clinicalIndication: string;
  priority: 'Routine' | 'Urgent' | 'STAT';
  preferredDate: string;
  preferredTime: string;
  facility: string;
  equipment: string;
  preparationNotes?: string;
  contrastRequirement: 'None' | 'Oral Contrast' | 'IV Iodinated' | 'IV Gadolinium' | 'Oral & IV';
  status: 'scheduled' | 'checked_in' | 'in_progress' | 'report_pending' | 'completed' | 'cancelled';
  orderedAt: string;
  scheduledAt?: string;
  radiologistName?: string;
  reportSummary?: string;
  keyFindings?: string[];
  isCritical?: boolean;
}

export interface ImagingAppointment {
  id: string;
  orderId: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  patientPhone: string;
  examinationName: string;
  modality: ImagingModality;
  facility: string;
  equipment: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // e.g. "09:30 AM"
  durationMinutes: number;
  status: 'scheduled' | 'checked_in' | 'in_progress' | 'completed' | 'cancelled';
  preparationChecklist: string[];
  notes?: string;
}

export interface ImagingDashboardStats {
  totalOrders: number;
  scheduledExaminations: number;
  inProgressExaminations: number;
  reportsPending: number;
  reportsCompleted: number;
  urgentQueueCount: number;
  totalBillingRevenue: number;
  pendingInvoicesCount: number;
  activeDoctorReferralsCount: number;
}

export interface RadiologyUser {
  id: string;
  name: string;
  role: 'Chief Radiologist' | 'Senior Consultant Radiologist' | 'CT/MRI Lead Technologist' | 'Ultrasound Sonologist' | 'Imaging Receptionist & Billing';
  email: string;
  licenseNo: string;
  facilityName: string;
  aerbRegistrationNo: string;
  avatar: string;
  isAuthenticated: boolean;
}

export interface ImagingInvoiceItem {
  id: string;
  name: string;
  modality: ImagingModality;
  price: number;
  originalPrice?: number;
}

export interface ImagingInvoice {
  id: string;
  invoiceNo: string;
  orderId?: string;
  patientName: string;
  patientPhone: string;
  patientAbha?: string;
  date: string;
  time: string;
  items: ImagingInvoiceItem[];
  subtotal: number;
  discount: number;
  taxGst: number;
  totalAmount: number;
  paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Net Banking' | 'Cash' | 'TPA Cashless Insurance';
  paymentStatus: 'Paid' | 'Pending' | 'Insurance Pre-Auth Approved' | 'Refunded';
  transactionRef: string;
  insuranceDetails?: {
    policyNo: string;
    tpaProvider: string;
    preAuthApprovalNo: string;
    coPayAmount: number;
  };
}

export interface ImagingDoctorReferral {
  id: string;
  referralCode: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  hospitalOrClinic: string;
  patientName: string;
  patientPhone: string;
  modality: ImagingModality;
  referredExam: string;
  clinicalNotes: string;
  date: string;
  status: 'Prescription Issued' | 'Appointment Scheduled' | 'Scan Completed' | 'Report Dispatched';
  commissionAmount: number;
  rewardPoints: number;
  payoutSettled: boolean;
  payoutDate?: string;
}

