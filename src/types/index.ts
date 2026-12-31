export type UserRole = 'patient' | 'doctor' | 'clinic' | 'admin' | 'hospital' | 'pharmacy' | 'bloodbank' | 'ambulance' | 'paramedic' | 'laboratory' | 'radiology' | 'equipment' | 'support';

export * from './clinic';

export interface PatientUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodGroup: string;
  abhaId?: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  avatar: string;
  status?: 'Active' | 'Suspended';
  registeredDate?: string;
  consultationsCount?: number;
  insuranceHolder?: boolean;
  dependentsCount?: number;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse / Paramedic' | 'Ambulance Paramedic' | 'Lab Phlebotomist' | 'Operations / FinOps';
  department: string;
  email: string;
  phone: string;
  qualification: string;
  licenseNo?: string;
  status: 'Active' | 'On Duty' | 'On Leave' | 'Verification Pending';
  avatar: string;
  rating?: number;
  shiftHours?: string;
  hospitalAffiliation?: string;
}

export interface DoctorUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  specialty: string;
  registrationNo: string;
  council: string;
  avatar: string;
  verificationStatus: 'verified' | 'pending' | 'rejected';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roleTitle: string;
  accessLevel: 'Super Admin' | 'Compliance Officer' | 'Operations Lead';
  lastLogin: string;
  twoFactorEnabled: boolean;
}

export type PatientScreen =
  | 'home'
  | 'doctors'
  | 'doctor-detail'
  | 'appointments'
  | 'telehealth'
  | 'lab-radiology'
  | 'pharmacy'
  | 'emergency'
  | 'blood-bank'
  | 'paramedical'
  | 'clinics'
  | 'yoga-wellness'
  | 'insurance'
  | 'records'
  | 'profile'
  | 'payments'
  | 'referrals'
  | 'share-settings'
  | 'support'
  | 'services';

export interface PatientServiceBooking {
  id: string;
  bookingRef: string;
  category: 'doctor' | 'laboratory' | 'paramedical' | 'equipment' | 'ambulance';
  categoryTitle: string;
  title: string;
  providerName: string;
  providerAvatar?: string;
  date: string;
  timeSlot: string;
  status: 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  fee: number;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  paymentMethod: string;
  mode: string;
  patientName: string;
  patientRelation?: string;
  notes?: string;
  prescription?: Prescription;
  appointmentId?: string;
}

export interface PaymentRecord {
  id: string;
  transactionRef: string;
  invoiceNo: string;
  category: 'Doctor Consultation' | 'Diagnostic Labs' | 'Pharmacy Order' | 'Ambulance SOS' | 'Medical Equipment' | 'Refund';
  serviceTitle: string;
  providerName: string;
  date: string;
  time: string;
  amount: number;
  paymentMethod: string;
  status: 'Successful' | 'Refunded' | 'Pending';
  taxInvoiceUrl?: string;
  breakdown: {
    serviceFee: number;
    platformFee: number;
    taxes: number;
    insuranceCoverage?: number;
  };
}

export type DoctorScreen =
  | 'dashboard'
  | 'calendar'
  | 'consultation'
  | 'appointments'
  | 'patients'
  | 'schedule'
  | 'earnings'
  | 'pharmacy-referrals'
  | 'profile'
  | 'support';

export interface DoctorScheduleConfig {
  slotDuration: number;
  videoSlotDuration: number;
  clinicSlotDuration: number;
  bufferDuration: number;
  customSlotDuration?: number;
  vacationMode: boolean;
  morningShift: { start: string; end: string; enabled: boolean };
  eveningShift: { start: string; end: string; enabled: boolean };
  days: Array<{
    day: string;
    enabled: boolean;
    morning: string;
    evening: string;
    mode: 'Both' | 'Video Only' | 'Clinic Only' | 'None';
  }>;
}

export interface PharmacyPartner {
  id: string;
  name: string;
  brand: string;
  address: string;
  city: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  deliveryTimeMins: number;
  commissionPerRx: number; // in INR
  pointsPerReferral: number;
  verifiedStatus: 'Verified Partner' | 'Preferred Network';
  phone: string;
  licensedPharmacist: string;
  stockStatus: 'Full Stock' | 'High Availability';
}

export interface PharmacyReferralRecord {
  id: string;
  pharmacyName: string;
  patientName: string;
  patientPhone: string;
  rxId: string;
  date: string;
  time: string;
  pointsEarned: number;
  status: 'Prescription Dispensed' | 'Processing Delivery' | 'Pending Verification';
  payoutValue: number;
}

export interface UserReferralRecord {
  id: string;
  refereeName: string;
  refereePhone: string;
  date: string;
  status: 'Joined & ABHA Linked' | 'First Booking Completed' | 'Invite Sent';
  pointsAwarded: number;
  bonusDiscountGiven: number;
}

export type AdminScreen =
  | 'dashboard'
  | 'verifications'
  | 'users'
  | 'payments'
  | 'staff'
  | 'reviews'
  | 'support'
  | 'settings';

export interface Doctor {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  subSpecialty?: string;
  qualification: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  hospitalAffiliation: string;
  clinicAddress: string;
  languages: string[];
  bio: string;
  availability: {
    nextSlot: string;
    todaySlots: string[];
    tomorrowSlots: string[];
  };
  verificationStatus: 'verified' | 'pending' | 'rejected';
  registrationNo: string;
  council: string;
  documentsSubmitted?: {
    licenseDocUrl: string;
    degreeDocUrl: string;
    identityProofUrl: string;
    submissionDate: string;
  };
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  patientRelation: 'Self' | 'Spouse' | 'Child' | 'Parent';
  date: string;
  timeSlot: string;
  type: 'video' | 'in-clinic';
  status: 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  fee: number;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  paymentMethod: string;
  symptoms: string;
  prescription?: Prescription;
  notes?: string;
}

export interface Prescription {
  id: string;
  issuedAt: string;
  doctorName: string;
  diagnosis: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  advice: string;
}

export interface LabTest {
  id: string;
  title: string;
  category: 'Blood tests' | 'Urine tests' | 'Stool tests' | 'Microbiology tests' | 'Routine' | 'Cardiology' | 'Diabetes' | 'Radiology' | 'Women Health';
  labName: string;
  rating: number;
  price: number;
  originalPrice: number;
  tatHours: number; // turn around time
  sampleType: string;
  fastingRequired: boolean;
  homeCollectionAvailable: boolean;
  testsIncludedCount: number;
  description: string;
  purpose?: string;
  examples?: string[];
}

export interface Medicine {
  id: string;
  name: string;
  manufacturer: string;
  dosage: string;
  packageSize: string;
  price: number;
  originalPrice: number;
  requiresPrescription: boolean;
  category: 'Pain Relief' | 'Cardio' | 'Antibiotics' | 'Vitamins' | 'Diabetes' | 'Respiratory';
  inStock: boolean;
  imageUrl: string;
}

export interface BloodDonor {
  id: string;
  name: string;
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  age: number;
  location: string;
  distanceKm: number;
  lastDonationDate: string;
  isAvailable: boolean;
  verifiedDonor: boolean;
  phoneMasked: string;
}

export interface BloodBank {
  id: string;
  name: string;
  location: string;
  address: string;
  distanceKm: number;
  contactNumber: string;
  inventory: Record<string, number>; // units available per blood group
  operatingHours: string;
  isGovernmentCertified: boolean;
}

export interface Ambulance {
  id: string;
  vehicleNumber: string;
  type: 'Basic Life Support (BLS)' | 'Advanced Cardiac Life Support (ACLS)' | 'Patient Transport' | 'Neonatal Care';
  provider: string;
  driverName: string;
  driverPhone: string;
  currentLocation: string;
  etaMinutes: number;
  status: 'available' | 'dispatched' | 'en-route' | 'arrived';
  equipment: string[];
}

export * from './support';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'appointment' | 'prescription' | 'verification' | 'emergency' | 'billing';
  unread: boolean;
  roleTarget: 'all' | 'patient' | 'doctor' | 'admin';
}

export interface InsurancePolicy {
  policyNo: string;
  provider: string;
  policyHolder: string;
  coverageAmount: number;
  claimRemaining: number;
  validTill: string;
  status: 'Active' | 'Expiring Soon' | 'Under Claim';
  cashlessHospitalsCount: number;
}

export interface InsuranceClaim {
  id: string;
  claimNumber: string;
  type: 'Cashless Hospitalization' | 'OPD Diagnostics' | 'Emergency Inpatient' | 'Prescription Reimbursement';
  patientName: string;
  hospitalName: string;
  date: string;
  claimedAmount: number;
  approvedAmount: number;
  status: 'Settled' | 'Under Review' | 'Pre-Auth Approved' | 'Documents Required';
  eobUrl?: string;
  description: string;
}

export interface MedicalEquipment {
  id: string;
  name: string;
  category: 'Oxygen & Airway' | 'Beds & Mobility' | 'Monitoring & ICU' | 'Emergency Cardiac';
  image: string;
  specifications: string[];
  rentPerDay: number;
  rentPerMonth: number;
  buyPrice: number;
  securityDeposit: number;
  deliveryTime: string;
  technicianSetup: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
}

export interface ReviewItem {
  id: string;
  targetId: string;
  targetType: 'doctor' | 'hospital';
  targetName: string;
  patientName: string;
  patientAvatar?: string;
  rating: number;
  date: string;
  consultationType?: string;
  comment: string;
  tags: string[];
  helpfulCount: number;
  isVerifiedPatient: boolean;
}

export interface HospitalFacility {
  id: string;
  name: string;
  location: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  departments: string[];
  bedCount: number;
  cashlessTPA: boolean;
  emergencyOpen24x7: boolean;
  image: string;
  accreditation: string;
  phone: string;
}

// ==========================================
// BLOOD BANK MODULE TYPES & DATA MODELS
// ==========================================

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type BloodComponent =
  | 'Whole Blood'
  | 'Packed Red Blood Cells (PRBC)'
  | 'Platelets'
  | 'Fresh Frozen Plasma (FFP)'
  | 'Cryoprecipitate';

export type BloodRequestPriority = 'Critical' | 'Urgent' | 'Routine';

export type BloodRequestStatus =
  | 'New'
  | 'Under Review'
  | 'Accepted'
  | 'Partially Fulfilled'
  | 'Awaiting Stock'
  | 'Ready for Dispatch'
  | 'Dispatched'
  | 'Completed'
  | 'Rejected'
  | 'Cancelled';

export interface BloodRequestTimelineEvent {
  stage: string;
  timestamp: string;
  actor: string;
  note: string;
}

export interface BloodRequestHospitalRef {
  hospitalName: string;
  hospitalAddress?: string;
  department?: string;
  ipdOrCaseNumber: string;
  doctorName: string;
  doctorRegistration: string;
  doctorContact?: string;
  prescriptionVerified: boolean;
  referenceNotes?: string;
}

export interface BloodRequest {
  id: string;
  requesterType: 'Hospital' | 'Patient (Hospital Referred)';
  priority: BloodRequestPriority;
  hospitalId: string;
  hospitalName: string;
  hospitalAddress: string;
  department: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorContact: string;
  doctorRegistration: string;
  bloodGroup: BloodGroup;
  component: BloodComponent;
  unitsRequested: number;
  unitsAllocated: number;
  requestedAt: string;
  requiredBy: string;
  deadlineMinutesRemaining: number;
  clinicalIndication: string;
  deliveryLocation: string;
  status: BloodRequestStatus;
  patientRef: {
    maskedName: string;
    patientId: string;
    ageGender: string;
    bloodGroupConfirmed: BloodGroup;
    abhaMasked: string;
    crossmatchStatus: 'Pending' | 'Compatible' | 'In Process' | 'Emergency Uncrossmatched';
    antibodyScreen: 'Negative' | 'Positive' | 'Not Performed';
    attendantName?: string;
    attendantContact?: string;
  };
  hospitalReference?: BloodRequestHospitalRef;
  specialRequirements?: string[];
  timeline: BloodRequestTimelineEvent[];
  dispatchDetails?: {
    vehicleNumber: string;
    driverName: string;
    driverPhone: string;
    coldBoxTemp: string;
    dispatchTime: string;
    handoverConfirmedAt?: string;
    handoverRecipientName?: string;
  };
  rejectionReason?: string;
}

export interface BloodInventoryItem {
  id: string;
  bloodGroup: BloodGroup;
  component: BloodComponent;
  availableUnits: number;
  reservedUnits: number;
  unitsAvailableForAllocation: number;
  collectionDate: string;
  expiryDate: string;
  storageTemp: string;
  storageLocation: string;
  stockStatus: 'Available' | 'Low Stock' | 'Critical Shortage' | 'Near Expiry' | 'Quarantined';
  quarantinedUnits: number;
}

export interface BloodBankInstitution {
  id: string;
  name: string;
  type: 'Hospital' | 'Trauma Centre';
  location: string;
  distanceKm: number;
  coordinates: { x: number; y: number }; // Simulated percentage on canvas/map
  authorizedContact: string;
  contactPhone: string;
  activeRequestsCount: number;
  criticalRequestsCount: number;
  fulfillmentRate: number;
  lastRequestDate: string;
  accreditationStatus?: string;
}

export interface BloodBankDoctor {
  id: string;
  name: string;
  hospitalName: string;
  department: string;
  specialty: string;
  registrationNumber: string;
  contactPhone: string;
  activeRequestsCount: number;
}

export interface BloodBankAlert {
  id: string;
  type: 'critical_request' | 'deadline_approaching' | 'low_stock' | 'status_change';
  title: string;
  message: string;
  timestamp: string;
  priority: 'critical' | 'high' | 'medium';
  read: boolean;
  relatedRequestId?: string;
}

export interface BloodBankDispatchRecord {
  id: string;
  requestId: string;
  hospitalName: string;
  bloodGroup: BloodGroup;
  component: BloodComponent;
  unitsCount: number;
  dispatchTime: string;
  vehicleNumber: string;
  driverName: string;
  coldBoxTemperature: string;
  status: 'In Transit' | 'Delivered' | 'Handover Confirmed';
  recipientStaff?: string;
}

export interface BloodBankAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
  details: string;
  severity: 'info' | 'warning' | 'critical';
}

// ==========================================
// AMBULANCE MODULE TYPES & DATA MODELS
// ==========================================

export type AmbulanceRequestSource = 'Patient' | 'Hospital' | 'Doctor' | 'Clinic';

export type AmbulancePriority = 'Critical' | 'Urgent' | 'Routine';

export type AmbulanceCategory =
  | 'Advanced Life Support (ALS)'
  | 'Basic Life Support (BLS)'
  | 'Patient Transport Ambulance'
  | 'Neonatal Intensive Care (NICU)';

export type AmbulanceTripStatus =
  | 'Available'
  | 'Assigned'
  | 'En Route to Pickup'
  | 'Arrived at Scene'
  | 'Patient Onboard'
  | 'En Route to Hospital'
  | 'Handover Completed'
  | 'Assignment Closed';

export interface AmbulanceTimelineEvent {
  stage: string;
  timestamp: string;
  actor: string;
  note: string;
}

export interface AmbulanceMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isCrew?: boolean;
}

export interface AmbulanceEmergencyRequest {
  id: string;
  source: AmbulanceRequestSource;
  priority: AmbulancePriority;
  callerName: string;
  callerPhone: string;
  requesterTitle?: string;
  institutionName?: string;
  pickupAddress: string;
  pickupLandmark: string;
  pickupCoordinates: { x: number; y: number }; // Simulated percentage on map canvas
  destinationFacility: string;
  destinationWard: string;
  destinationAddress: string;
  destinationCoordinates: { x: number; y: number };
  emergencyType: string;
  symptomsDescription: string;
  patientCount: number;
  patientRef?: {
    name: string;
    ageGender: string;
    maskedAbha?: string;
    knownAlerts?: string[];
    mobility: 'Stretcher Required' | 'Wheelchair' | 'Walking Ambulation';
  };
  requiredAmbulanceType: AmbulanceCategory;
  requiredEquipment: string[];
  distanceKm: number;
  etaMinutes: number;
  requestedAt: string;
  status: 'Pending' | 'Accepted' | 'En Route to Pickup' | 'Arrived at Scene' | 'Patient Onboard' | 'En Route to Hospital' | 'Handover Completed' | 'Declined' | 'Cancelled';
  declineReason?: string;
  assignedAmbulanceId?: string;
  timeline: AmbulanceTimelineEvent[];
  messages: AmbulanceMessage[];
}

export interface AmbulanceVehicleProfile {
  id: string;
  registrationNumber: string;
  category: AmbulanceCategory;
  equipmentChecklist: { item: string; status: 'Operational' | 'Warning' | 'Checked'; details?: string }[];
  oxygenPsi: number;
  fuelLevel: number;
  driverName: string;
  driverPhone: string;
  paramedicName: string;
  paramedicCert: string;
  baseStation: string;
  currentLocationName: string;
  serviceArea: string;
  dutyStatus: 'On Duty (Online)' | 'Off Duty (Offline)' | 'On Break';
}

// ==========================================
// PARAMEDIC MOBILE INTERFACE TYPES
// ==========================================

export type ParamedicDutyStatus = 'On Duty' | 'Off Duty' | 'On Break';

export type ParamedicTab = 'home' | 'assignments' | 'patients' | 'notifications' | 'profile' | 'support';

export type EmergencyPriority = 'Critical' | 'Urgent' | 'Routine';

export type ParamedicWorkflowStage =
  | 'Assignment Received'
  | 'Assignment Accepted'
  | 'Arrived at Scene'
  | 'Patient Assessed'
  | 'Patient Onboard'
  | 'En Route to Hospital'
  | 'Handover Completed'
  | 'Refused Transport'
  | 'No Patient Found'
  | 'Cancelled';

export interface ParamedicProfile {
  paramedicId: string;
  staffId: string;
  name: string;
  certification: string;
  licenseNumber: string;
  organization: string;
  assignedAmbulanceId: string;
  ambulanceRegistration: string;
  shiftHours: string;
  dutyStatus: ParamedicDutyStatus;
  avatar: string;
  phone: string;
  stationBase: string;
}

export interface VitalSignReading {
  id: string;
  timestamp: string;
  stageLabel: 'Initial at Scene' | 'During Transport' | 'Pre-Handover' | 'Ad-hoc Assessment';
  gcsTotal: number;
  gcsEye: number;
  gcsVerbal: number;
  gcsMotor: number;
  avpu: 'Alert' | 'Voice' | 'Pain' | 'Unresponsive';
  heartRate: number; // bpm
  systolicBp: number; // mmHg
  diastolicBp: number; // mmHg
  respiratoryRate: number; // breaths/min
  spo2: number; // %
  fio2Type: 'Room Air' | 'Nasal Cannula 4L' | 'Non-Rebreather 12-15L' | 'BVM / Ventilator';
  temperature: number; // Celsius
  bloodGlucose?: number; // mg/dL
  painScore: number; // 0 - 10
  pupils: 'PEARL (Normal)' | 'Sluggish' | 'Pinpoint' | 'Dilated Non-reactive' | 'Unequal';
  notes?: string;
  recordedBy: string;
  isSimulatedDemo?: boolean;
}

export interface CareIntervention {
  id: string;
  timestamp: string;
  category: 'First Aid' | 'Oxygen Therapy' | 'Wound Care' | 'CPR & Resuscitation' | 'Medication' | 'Monitoring';
  title: string;
  details: string;
  dosageOrFlow?: string;
  protocolCode?: string;
  patientResponse: string;
  staffName: string;
}

export interface PatientEmergencyAssessment {
  caseId: string;
  patientName: string;
  isIdentityKnown: boolean;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  presentingComplaint: string;
  historyOfPresentIllness: string;
  allergies: string[];
  chronicConditions: string[];
  airwayStatus: 'Patent' | 'Obstructed' | 'Adjunct Placed (OPA/NPA)' | 'Endotracheal Tube';
  breathingObservations: string;
  circulationObservations: string;
  traumaFindings?: string;
  assessmentNotes: string;
  assessedAt: string;
  vitalsLog: VitalSignReading[];
  careInterventions: CareIntervention[];
}

export interface RestrictedPatientHistory {
  patientId: string;
  name: string;
  ageGender: string;
  abhaId?: string;
  knownAllergies: string[];
  chronicConditions: string[];
  currentMedications: { name: string; dosage: string; frequency: string }[];
  pastPrescriptions: { date: string; doctor: string; diagnosis: string; medicines: string[] }[];
  recentLabReports: { date: string; testName: string; result: string; normalRange: string }[];
  previousAdmissions: { date: string; hospital: string; dischargeSummary: string }[];
  emergencyContact: { name: string; relation: string; phone: string };
  isAuthorized: boolean;
  authorizationTimestamp?: string;
}

export interface HospitalHandoverRecord {
  id: string;
  incidentId: string;
  caseId: string;
  patientName: string;
  departureTime: string;
  arrivalTime: string;
  receivingHospital: string;
  receivingDepartment: string;
  receivingProfessionalName: string;
  receivingProfessionalRole: string;
  receivingPin: string;
  sbarSituation: string;
  sbarBackground: string;
  sbarAssessment: string;
  sbarRecommendation: string;
  conditionChange: 'Significantly Improved' | 'Stable' | 'Critical / Unchanged' | 'Deteriorated';
  handoverCompletedAt?: string;
  status: 'Pending Sign-off' | 'Completed' | 'Draft';
  notes: string;
}

export interface ParamedicNotification {
  id: string;
  incidentId: string;
  category:
  | 'New Assignment'
  | 'Emergency Update'
  | 'Hospital Destination Change'
  | 'Patient Status Update'
  | 'Dispatcher Message'
  | 'Handover Reminder'
  | 'Assignment Cancellation';
  priority: EmergencyPriority;
  requestingOrg: string;
  location: string;
  patientCount: number;
  emergencyType: string;
  assignedAmbulance: string;
  requiredResponseTime: string;
  timestamp: string;
  timeAgo: string;
  isRead: boolean;
  isAcknowledged: boolean;
  message: string;
}

export interface ParamedicAssignment {
  id: string; // INC-2026-881
  incidentId: string;
  priority: EmergencyPriority;
  status: ParamedicWorkflowStage;
  emergencyType: string;
  reportedDescription: string;
  requestingOrg: string;
  callerContact: string;
  assignedAmbulanceId: string;
  assignedAmbulanceReg: string;
  pickupLocation: {
    address: string;
    landmark: string;
    coordinates: { x: number; y: number };
  };
  destinationHospital: {
    name: string;
    department: string;
    address: string;
    coordinates: { x: number; y: number };
  };
  etaMinutes: number;
  distanceKm: number;
  assignedAt: string;
  patientAssessment: PatientEmergencyAssessment;
  restrictedHistory?: RestrictedPatientHistory;
  handoverRecord: HospitalHandoverRecord;
  timeline: { stage: ParamedicWorkflowStage; timestamp: string; note: string; actor: string }[];
  notes: string;
}

// ==========================================
// Patient Data Sharing & Consent Management
// ==========================================

export type ConsentExpiryOption = '24_hours' | '7_days' | '30_days' | 'until_revoked';

export interface DataCategoryItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  summary?: string;
  badge?: string;
  badgeColor?: string;
  details?: Record<string, any>;
}

export interface DataCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  isSensitive?: boolean;
  defaultChecked: boolean;
  items: DataCategoryItem[];
}

export interface RecipientEntity {
  id: string;
  name: string;
  type: 'doctor' | 'hospital';
  specialtyOrType: string;
  affiliationOrAddress: string;
  avatar?: string;
  rating?: number;
  phone?: string;
  verified?: boolean;
  registrationId?: string;
}

export interface PatientConsentGrant {
  id: string;
  patientId: string;
  recipientId: string;
  recipientName: string;
  recipientType: 'doctor' | 'hospital';
  recipientSpecialty: string;
  recipientAvatar?: string;
  grantedAt: string;
  expiryOption: ConsentExpiryOption;
  expiresAt: string;
  status: 'active' | 'revoked' | 'expired';
  // Map of categoryId -> boolean (whether category is shared)
  permittedCategories: Record<string, boolean>;
  // Map of categoryId -> array of itemIds that are permitted
  permittedItems: Record<string, string[]>;
  lastModifiedAt: string;
  confirmedVia: 'OTP' | 'Password';
}



