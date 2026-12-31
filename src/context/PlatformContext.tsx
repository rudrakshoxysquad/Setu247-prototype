import React, { createContext, useContext, useState } from 'react';
import {
  UserRole,
  PatientScreen,
  DoctorScreen,
  AdminScreen,
  Doctor,
  Appointment,
  PatientServiceBooking,
  Prescription,
  SupportTicket,
  NotificationItem,
  Medicine,
  InsurancePolicy,
  PaymentRecord,
  ReviewItem,
  HospitalFacility,
  PatientUser,
  DoctorUser,
  DoctorScheduleConfig,
  AdminUser,
  StaffMember,
  PharmacyPartner,
  PharmacyReferralRecord,
  UserReferralRecord,
  PatientConsentGrant,
  RecipientEntity,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  SupportMessage,
  SupportTimelineEvent,
  HelpArticle,
  SLAConfigItem,
  DemoSupportAgent
} from '../types';
import {
  INITIAL_DOCTORS,
  INITIAL_APPOINTMENTS,
  INITIAL_SERVICE_BOOKINGS,
  INITIAL_NOTIFICATIONS,
  MOCK_INSURANCE,
  MOCK_MEDICINES,
  INITIAL_PAYMENT_RECORDS,
  INITIAL_HOSPITALS,
  INITIAL_REVIEWS,
  DEFAULT_PATIENT_USER,
  DEFAULT_DOCTOR_USER,
  DEFAULT_ADMIN_USER,
  INITIAL_PATIENT_USERS,
  INITIAL_STAFF_MEMBERS,
  INITIAL_PHARMACY_PARTNERS,
  INITIAL_PHARMACY_REFERRALS,
  INITIAL_USER_REFERRALS,
  DEFAULT_DOCTOR_SCHEDULE_CONFIG
} from '../mock/mockData';
import {
  INITIAL_SUPPORT_TICKETS,
  MOCK_SUPPORT_TICKETS,
  DEFAULT_SLA_CONFIGS,
  DEMO_SUPPORT_AGENTS
} from '../mock/supportMockData';
import {
  DEFAULT_RECIPIENTS,
  INITIAL_PATIENT_CONSENTS
} from '../mock/consentMockData';

interface CartItem {
  medicine: Medicine;
  quantity: number;
}

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

interface EmergencyDispatchState {
  isActive: boolean;
  type: string;
  hospital: string;
  location: string;
  etaMinutes: number;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
  status: 'Locating Unit' | 'Dispatched' | 'En Route' | 'Arrived' | 'Completed';
}

interface PlatformContextType {
  // Roles & View
  role: UserRole;
  setRole: (role: UserRole) => void;
  patientViewMode: 'mobile-frame' | 'responsive';
  setPatientViewMode: (mode: 'mobile-frame' | 'responsive') => void;

  // Screen Navigation
  patientScreen: PatientScreen;
  setPatientScreen: (screen: PatientScreen) => void;
  doctorScreen: DoctorScreen;
  setDoctorScreen: (screen: DoctorScreen) => void;
  adminScreen: AdminScreen;
  setAdminScreen: (screen: AdminScreen) => void;

  // Doctors & Providers
  doctors: Doctor[];
  selectedDoctorId: string | null;
  setSelectedDoctorId: (id: string | null) => void;
  verifyDoctor: (id: string, status: 'verified' | 'rejected') => void;

  // Appointments & Service Bookings
  appointments: Appointment[];
  selectedAppointmentId: string | null;
  setSelectedAppointmentId: (id: string | null) => void;
  bookAppointment: (newApt: Omit<Appointment, 'id'>) => Appointment;
  cancelAppointment: (id: string) => void;
  completeAppointmentConsultation: (aptId: string, prescription: Prescription) => void;
  rescheduleAppointment: (id: string, newDate: string, newTimeSlot: string) => void;

  // Doctor Schedule & Customizable Slot Configuration
  doctorScheduleConfig: DoctorScheduleConfig;
  updateDoctorScheduleConfig: (config: Partial<DoctorScheduleConfig>) => void;
  serviceBookings: PatientServiceBooking[];
  bookService: (newBooking: Omit<PatientServiceBooking, 'id' | 'bookingRef'>) => PatientServiceBooking;
  cancelServiceBooking: (id: string) => void;

  // Support & Helpdesk
  tickets: SupportTicket[];
  createTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'slaRemainingMinutes' | 'messages' | 'timeline'> & { initialMessage?: string }) => SupportTicket;
  replyToTicket: (ticketId: string, message: string, senderName: string, senderRole: any, isInternalNote?: boolean) => void;
  addInternalNote: (ticketId: string, noteText: string, authorName: string) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus, note?: string) => void;
  assignTicketAgent: (ticketId: string, agent: DemoSupportAgent) => void;
  updateTicketPriority: (ticketId: string, priority: TicketPriority) => void;
  resolveTicket: (id: string, resolutionNote?: string) => void;
  slaConfigs: SLAConfigItem[];
  updateSLAConfig: (priority: TicketPriority, targetMinutes: number) => void;

  // Pharmacy Cart
  cart: CartItem[];
  addToCart: (med: Medicine) => void;
  removeFromCart: (medId: string) => void;
  clearCart: () => void;

  // Emergency & Ambulance
  emergencyDispatch: EmergencyDispatchState | null;
  triggerEmergencyAmbulance: (type: string, hospital: string, location: string) => void;
  cancelEmergencyAmbulance: () => void;

  // Blood Request Demo
  bloodRequestActive: { bloodGroup: string; units: number; hospital: string } | null;
  createBloodRequest: (bloodGroup: string, units: number, hospital: string) => void;
  clearBloodRequest: () => void;

  // Payments & Invoices
  paymentRecords: PaymentRecord[];
  addPaymentRecord: (record: Omit<PaymentRecord, 'id' | 'transactionRef' | 'invoiceNo'>) => PaymentRecord;

  // Reviews & Hospitals
  reviews: ReviewItem[];
  hospitals: HospitalFacility[];
  addReview: (review: Omit<ReviewItem, 'id' | 'date' | 'helpfulCount'>) => void;
  deleteReview: (reviewId: string) => void;
  upvoteReview: (reviewId: string) => void;
  selectedHospitalId: string | null;
  setSelectedHospitalId: (id: string | null) => void;

  // Registered Citizens / Users Management
  registeredUsers: PatientUser[];
  toggleUserStatus: (userId: string) => void;

  // Staff & Team Management
  staffMembers: StaffMember[];
  toggleStaffDutyStatus: (staffId: string) => void;

  // Insurance
  insurance: InsurancePolicy;

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;

  // Authentication & Session
  patientAuth: {
    isAuthenticated: boolean;
    user: PatientUser | null;
  };
  loginPatient: (user?: Partial<PatientUser>) => void;
  registerPatient: (details: { name: string; email: string; phone: string; bloodGroup: string; abhaId?: string; age: number; gender: 'Male' | 'Female' | 'Other' }) => void;
  logoutPatient: () => void;

  doctorAuth: {
    isAuthenticated: boolean;
    user: DoctorUser | null;
  };
  loginDoctor: (user?: Partial<DoctorUser>) => void;
  registerDoctor: (details: { name: string; email: string; phone?: string; specialty: string; registrationNo: string; council: string; consultationFee?: number; clinicAddress?: string; experienceYears?: number; qualification?: string }) => void;
  logoutDoctor: () => void;

  adminAuth: {
    isAuthenticated: boolean;
    user: AdminUser | null;
  };
  loginAdmin: (user?: Partial<AdminUser>) => void;
  logoutAdmin: () => void;

  clinicAuth: {
    isAuthenticated: boolean;
    user: {
      clinicId: string;
      name: string;
      contactPerson: string;
      email: string;
      phone: string;
      licenseNumber: string;
      role: string;
      verificationStatus: 'Verified' | 'Pending Verification';
    } | null;
  };
  loginClinic: (user?: any) => void;
  logoutClinic: () => void;

  // AI Chatbot Drawer
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (type: 'success' | 'info' | 'warning' | 'error', title: string, message?: string) => void;
  removeToast: (id: string) => void;

  // Referrals & Reward Points System
  doctorRewardPoints: number;
  patientRewardPoints: number;
  doctorReferralCode: string;
  patientReferralCode: string;
  pharmacyPartners: PharmacyPartner[];
  pharmacyReferrals: PharmacyReferralRecord[];
  userReferrals: UserReferralRecord[];
  referPharmacyPrescription: (pharmacyId: string, patientName: string, notes?: string) => void;
  onboardNewPharmacy: (pharmacyData: { name: string; city: string; phone: string; address: string; brand: string }) => void;
  redeemDoctorPoints: (points: number, rewardTitle: string) => void;
  referAppToUser: (friendName: string, friendPhone: string) => void;
  redeemPatientPoints: (points: number, benefitTitle: string) => void;

  // Patient Data Sharing & Consent Management
  patientConsents: PatientConsentGrant[];
  availableRecipients: RecipientEntity[];
  savePatientConsent: (consent: PatientConsentGrant) => void;
  revokePatientConsent: (recipientIdOrConsentId: string) => void;
  getConsentForRecipient: (recipientId: string) => PatientConsentGrant | undefined;

  // Ecosystem Demo Reset
  resetAllDemoData: () => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('patient');
  const [patientViewMode, setPatientViewMode] = useState<'mobile-frame' | 'responsive'>('mobile-frame');

  const [patientScreen, setPatientScreen] = useState<PatientScreen>('home');
  const [doctorScreen, setDoctorScreen] = useState<DoctorScreen>('dashboard');
  const [adminScreen, setAdminScreen] = useState<AdminScreen>('dashboard');

  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>('doc-1');

  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>('apt-101');
  const [doctorScheduleConfig, setDoctorScheduleConfig] = useState<DoctorScheduleConfig>(DEFAULT_DOCTOR_SCHEDULE_CONFIG);
  const [serviceBookings, setServiceBookings] = useState<PatientServiceBooking[]>(INITIAL_SERVICE_BOOKINGS);

  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_SUPPORT_TICKETS);
  const [slaConfigs, setSLAConfigs] = useState<SLAConfigItem[]>(DEFAULT_SLA_CONFIGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [cart, setCart] = useState<CartItem[]>([
    { medicine: MOCK_MEDICINES[0], quantity: 1 }
  ]);

  // Reviews & Hospitals State
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [hospitals, setHospitals] = useState<HospitalFacility[]>(INITIAL_HOSPITALS);
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | null>('hosp-1');

  const addReview = (newRev: Omit<ReviewItem, 'id' | 'date' | 'helpfulCount'>) => {
    const review: ReviewItem = {
      ...newRev,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0
    };
    setReviews(prev => [review, ...prev]);

    if (newRev.targetType === 'doctor') {
      setDoctors(prev => prev.map(doc => {
        if (doc.id === newRev.targetId) {
          const newCount = doc.reviewCount + 1;
          const newRating = Number(((doc.rating * doc.reviewCount + newRev.rating) / newCount).toFixed(2));
          return { ...doc, reviewCount: newCount, rating: newRating };
        }
        return doc;
      }));
    } else if (newRev.targetType === 'hospital') {
      setHospitals(prev => prev.map(hosp => {
        if (hosp.id === newRev.targetId) {
          const newCount = hosp.reviewCount + 1;
          const newRating = Number(((hosp.rating * hosp.reviewCount + newRev.rating) / newCount).toFixed(2));
          return { ...hosp, reviewCount: newCount, rating: newRating };
        }
        return hosp;
      }));
    }

    showToast('success', 'Verified Review Published', `Your feedback for ${newRev.targetName} was submitted.`);
  };

  const upvoteReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r));
    showToast('info', 'Helpful Vote Recorded', 'Marked feedback as helpful.');
  };

  const deleteReview = (reviewId: string) => {
    const rev = reviews.find(r => r.id === reviewId);
    if (!rev) return;

    setReviews(prev => prev.filter(r => r.id !== reviewId));

    if (rev.targetType === 'doctor') {
      setDoctors(prev => prev.map(doc => {
        if (doc.id === rev.targetId) {
          const remaining = reviews.filter(r => r.targetId === doc.id && r.id !== reviewId);
          const newCount = remaining.length;
          const newRating = newCount > 0
            ? Number((remaining.reduce((sum, r) => sum + r.rating, 0) / newCount).toFixed(2))
            : 5.0;
          return { ...doc, reviewCount: newCount, rating: newRating };
        }
        return doc;
      }));
    } else if (rev.targetType === 'hospital') {
      setHospitals(prev => prev.map(hosp => {
        if (hosp.id === rev.targetId) {
          const remaining = reviews.filter(r => r.targetId === hosp.id && r.id !== reviewId);
          const newCount = remaining.length;
          const newRating = newCount > 0
            ? Number((remaining.reduce((sum, r) => sum + r.rating, 0) / newCount).toFixed(2))
            : 5.0;
          return { ...hosp, reviewCount: newCount, rating: newRating };
        }
        return hosp;
      }));
    }

    showToast('warning', 'Review Moderated & Removed', `Review by ${rev.patientName} for ${rev.targetName} was deleted.`);
  };

  // Registered Citizens State
  const [registeredUsers, setRegisteredUsers] = useState<PatientUser[]>(INITIAL_PATIENT_USERS);

  const toggleUserStatus = (userId: string) => {
    setRegisteredUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'Suspended' ? 'Active' : 'Suspended';
        showToast('info', 'User Status Updated', `${u.name}'s account marked as ${nextStatus}.`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Staff Members State
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(INITIAL_STAFF_MEMBERS);

  const toggleStaffDutyStatus = (staffId: string) => {
    setStaffMembers(prev => prev.map(s => {
      if (s.id === staffId) {
        const nextStatus = s.status === 'On Duty' ? 'Active' : s.status === 'Active' ? 'On Leave' : 'On Duty';
        showToast('info', 'Staff Duty Status Updated', `${s.name} is now marked ${nextStatus}.`);
        return { ...s, status: nextStatus };
      }
      return s;
    }));
  };

  const [emergencyDispatch, setEmergencyDispatch] = useState<EmergencyDispatchState | null>(null);
  const [bloodRequestActive, setBloodRequestActive] = useState<{ bloodGroup: string; units: number; hospital: string } | null>(null);
  const [insurance] = useState<InsurancePolicy>(MOCK_INSURANCE);
  const [paymentRecords, setPaymentRecords] = useState<PaymentRecord[]>(INITIAL_PAYMENT_RECORDS);

  // Authentication States - Default to logged out
  const [patientAuth, setPatientAuth] = useState<{ isAuthenticated: boolean; user: PatientUser | null }>({
    isAuthenticated: false,
    user: null
  });

  const [doctorAuth, setDoctorAuth] = useState<{ isAuthenticated: boolean; user: DoctorUser | null }>({
    isAuthenticated: false,
    user: null
  });

  const [adminAuth, setAdminAuth] = useState<{ isAuthenticated: boolean; user: AdminUser | null }>({
    isAuthenticated: false,
    user: null
  });

  const loginPatient = (userOverrides?: Partial<PatientUser>) => {
    const user = { ...DEFAULT_PATIENT_USER, ...userOverrides };
    setPatientAuth({ isAuthenticated: true, user });
    showToast('success', `Welcome Back, ${user.name}!`, 'User Login verified.');
  };

  const registerPatient = (details: { name: string; email: string; phone: string; bloodGroup: string; abhaId?: string; age: number; gender: 'Male' | 'Female' | 'Other' }) => {
    const newUser: PatientUser = {
      id: `pat-${Date.now()}`,
      name: details.name,
      email: details.email,
      phone: details.phone,
      bloodGroup: details.bloodGroup,
      abhaId: details.abhaId || `91-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
      age: details.age,
      gender: details.gender,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: 'Active',
      registeredDate: new Date().toISOString().split('T')[0],
      consultationsCount: 0,
      insuranceHolder: false,
      dependentsCount: 0
    };
    setPatientAuth({ isAuthenticated: true, user: newUser });
    setRegisteredUsers(prev => [newUser, ...prev]);
    showToast('success', `Welcome to Setu247, ${newUser.name}!`, 'User Registration complete. Account activated.');
  };

  const logoutPatient = () => {
    setPatientAuth({ isAuthenticated: false, user: null });
    showToast('info', 'User Logout', 'You have been logged out of your account.');
  };

  const loginDoctor = (userOverrides?: Partial<DoctorUser>) => {
    const user = { ...DEFAULT_DOCTOR_USER, ...userOverrides };
    setDoctorAuth({ isAuthenticated: true, user });
    showToast('success', `Welcome Dr. ${user.name.replace(/^Dr\.\s*/, '')}`, 'Medical Council credentials verified. Consultation room open.');
  };

  const registerDoctor = (details: { name: string; email: string; phone?: string; specialty: string; registrationNo: string; council: string; consultationFee?: number; clinicAddress?: string; experienceYears?: number; qualification?: string }) => {
    const newDocId = `doc-${Date.now()}`;
    const newDoctorUser: DoctorUser = {
      id: newDocId,
      name: details.name.startsWith('Dr.') ? details.name : `Dr. ${details.name}`,
      email: details.email,
      phone: details.phone || '+91 98000 12345',
      specialty: details.specialty,
      registrationNo: details.registrationNo,
      council: details.council,
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
      verificationStatus: 'pending'
    };

    const newDoctorEntity: Doctor = {
      id: newDocId,
      name: newDoctorUser.name,
      avatar: newDoctorUser.avatar,
      specialty: details.specialty,
      qualification: details.qualification || 'MBBS, MD',
      experienceYears: details.experienceYears || 8,
      rating: 5.0,
      reviewCount: 0,
      consultationFee: details.consultationFee || 750,
      hospitalAffiliation: 'Setu247 Affiliated Network',
      clinicAddress: details.clinicAddress || 'Setu247 Telehealth & Clinical Center',
      languages: ['English', 'Hindi'],
      bio: `Board-certified ${details.specialty} specialist practicing under ${details.council}.`,
      availability: {
        nextSlot: 'Today at 04:00 PM',
        todaySlots: ['04:00 PM', '05:00 PM'],
        tomorrowSlots: ['10:00 AM', '11:30 AM']
      },
      verificationStatus: 'pending',
      registrationNo: details.registrationNo,
      council: details.council,
      documentsSubmitted: {
        licenseDocUrl: '#',
        degreeDocUrl: '#',
        identityProofUrl: '#',
        submissionDate: new Date().toISOString().split('T')[0]
      }
    };

    setDoctors(prev => [newDoctorEntity, ...prev]);
    setDoctorAuth({ isAuthenticated: true, user: newDoctorUser });
    showToast('success', 'Provider Application Submitted', 'Registration received! Submitted to Super Admin for council verification.');
  };

  const logoutDoctor = () => {
    setDoctorAuth({ isAuthenticated: false, user: null });
    showToast('info', 'Doctor Session Ended', 'Signed out of Doctor Consultation Room.');
  };

  const loginAdmin = (userOverrides?: Partial<AdminUser>) => {
    const user = { ...DEFAULT_ADMIN_USER, ...userOverrides };
    setAdminAuth({ isAuthenticated: true, user });
    showToast('success', 'Terminal Access Granted', '2FA verified. Super Admin Operations & Governance Console unlocked.');
  };

  const logoutAdmin = () => {
    setAdminAuth({ isAuthenticated: false, user: null });
    showToast('warning', 'Admin Console Locked', 'Super Admin session terminated and audit-logged.');
  };

  const DEFAULT_CLINIC_USER = {
    clinicId: 'clinic-careplus-01',
    name: 'CarePlus Multi-Specialty Clinics & Polyclinics',
    contactPerson: 'Dr. Arvind Mehta (Chief Medical Director)',
    email: 'director@careplusclinics.setu247.com',
    phone: '+91 (022) 4892-1100',
    licenseNumber: 'CLN-2024-MH-8921',
    role: 'Clinic Super Admin',
    verificationStatus: 'Verified' as const
  };

  const [clinicAuth, setClinicAuth] = useState<{ isAuthenticated: boolean; user: typeof DEFAULT_CLINIC_USER | null }>({
    isAuthenticated: true,
    user: DEFAULT_CLINIC_USER
  });

  const loginClinic = (userOverrides?: any) => {
    const user = { ...DEFAULT_CLINIC_USER, ...userOverrides };
    setClinicAuth({ isAuthenticated: true, user });
    showToast('success', 'Clinic Session Authenticated', `Logged in as ${user.name}`);
  };

  const logoutClinic = () => {
    setClinicAuth({ isAuthenticated: false, user: null });
    showToast('info', 'Clinic Session Ended', 'Signed out of Clinic Portal.');
  };

  // Referral & Reward Points States
  const [doctorRewardPoints, setDoctorRewardPoints] = useState<number>(2450);
  const [patientRewardPoints, setPatientRewardPoints] = useState<number>(850);
  const [pharmacyPartners, setPharmacyPartners] = useState<PharmacyPartner[]>(INITIAL_PHARMACY_PARTNERS);
  const [pharmacyReferrals, setPharmacyReferrals] = useState<PharmacyReferralRecord[]>(INITIAL_PHARMACY_REFERRALS);
  const [userReferrals, setUserReferrals] = useState<UserReferralRecord[]>(INITIAL_USER_REFERRALS);

  const doctorReferralCode = 'DRPRIYA-PHARMA-2026';
  const patientReferralCode = 'ARJUN2026';

  const referPharmacyPrescription = (pharmacyId: string, patientName: string, notes?: string) => {
    const pharma = pharmacyPartners.find(p => p.id === pharmacyId) || pharmacyPartners[0];
    const points = pharma.pointsPerReferral || 150;
    const newRef: PharmacyReferralRecord = {
      id: `ref-ph-${Date.now()}`,
      pharmacyName: pharma.name,
      patientName: patientName || 'Patient',
      patientPhone: '+91 98765 43210',
      rxId: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      pointsEarned: points,
      status: 'Prescription Dispensed',
      payoutValue: points
    };
    setPharmacyReferrals(prev => [newRef, ...prev]);
    setDoctorRewardPoints(prev => prev + points);
    showToast('success', `Pharmacy Referral Logged (+${points} Pts)`, `Prescription routed to ${pharma.brand}. Credited ${points} Doctor Points to your wallet!`);
  };

  const onboardNewPharmacy = (data: { name: string; city: string; phone: string; address: string; brand: string }) => {
    const newPharma: PharmacyPartner = {
      id: `pharma-${Date.now()}`,
      name: data.name,
      brand: data.brand || data.name,
      address: data.address,
      city: data.city,
      distanceKm: 1.5,
      rating: 5.0,
      reviewCount: 1,
      deliveryTimeMins: 35,
      commissionPerRx: 150,
      pointsPerReferral: 150,
      verifiedStatus: 'Verified Partner',
      phone: data.phone,
      licensedPharmacist: 'Chief Pharmacist (NMC Registered)',
      stockStatus: 'Full Stock'
    };
    setPharmacyPartners(prev => [newPharma, ...prev]);
    setDoctorRewardPoints(prev => prev + 500);
    showToast('success', 'Pharmacy Partner Onboarded (+500 Pts)', `${data.name} invited! You earned 500 Doctor Reward Points.`);
  };

  const redeemDoctorPoints = (points: number, rewardTitle: string) => {
    if (doctorRewardPoints < points) {
      showToast('error', 'Insufficient Points', `You need ${points} points. Current balance is ${doctorRewardPoints} pts.`);
      return;
    }
    setDoctorRewardPoints(prev => prev - points);
    showToast('success', 'Points Redeemed Successfully!', `Redeemed ${points} points for "${rewardTitle}". Confirmation sent to email.`);
  };

  const referAppToUser = (friendName: string, friendPhone: string) => {
    const newRef: UserReferralRecord = {
      id: `usr-ref-${Date.now()}`,
      refereeName: friendName,
      refereePhone: friendPhone || '+91 98000 00000',
      date: new Date().toISOString().split('T')[0],
      status: 'Joined & ABHA Linked',
      pointsAwarded: 200,
      bonusDiscountGiven: 150
    };
    setUserReferrals(prev => [newRef, ...prev]);
    setPatientRewardPoints(prev => prev + 200);
    showToast('success', 'Referral Invite Sent! (+200 Health Pts)', `Credited 200 Health Points to your wallet for inviting ${friendName}. Friend gets ₹150 discount!`);
  };

  const redeemPatientPoints = (points: number, benefitTitle: string) => {
    if (patientRewardPoints < points) {
      showToast('error', 'Insufficient Health Points', `You need ${points} points. Current balance: ${patientRewardPoints} pts.`);
      return;
    }
    setPatientRewardPoints(prev => prev - points);
    showToast('success', 'Health Points Redeemed!', `Applied "${benefitTitle}". You saved ₹${points} on your healthcare order.`);
  };

  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addPaymentRecord = (record: Omit<PaymentRecord, 'id' | 'transactionRef' | 'invoiceNo'>): PaymentRecord => {
    const newRec: PaymentRecord = {
      ...record,
      id: 'pay-rec-' + (paymentRecords.length + 1),
      transactionRef: 'TXN-SETU-' + Math.floor(800000 + Math.random() * 199999),
      invoiceNo: 'INV-2026-' + Math.floor(10000 + Math.random() * 89999)
    };
    setPaymentRecords((prev) => [newRec, ...prev]);
    return newRec;
  };

  const showToast = (type: 'success' | 'info' | 'warning' | 'error', title: string, message?: string) => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const verifyDoctor = (id: string, status: 'verified' | 'rejected') => {
    setDoctors((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, verificationStatus: status } : doc))
    );
    showToast(
      status === 'verified' ? 'success' : 'error',
      status === 'verified' ? 'Provider Approved' : 'Provider Registration Rejected',
      `Doctor profile status updated to ${status}.`
    );
  };

  const bookAppointment = (newAptData: Omit<Appointment, 'id'>): Appointment => {
    const newId = 'apt-' + (100 + appointments.length + 1);
    const newAppointment: Appointment = {
      ...newAptData,
      id: newId
    };
    setAppointments((prev) => [newAppointment, ...prev]);

    // Automatically record payment in patient's payment ledger
    addPaymentRecord({
      category: 'Doctor Consultation',
      serviceTitle: `${newAppointment.type === 'video' ? 'Video Telehealth' : 'In-Clinic'} Consultation`,
      providerName: `${newAppointment.doctorName} (${newAppointment.doctorSpecialty})`,
      date: newAppointment.date,
      time: newAppointment.timeSlot,
      amount: newAppointment.fee,
      paymentMethod: newAppointment.paymentMethod,
      status: 'Successful',
      breakdown: {
        serviceFee: newAppointment.fee,
        platformFee: 0,
        taxes: 0,
        insuranceCoverage: 0
      }
    });

    showToast('success', 'Appointment Confirmed & Paid!', `₹${newAppointment.fee} billed via ${newAppointment.paymentMethod}. Invoice generated.`);
    return newAppointment;
  };

  const cancelAppointment = (id: string) => {
    const targetApt = appointments.find((a) => a.id === id);
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: 'cancelled' } : apt))
    );

    if (targetApt) {
      addPaymentRecord({
        category: 'Refund',
        serviceTitle: `Refund for Cancelled Consultation (${targetApt.doctorName})`,
        providerName: 'Setu247 Payment Gateway',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: targetApt.fee,
        paymentMethod: targetApt.paymentMethod,
        status: 'Refunded',
        breakdown: {
          serviceFee: targetApt.fee,
          platformFee: 0,
          taxes: 0
        }
      });
    }

    showToast('warning', 'Appointment Cancelled', 'Refund of ₹' + (targetApt?.fee || '') + ' initiated to payment method.');
  };

  const completeAppointmentConsultation = (aptId: string, prescription: Prescription) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === aptId
          ? {
            ...apt,
            status: 'completed',
            prescription
          }
          : apt
      )
    );
    showToast('success', 'Consultation Concluded', 'Prescription generated & dispatched to patient digital health locker.');
  };

  const rescheduleAppointment = (id: string, newDate: string, newTimeSlot: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, date: newDate, timeSlot: newTimeSlot } : apt))
    );
    showToast('success', 'Appointment Rescheduled', `Consultation moved to ${newDate} at ${newTimeSlot}.`);
  };

  const updateDoctorScheduleConfig = (configOverrides: Partial<DoctorScheduleConfig>) => {
    setDoctorScheduleConfig((prev) => ({
      ...prev,
      ...configOverrides
    }));
  };

  const bookService = (newBookingData: Omit<PatientServiceBooking, 'id' | 'bookingRef'>): PatientServiceBooking => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    const prefix = newBookingData.category === 'laboratory'
      ? 'SETU-LAB'
      : newBookingData.category === 'paramedical'
      ? 'SETU-CARE'
      : newBookingData.category === 'equipment'
      ? 'SETU-EQ'
      : newBookingData.category === 'ambulance'
      ? 'SETU-AMB'
      : 'SETU-SRV';

    const newBooking: PatientServiceBooking = {
      ...newBookingData,
      id: `s-book-${Date.now()}`,
      bookingRef: `${prefix}-${randomNum}`
    };

    setServiceBookings((prev) => [newBooking, ...prev]);

    // Record in payment ledger
    addPaymentRecord({
      category: newBooking.category === 'laboratory'
        ? 'Diagnostic Labs'
        : newBooking.category === 'equipment'
        ? 'Medical Equipment'
        : newBooking.category === 'ambulance'
        ? 'Ambulance SOS'
        : 'Doctor Consultation',
      serviceTitle: newBooking.title,
      providerName: newBooking.providerName,
      date: newBooking.date,
      time: newBooking.timeSlot,
      amount: newBooking.fee,
      paymentMethod: newBooking.paymentMethod || 'UPI',
      status: 'Successful',
      breakdown: {
        serviceFee: newBooking.fee,
        platformFee: 0,
        taxes: 0,
        insuranceCoverage: 0
      }
    });

    showToast('success', 'Booking Confirmed!', `${newBooking.title} confirmed. Ref: ${newBooking.bookingRef}`);
    return newBooking;
  };

  const cancelServiceBooking = (id: string) => {
    const target = serviceBookings.find(b => b.id === id);
    setServiceBookings(prev =>
      prev.map(b => (b.id === id ? { ...b, status: 'cancelled' as const } : b))
    );
    if (target) {
      addPaymentRecord({
        category: 'Refund',
        serviceTitle: `Refund for Cancelled Service (${target.title})`,
        providerName: 'Setu247 Payment Gateway',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: target.fee,
        paymentMethod: target.paymentMethod,
        status: 'Refunded',
        breakdown: {
          serviceFee: target.fee,
          platformFee: 0,
          taxes: 0
        }
      });
    }
    showToast('warning', 'Booking Cancelled', 'Slot released. ₹' + (target?.fee || 0) + ' refund initiated.');
  };

  const createTicket = (
    ticketData: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'slaRemainingMinutes' | 'messages' | 'timeline'> & { initialMessage?: string }
  ): SupportTicket => {
    const id = `tick-${Date.now()}`;
    const ticketNumber = `SETU-TK-${Math.floor(8800 + Math.random() * 1000)}`;
    const now = new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const targetConfig = slaConfigs.find(s => s.priority === ticketData.priority) || slaConfigs[2];
    const slaTarget = targetConfig.targetMinutes;

    const initialMsg: SupportMessage[] = ticketData.initialMessage ? [
      {
        id: `msg-${Date.now()}`,
        senderName: ticketData.userName,
        senderRole: ticketData.userRole,
        senderAvatar: ticketData.userAvatar,
        message: ticketData.initialMessage,
        timestamp: now
      }
    ] : [];

    const initialTimeline: SupportTimelineEvent[] = [
      {
        id: `tl-${Date.now()}`,
        action: 'Ticket Created',
        actor: ticketData.userName,
        timestamp: now,
        details: `Created under ${ticketData.category} with ${ticketData.priority} Priority`
      }
    ];

    const newTicket: SupportTicket = {
      ...ticketData,
      id,
      ticketNumber,
      createdAt: now,
      updatedAt: now,
      slaTargetMinutes: slaTarget,
      slaRemainingMinutes: slaTarget,
      slaStatus: 'Within SLA',
      status: 'Open',
      assignedTo: ticketData.assignedTo || 'Unassigned',
      messages: initialMsg,
      timeline: initialTimeline
    };

    setTickets(prev => [newTicket, ...prev]);
    showToast('success', 'Support Ticket Submitted', `Ticket ${ticketNumber} created. Target SLA: ~${slaTarget} mins.`);
    return newTicket;
  };

  const replyToTicket = (
    ticketId: string,
    message: string,
    senderName: string,
    senderRole: any,
    isInternalNote = false
  ) => {
    const now = new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const newMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      senderName,
      senderRole,
      message,
      timestamp: now,
      isInternalNote
    };

    const newTimelineEvent: SupportTimelineEvent = {
      id: `tl-${Date.now()}`,
      action: isInternalNote ? 'Internal Note Added' : 'Reply Sent',
      actor: senderName,
      timestamp: now,
      details: isInternalNote ? 'Confidential note visible to Super Admin staff only' : message.slice(0, 60) + '...'
    };

    setTickets(prev =>
      prev.map(t => {
        if (t.id !== ticketId) return t;
        const currentMessages = t.messages || [];
        const currentTimeline = t.timeline || [];
        return {
          ...t,
          updatedAt: now,
          messages: [...currentMessages, newMsg],
          timeline: [...currentTimeline, newTimelineEvent],
          status: (!isInternalNote && senderRole !== 'admin') && t.status === 'Waiting for User' ? 'In Progress' : t.status
        };
      })
    );

    showToast(
      isInternalNote ? 'info' : 'success',
      isInternalNote ? 'Internal Audit Note Saved' : 'Reply Sent to Ticket',
      isInternalNote ? 'Note added to audit trail.' : `Message posted to conversation thread.`
    );
  };

  const addInternalNote = (ticketId: string, noteText: string, authorName: string) => {
    replyToTicket(ticketId, noteText, authorName, 'admin', true);
  };

  const updateTicketStatus = (ticketId: string, status: TicketStatus, note?: string) => {
    const now = new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    setTickets(prev =>
      prev.map(t => {
        if (t.id !== ticketId) return t;
        const timeline = t.timeline || [];
        const updatedTimeline: SupportTimelineEvent[] = [
          ...timeline,
          {
            id: `tl-${Date.now()}`,
            action: `Status Changed to ${status}`,
            actor: 'Super Admin Desk',
            timestamp: now,
            details: note || `Status transitioned to ${status}`
          }
        ];
        return {
          ...t,
          status,
          updatedAt: now,
          resolvedAt: status === 'Resolved' || status === 'Closed' ? now : t.resolvedAt,
          resolutionNote: note || t.resolutionNote,
          timeline: updatedTimeline
        };
      })
    );
    showToast('info', 'Ticket Status Updated', `Status changed to ${status}.`);
  };

  const assignTicketAgent = (ticketId: string, agent: DemoSupportAgent) => {
    const now = new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    setTickets(prev =>
      prev.map(t => {
        if (t.id !== ticketId) return t;
        const timeline = t.timeline || [];
        return {
          ...t,
          assignedTo: agent.name,
          assignedAgent: agent,
          updatedAt: now,
          timeline: [
            ...timeline,
            {
              id: `tl-${Date.now()}`,
              action: `Reassigned to ${agent.name}`,
              actor: 'Super Admin',
              timestamp: now,
              details: `Designated to ${agent.role}`
            }
          ]
        };
      })
    );
    showToast('success', 'Ticket Assigned', `Ticket assigned to ${agent.name} (${agent.role}).`);
  };

  const updateTicketPriority = (ticketId: string, priority: TicketPriority) => {
    const now = new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const config = slaConfigs.find(s => s.priority === priority);
    const target = config?.targetMinutes || 240;

    setTickets(prev =>
      prev.map(t => {
        if (t.id !== ticketId) return t;
        const timeline = t.timeline || [];
        return {
          ...t,
          priority,
          slaTargetMinutes: target,
          updatedAt: now,
          timeline: [
            ...timeline,
            {
              id: `tl-${Date.now()}`,
              action: `Priority Adjusted to ${priority}`,
              actor: 'Super Admin',
              timestamp: now,
              details: `SLA target recalibrated to ${target} minutes`
            }
          ]
        };
      })
    );
    showToast('warning', 'Priority Recalibrated', `Ticket priority set to ${priority} (${target} min SLA).`);
  };

  const resolveTicket = (id: string, resolutionNote?: string) => {
    updateTicketStatus(id, 'Resolved', resolutionNote || 'The ticket status has been marked as Resolved.');
  };

  const updateSLAConfig = (priority: TicketPriority, targetMinutes: number) => {
    setSLAConfigs(prev =>
      prev.map(s => s.priority === priority ? { ...s, targetMinutes } : s)
    );
    showToast('success', 'SLA Policy Updated', `${priority} target adjusted to ${targetMinutes} minutes.`);
  };

  const addToCart = (med: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.medicine.id === med.id);
      if (existing) {
        return prev.map((item) =>
          item.medicine.id === med.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { medicine: med, quantity: 1 }];
    });
    showToast('info', 'Added to Cart', `${med.name} added to your pharmacy order.`);
  };

  const removeFromCart = (medId: string) => {
    setCart((prev) => prev.filter((item) => item.medicine.id !== medId));
  };

  const clearCart = () => setCart([]);

  const triggerEmergencyAmbulance = (type: string, hospital: string, location: string) => {
    setEmergencyDispatch({
      isActive: true,
      type,
      hospital,
      location,
      etaMinutes: 6,
      driverName: 'Harpreet Singh (Paramedic Specialist)',
      driverPhone: '+91 98112-44210',
      vehicleNumber: 'DL-01-EA-9912',
      status: 'En Route'
    });
    showToast('error', 'EMERGENCY DISPATCH INITIATED', 'Rapid ACLS unit assigned. Sirens engaged. Tracking live.');
  };

  const cancelEmergencyAmbulance = () => {
    setEmergencyDispatch(null);
    showToast('info', 'Emergency Request Cancelled', 'Ambulance service stood down.');
  };

  const createBloodRequest = (bloodGroup: string, units: number, hospital: string) => {
    setBloodRequestActive({ bloodGroup, units, hospital });
    showToast('error', `URGENT BLOOD REQUEST: ${bloodGroup}`, `Broadcasted to verified donors and 4 network blood banks.`);
  };

  const clearBloodRequest = () => setBloodRequestActive(null);

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  // Patient Data Sharing & Consent Management State
  const [patientConsents, setPatientConsents] = useState<PatientConsentGrant[]>(INITIAL_PATIENT_CONSENTS);
  const [availableRecipients, setAvailableRecipients] = useState<RecipientEntity[]>(DEFAULT_RECIPIENTS);

  const savePatientConsent = (consent: PatientConsentGrant) => {
    setPatientConsents(prev => {
      const idx = prev.findIndex(c => c.recipientId === consent.recipientId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = consent;
        return next;
      }
      return [consent, ...prev];
    });
    showToast('success', 'Consent Settings Saved', `Data sharing permissions updated for ${consent.recipientName}.`);
  };

  const revokePatientConsent = (recipientIdOrConsentId: string) => {
    setPatientConsents(prev => prev.map(c => {
      if (c.id === recipientIdOrConsentId || c.recipientId === recipientIdOrConsentId) {
        return {
          ...c,
          status: 'revoked' as const,
          lastModifiedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return c;
    }));
    showToast('warning', 'Access Revoked Immediately', `Recipient can no longer access revoked patient medical data.`);
  };

  const getConsentForRecipient = (recipientId: string) => {
    return patientConsents.find(c => c.recipientId === recipientId && c.status === 'active');
  };

  const resetAllDemoData = () => {
    setDoctors(INITIAL_DOCTORS);
    setAppointments(INITIAL_APPOINTMENTS);
    setServiceBookings(INITIAL_SERVICE_BOOKINGS);
    setDoctorScheduleConfig(DEFAULT_DOCTOR_SCHEDULE_CONFIG);
    setTickets(MOCK_SUPPORT_TICKETS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setEmergencyDispatch(null);
    setBloodRequestActive(null);
    setSelectedDoctorId('doc-1');
    setSelectedAppointmentId('apt-101');
    setCart([{ medicine: MOCK_MEDICINES[0], quantity: 1 }]);
    setPaymentRecords(INITIAL_PAYMENT_RECORDS);
    setPatientConsents(INITIAL_PATIENT_CONSENTS);
    setAvailableRecipients(DEFAULT_RECIPIENTS);
    setPatientAuth({ isAuthenticated: false, user: null });
    setDoctorAuth({ isAuthenticated: false, user: null });
    setAdminAuth({ isAuthenticated: false, user: null });
    showToast('info', 'Demo Reset', 'All prototype data restored to initial state (portals logged out).');
  };

  return (
    <PlatformContext.Provider
      value={{
        role,
        setRole,
        patientViewMode,
        setPatientViewMode,
        patientScreen,
        setPatientScreen,
        doctorScreen,
        setDoctorScreen,
        adminScreen,
        setAdminScreen,
        doctors,
        selectedDoctorId,
        setSelectedDoctorId,
        verifyDoctor,
        appointments,
        selectedAppointmentId,
        setSelectedAppointmentId,
        bookAppointment,
        cancelAppointment,
        completeAppointmentConsultation,
        rescheduleAppointment,
        doctorScheduleConfig,
        updateDoctorScheduleConfig,
        serviceBookings,
        bookService,
        cancelServiceBooking,
        tickets,
        createTicket,
        replyToTicket,
        addInternalNote,
        updateTicketStatus,
        assignTicketAgent,
        updateTicketPriority,
        resolveTicket,
        slaConfigs,
        updateSLAConfig,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        emergencyDispatch,
        triggerEmergencyAmbulance,
        cancelEmergencyAmbulance,
        bloodRequestActive,
        createBloodRequest,
        clearBloodRequest,
        insurance,
        paymentRecords,
        addPaymentRecord,
        reviews,
        hospitals,
        addReview,
        deleteReview,
        upvoteReview,
        selectedHospitalId,
        setSelectedHospitalId,
        registeredUsers,
        toggleUserStatus,
        staffMembers,
        toggleStaffDutyStatus,
        patientAuth,
        loginPatient,
        registerPatient,
        logoutPatient,
        doctorAuth,
        loginDoctor,
        registerDoctor,
        logoutDoctor,
        adminAuth,
        loginAdmin,
        logoutAdmin,
        clinicAuth,
        loginClinic,
        logoutClinic,
        notifications,
        markNotificationAsRead,
        isAiDrawerOpen,
        setIsAiDrawerOpen,
        doctorRewardPoints,
        patientRewardPoints,
        doctorReferralCode,
        patientReferralCode,
        pharmacyPartners,
        pharmacyReferrals,
        userReferrals,
        referPharmacyPrescription,
        onboardNewPharmacy,
        redeemDoctorPoints,
        referAppToUser,
        redeemPatientPoints,
        toasts,
        showToast,
        removeToast,
        patientConsents,
        availableRecipients,
        savePatientConsent,
        revokePatientConsent,
        getConsentForRecipient,
        resetAllDemoData
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return context;
};
