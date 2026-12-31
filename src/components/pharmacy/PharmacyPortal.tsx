import React, { useState, useMemo } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Pill,
  Search,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  KeyRound,
  FileText,
  Printer,
  Download,
  Eye,
  Plus,
  RefreshCw,
  LogOut,
  ChevronRight,
  Droplet,
  HeartPulse,
  Activity,
  FileCheck2,
  Lock,
  Smartphone,
  Send,
  Building2,
  Stethoscope,
  XCircle,
  FilePlus2,
  SlidersHorizontal,
  Bell,
  ArrowRight,
  Calendar,
  Layers,
  Store,
  Check,
  AlertCircle,
  Filter,
  UserCheck,
  Package,
  History,
  FileSpreadsheet,
  Award,
  Sparkles,
  HelpCircle,
  ExternalLink,
  LifeBuoy
} from 'lucide-react';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { INITIAL_PATIENT_USERS, INITIAL_PHARMACY_PARTNERS } from '../../mock/mockData';

// --- TYPES FOR PHARMACY PORTAL ---
export interface PharmacyPrescription {
  id: string;
  patientId: string;
  patientName: string;
  medicineName: string;
  genericName: string;
  strength: string;
  dosageForm: 'Tablet' | 'Capsule' | 'Syrup' | 'Inhaler' | 'Injection' | 'Softgel';
  dosage: string;
  frequency: string;
  route: string;
  duration: string;
  quantityPrescribed: number;
  quantityDispensed: number;
  refillsAllowed: number;
  refillsRemaining: number;
  datePrescribed: string;
  expiryDate: string;
  status: 'Active' | 'Dispensed' | 'Partially Dispensed' | 'Cancelled' | 'Expired';
  doctorName: string;
  doctorSpecialty: string;
  doctorHospital: string;
  doctorRegistrationNo: string;
  instructions: string;
  allergyWarning?: string;
  isHistorical?: boolean;
  dispensedBy?: string;
  dispensedDate?: string;
  batchNumber?: string;
}

export interface DoctorPharmacyReferral {
  id: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorHospital: string;
  doctorRegNo: string;
  patientId: string;
  patientName: string;
  referredPharmacyId: string;
  referredPharmacyName: string;
  pharmacyRegId: string;
  referralDate: string;
  status: 'Pending' | 'Active' | 'Completed' | 'Cancelled' | 'Expired';
  reasonNotes: string;
  linkedRxId: string;
}

export interface DispensingTransaction {
  id: string;
  rxId: string;
  patientId: string;
  patientName: string;
  medicineName: string;
  quantityDispensed: number;
  dispensingDate: string;
  pharmacistName: string;
  batchNumber: string;
  notes: string;
  status: 'Dispensed' | 'Partially Dispensed';
}

// --- INITIAL MOCK DATA SPECIFIC TO PHARMACY ---
const INITIAL_CURRENT_PRESCRIPTIONS: PharmacyPrescription[] = [
  {
    id: 'RX-APOLLO-9921',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Telma 40',
    genericName: 'Telmisartan Tablets IP',
    strength: '40 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Once Daily (Morning after food)',
    route: 'Oral',
    duration: '90 Days',
    quantityPrescribed: 90,
    quantityDispensed: 0,
    refillsAllowed: 2,
    refillsRemaining: 2,
    datePrescribed: '2026-10-15',
    expiryDate: '2026-12-15',
    status: 'Active',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Senior Consultant Cardiologist',
    doctorHospital: 'Apollo Heart Institute, New Delhi',
    doctorRegistrationNo: 'MCI-DL-2014-9921',
    instructions: 'Monitor blood pressure weekly. Maintain low sodium diet. Do not skip doses.',
    allergyWarning: undefined
  },
  {
    id: 'RX-APOLLO-9922',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Atorva 20',
    genericName: 'Atorvastatin Calcium Tablets IP',
    strength: '20 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Once Daily (Night at bedtime)',
    route: 'Oral',
    duration: '90 Days',
    quantityPrescribed: 90,
    quantityDispensed: 0,
    refillsAllowed: 2,
    refillsRemaining: 2,
    datePrescribed: '2026-10-15',
    expiryDate: '2026-12-15',
    status: 'Active',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Senior Consultant Cardiologist',
    doctorHospital: 'Apollo Heart Institute, New Delhi',
    doctorRegistrationNo: 'MCI-DL-2014-9921',
    instructions: 'Take after dinner. Avoid grapefruit products while taking this medication.',
    allergyWarning: undefined
  },
  {
    id: 'RX-APOLLO-9923',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Dolo 650',
    genericName: 'Paracetamol Tablets IP',
    strength: '650 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Thrice Daily (TDS) as needed',
    route: 'Oral',
    duration: '5 Days',
    quantityPrescribed: 15,
    quantityDispensed: 10,
    refillsAllowed: 0,
    refillsRemaining: 0,
    datePrescribed: '2026-10-02',
    expiryDate: '2026-11-02',
    status: 'Partially Dispensed',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'Consultant General Physician',
    doctorHospital: 'Fortis Memorial Clinical Center',
    doctorRegistrationNo: 'DMC-2018-4402',
    instructions: 'Take only if fever > 99.5°F or severe body ache. Max 3 tablets in 24 hours.',
    allergyWarning: undefined
  },
  {
    id: 'RX-APOLLO-9924',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Montair LC',
    genericName: 'Montelukast 10mg + Levocetirizine 5mg',
    strength: '10 mg / 5 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Once Daily at Bedtime (HS)',
    route: 'Oral',
    duration: '7 Days',
    quantityPrescribed: 7,
    quantityDispensed: 7,
    refillsAllowed: 0,
    refillsRemaining: 0,
    datePrescribed: '2026-10-02',
    expiryDate: '2026-11-02',
    status: 'Dispensed',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'Consultant General Physician',
    doctorHospital: 'Fortis Memorial Clinical Center',
    doctorRegistrationNo: 'DMC-2018-4402',
    instructions: 'For allergic rhinitis and dry nighttime cough. May cause mild drowsiness.',
    allergyWarning: undefined
  },
  {
    id: 'RX-WARN-9925',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Moxclav 625',
    genericName: 'Amoxicillin 500mg + Potassium Clavulanate 125mg',
    strength: '625 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Twice Daily',
    route: 'Oral',
    duration: '5 Days',
    quantityPrescribed: 10,
    quantityDispensed: 0,
    refillsAllowed: 0,
    refillsRemaining: 0,
    datePrescribed: '2026-09-20',
    expiryDate: '2026-10-05',
    status: 'Cancelled',
    doctorName: 'Dr. Rajesh Mehta',
    doctorSpecialty: 'Dermatology & General Care',
    doctorHospital: 'City Care Hospital',
    doctorRegistrationNo: 'DMC-2012-7719',
    instructions: 'Cancelled by clinician due to documented Penicillin allergy.',
    allergyWarning: 'CRITICAL CONTRAINDICATION: Patient has documented severe allergy to Penicillin & Amoxicillin (Beta-Lactams).'
  }
];

const INITIAL_PAST_PRESCRIPTIONS: PharmacyPrescription[] = [
  {
    id: 'RX-HIST-081',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Azee 500',
    genericName: 'Azithromycin Tablets IP',
    strength: '500 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Once Daily (1 hour before food)',
    route: 'Oral',
    duration: '3 Days',
    quantityPrescribed: 3,
    quantityDispensed: 3,
    refillsAllowed: 0,
    refillsRemaining: 0,
    datePrescribed: '2026-05-10',
    expiryDate: '2026-05-25',
    status: 'Dispensed',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'General Physician',
    doctorHospital: 'Fortis Memorial Clinical Center',
    doctorRegistrationNo: 'DMC-2018-4402',
    instructions: 'Take on an empty stomach with a full glass of water.',
    isHistorical: true,
    dispensedBy: 'MedPlus Chemists & Health Store',
    dispensedDate: '2026-05-10',
    batchNumber: 'BAT-AZ-2026-01'
  },
  {
    id: 'RX-HIST-082',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Pan 40',
    genericName: 'Pantoprazole Gastro-Resistant Tablets IP',
    strength: '40 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Once Daily (Morning before breakfast)',
    route: 'Oral',
    duration: '14 Days',
    quantityPrescribed: 14,
    quantityDispensed: 14,
    refillsAllowed: 0,
    refillsRemaining: 0,
    datePrescribed: '2026-01-05',
    expiryDate: '2026-01-25',
    status: 'Expired',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'General Physician',
    doctorHospital: 'Fortis Memorial Clinical Center',
    doctorRegistrationNo: 'DMC-2018-4402',
    instructions: 'Antacid prophylaxis.',
    isHistorical: true,
    dispensedBy: 'Apollo Pharmacy — 24x7 Express Hub',
    dispensedDate: '2026-01-05',
    batchNumber: 'BAT-PAN-2025-99'
  },
  {
    id: 'RX-HIST-083',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Cetzine 10',
    genericName: 'Cetirizine Dihydrochloride Tablets IP',
    strength: '10 mg',
    dosageForm: 'Tablet',
    dosage: '1 Tablet',
    frequency: 'Once Daily (Bedtime)',
    route: 'Oral',
    duration: '10 Days',
    quantityPrescribed: 10,
    quantityDispensed: 10,
    refillsAllowed: 0,
    refillsRemaining: 0,
    datePrescribed: '2026-02-14',
    expiryDate: '2026-03-01',
    status: 'Dispensed',
    doctorName: 'Dr. Rajesh Mehta',
    doctorSpecialty: 'Dermatology & Allergies',
    doctorHospital: 'Apex Skin Center',
    doctorRegistrationNo: 'DMC-2012-7719',
    instructions: 'Symptomatic relief for seasonal skin urticaria.',
    isHistorical: true,
    dispensedBy: 'Apollo Pharmacy — 24x7 Express Hub',
    dispensedDate: '2026-02-14',
    batchNumber: 'BAT-CET-2026-44'
  }
];

const INITIAL_DOCTOR_REFERRALS: DoctorPharmacyReferral[] = [
  {
    id: 'REF-DOC-PHARM-2026-081',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Senior Consultant Cardiologist',
    doctorHospital: 'Apollo Heart Institute, New Delhi',
    doctorRegNo: 'MCI-DL-2014-9921',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    referredPharmacyId: 'pharma-1',
    referredPharmacyName: 'Apollo Pharmacy — 24x7 Express Hub',
    pharmacyRegId: 'DL-PHARM-2020-0491',
    referralDate: '2026-10-15 03:30 PM',
    status: 'Active',
    reasonNotes: 'Patient requires ongoing 90-day maintenance cardiovascular therapy (Telmisartan + Atorvastatin). Referred to partner Apollo Pharmacy for verified cold-chain and doorstep delivery.',
    linkedRxId: 'RX-APOLLO-9921'
  },
  {
    id: 'REF-DOC-PHARM-2026-082',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'Consultant General Physician',
    doctorHospital: 'Fortis Memorial Clinical Center',
    doctorRegNo: 'DMC-2018-4402',
    patientId: 'pat-102',
    patientName: 'Pooja Sharma',
    referredPharmacyId: 'pharma-1',
    referredPharmacyName: 'Apollo Pharmacy — 24x7 Express Hub',
    pharmacyRegId: 'DL-PHARM-2020-0491',
    referralDate: '2026-10-14 11:20 AM',
    status: 'Completed',
    reasonNotes: 'Prenatal iron & calcium supplements with home delivery.',
    linkedRxId: 'RX-FORTIS-8812'
  },
  {
    id: 'REF-DOC-PHARM-2026-083',
    doctorName: 'Dr. Rajesh Mehta',
    doctorSpecialty: 'Dermatologist',
    doctorHospital: 'Apex Skin & Cosmetic Clinic',
    doctorRegNo: 'DMC-2012-7719',
    patientId: 'pat-104',
    patientName: 'Kavita Sundaram',
    referredPharmacyId: 'pharma-2',
    referredPharmacyName: 'MedPlus Chemists & Health Store',
    pharmacyRegId: 'DL-PHARM-2019-1120',
    referralDate: '2026-10-12 04:45 PM',
    status: 'Completed',
    reasonNotes: 'Topical retinoid and ceramide barrier repair cream.',
    linkedRxId: 'RX-SKIN-7710'
  }
];

const INITIAL_DISPENSING_LOGS: DispensingTransaction[] = [
  {
    id: 'DISP-2026-101',
    rxId: 'RX-APOLLO-9924',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Montair LC (10mg/5mg)',
    quantityDispensed: 7,
    dispensingDate: '2026-10-02 11:45 AM',
    pharmacistName: 'Ramesh Chander, B.Pharm',
    batchNumber: 'BAT-MLC-2026-90',
    notes: 'Prescribed full course dispensed. Advised patient to take at night.',
    status: 'Dispensed'
  },
  {
    id: 'DISP-2026-102',
    rxId: 'RX-APOLLO-9923',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    medicineName: 'Dolo 650 (Paracetamol 650mg)',
    quantityDispensed: 10,
    dispensingDate: '2026-10-02 11:46 AM',
    pharmacistName: 'Ramesh Chander, B.Pharm',
    batchNumber: 'BAT-DOLO-8821',
    notes: 'Partial dispensing: 10 tablets provided of 15 prescribed. 5 tablets remaining on prescription.',
    status: 'Partially Dispensed'
  }
];

export const PharmacyPortal: React.FC = () => {
  const { showToast } = usePlatform();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [loginPharmacyId, setLoginPharmacyId] = useState('PHARM-APOLLO-01');
  const [loginStaffId, setLoginStaffId] = useState('STF-PHARM-882');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);

  // Active Pharmacy Context
  const [selectedPharmacy, setSelectedPharmacy] = useState(INITIAL_PHARMACY_PARTNERS[0]); // Apollo Pharmacy 24x7
  const [loggedPharmacist] = useState({
    name: 'Ramesh Chander',
    degree: 'B.Pharm, Registered Pharmacist',
    registrationNo: 'DL-PCI-55821',
    role: 'Lead Clinical Pharmacist'
  });

  // Navigation Sidebar State
  const [activeNav, setActiveNav] = useState<
    'dashboard' | 'find-patient' | 'current-rx' | 'rx-history' | 'referrals' | 'dispensing' | 'profile' | 'notifications' | 'audit-log' | 'support'
  >('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Patient Lookup & OTP Verification State
  const [patientIdInput, setPatientIdInput] = useState('91-8849-2011-4029'); // Default Arjun Sharma ABHA
  const [matchedPatient, setMatchedPatient] = useState<typeof INITIAL_PATIENT_USERS[0] | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [showSmsBanner, setShowSmsBanner] = useState(false);

  // Prescriptions & State
  const [currentPrescriptions, setCurrentPrescriptions] = useState<PharmacyPrescription[]>(INITIAL_CURRENT_PRESCRIPTIONS);
  const [pastPrescriptions] = useState<PharmacyPrescription[]>(INITIAL_PAST_PRESCRIPTIONS);
  const [doctorReferrals] = useState<DoctorPharmacyReferral[]>(INITIAL_DOCTOR_REFERRALS);
  const [dispensingLogs, setDispensingLogs] = useState<DispensingTransaction[]>(INITIAL_DISPENSING_LOGS);

  // Modals
  const [viewingRx, setViewingRx] = useState<PharmacyPrescription | null>(null);
  const [dispensingModalRx, setDispensingModalRx] = useState<PharmacyPrescription | null>(null);
  const [dispenseQty, setDispenseQty] = useState<number>(0);
  const [dispenseBatch, setDispenseBatch] = useState('BAT-2026-X89');
  const [dispenseNote, setDispenseNote] = useState('');
  const [dispenseStatus, setDispenseStatus] = useState<'Dispensed' | 'Partially Dispensed'>('Dispensed');

  // Search & Filter state for prescription history
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [historyStatusFilter, setHistoryStatusFilter] = useState('All');

  // 1. Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPharmacyId || !loginStaffId) {
      showToast('warning', 'Missing Credentials', 'Please enter Pharmacy ID and Staff ID.');
      return;
    }
    setIsAuthenticated(true);
    showToast('success', 'Pharmacy Portal Login Successful', `Welcome back, ${loggedPharmacist.name} (${selectedPharmacy.name}).`);
  };

  // 1-Click Demo Login
  const handleQuickDemoLogin = (pharmacyIndex: number) => {
    setSelectedPharmacy(INITIAL_PHARMACY_PARTNERS[pharmacyIndex]);
    setIsAuthenticated(true);
    showToast('info', 'Demo Login Active', `Switched session to ${INITIAL_PHARMACY_PARTNERS[pharmacyIndex].name}.`);
  };

  // 2. Handle Logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsOtpVerified(false);
    setOtpSent(false);
    setMatchedPatient(null);
    setHasSearched(false);
    showToast('info', 'Pharmacy Logged Out', 'Your pharmacist workstation session has ended.');
  };

  // 3. Handle Find Patient (Step 1 -> Step 2)
  const handleFindPatient = () => {
    if (!patientIdInput.trim()) {
      showToast('warning', 'Input Required', 'Please enter a Patient ID, ABHA Number, or Mobile.');
      return;
    }

    const query = patientIdInput.trim().toLowerCase();
    const found = INITIAL_PATIENT_USERS.find(p =>
      p.id.toLowerCase() === query ||
      p.phone.replace(/[\s-]/g, '').includes(query.replace(/[\s-]/g, '')) ||
      (p.abhaId && p.abhaId.toLowerCase().includes(query)) ||
      p.name.toLowerCase().includes(query)
    ) || INITIAL_PATIENT_USERS[0]; // fallback to Arjun

    setMatchedPatient(found);
    setHasSearched(true);
    setOtpSent(false);
    setIsOtpVerified(false);
    setEnteredOtp('');
    setOtpError('');
  };

  // Quick select patient chip
  const handleSelectPatientChip = (pat: typeof INITIAL_PATIENT_USERS[0]) => {
    setMatchedPatient(pat);
    setPatientIdInput(pat.abhaId || pat.phone);
    setHasSearched(true);
    setOtpSent(false);
    setIsOtpVerified(false);
    setEnteredOtp('');
    setOtpError('');
  };

  // 4. Handle Send OTP (Step 3 -> Step 4)
  const handleSendOtp = () => {
    if (!matchedPatient) return;
    const generated = '582914';
    setSimulatedOtp(generated);
    setOtpSent(true);
    setShowSmsBanner(true);
    setEnteredOtp('');
    setOtpError('');
    showToast('info', 'Verification OTP Sent', `SMS sent to patient mobile ${matchedPatient.phone} (Simulated Demo Code: ${generated}).`);
  };

  // 5. Handle Verify OTP (Step 5 -> Step 6)
  const handleVerifyOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!enteredOtp || enteredOtp.trim().length !== 6) {
      setOtpError('Please enter a valid 6-digit OTP code.');
      return;
    }

    if (enteredOtp.trim() !== simulatedOtp && enteredOtp.trim() !== '582914' && enteredOtp.trim() !== '482910') {
      setOtpError('Incorrect OTP entered. Please check SMS code and retry.');
      showToast('error', 'OTP Verification Failed', 'The code entered does not match the simulated verification code.');
      return;
    }

    setOtpError('');
    setIsVerifyingOtp(true);
    setTimeout(() => {
      setIsVerifyingOtp(false);
      setIsOtpVerified(true);
      setShowSmsBanner(false);
      showToast('success', 'Patient Verified via OTP', `Access granted to active prescriptions and doctor referrals for ${matchedPatient?.name}.`);
    }, 600);
  };

  // Open Dispensing Modal for a Prescription
  const handleOpenDispenseModal = (rx: PharmacyPrescription) => {
    if (rx.status === 'Dispensed' || rx.status === 'Cancelled' || rx.status === 'Expired') {
      showToast('warning', 'Dispensing Blocked', `Cannot dispense prescription in "${rx.status}" state.`);
      return;
    }
    const remaining = rx.quantityPrescribed - rx.quantityDispensed;
    setDispensingModalRx(rx);
    setDispenseQty(remaining > 0 ? remaining : rx.quantityPrescribed);
    setDispenseBatch(`BAT-2026-${Math.floor(1000 + Math.random() * 9000)}`);
    setDispenseNote('Dispensed authentic batch from central cold-storage stock.');
    setDispenseStatus(remaining > 0 ? 'Dispensed' : 'Partially Dispensed');
  };

  // Confirm Dispensing Action
  const handleConfirmDispensing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispensingModalRx) return;

    if (dispenseQty <= 0) {
      showToast('warning', 'Invalid Quantity', 'Please enter a valid quantity to dispense.');
      return;
    }

    const newTotalDispensed = dispensingModalRx.quantityDispensed + dispenseQty;
    const isFull = newTotalDispensed >= dispensingModalRx.quantityPrescribed;
    const updatedStatus = isFull ? 'Dispensed' : 'Partially Dispensed';

    // Update current prescriptions in mock state
    const updatedRxList = currentPrescriptions.map(rx => {
      if (rx.id === dispensingModalRx.id) {
        return {
          ...rx,
          quantityDispensed: newTotalDispensed,
          status: updatedStatus as any,
          dispensedBy: `${loggedPharmacist.name} (${selectedPharmacy.name})`,
          dispensedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        };
      }
      return rx;
    });

    setCurrentPrescriptions(updatedRxList);

    // Add entry to Dispensing Log
    const newLogEntry: DispensingTransaction = {
      id: `DISP-${Date.now()}`,
      rxId: dispensingModalRx.id,
      patientId: matchedPatient ? matchedPatient.id : 'pat-101',
      patientName: matchedPatient ? matchedPatient.name : 'Arjun Sharma',
      medicineName: dispensingModalRx.medicineName,
      quantityDispensed: dispenseQty,
      dispensingDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      pharmacistName: loggedPharmacist.name,
      batchNumber: dispenseBatch,
      notes: dispenseNote || 'Full dosage dispensed according to prescription instructions.',
      status: updatedStatus
    };

    setDispensingLogs([newLogEntry, ...dispensingLogs]);
    setDispensingModalRx(null);

    showToast('success', 'Medication Dispensed Successfully', `${dispenseQty} units of ${dispensingModalRx.medicineName} recorded under Batch ${dispenseBatch}.`);
  };

  // Filtered prescription history
  const filteredHistory = useMemo(() => {
    return pastPrescriptions.filter(p => {
      const matchQuery = !historySearchQuery.trim() ||
        p.medicineName.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
        p.genericName.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
        p.doctorName.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
        (p.dispensedBy && p.dispensedBy.toLowerCase().includes(historySearchQuery.toLowerCase()));

      const matchStatus = historyStatusFilter === 'All' || p.status === historyStatusFilter;

      return matchQuery && matchStatus;
    });
  }, [pastPrescriptions, historySearchQuery, historyStatusFilter]);

  // Masking helpers
  const maskName = (name: string) => {
    const parts = name.split(' ');
    return parts.map(part => part.length > 2 ? part.slice(0, 2) + '*'.repeat(part.length - 2) : part + '*').join(' ');
  };

  const maskPhone = (phone: string) => {
    return phone.replace(/(\+\d{2}\s\d{2})\d{4}(\s\d{2})/, '$1****$2');
  };

  const maskAbha = (abha?: string) => {
    if (!abha) return '91-****-****-4029';
    return abha.replace(/^(\d{2}-).*(-\d{4})$/, '$1****-****$2');
  };

  // Find linked doctor referral for current patient
  const activePatientReferral = useMemo(() => {
    if (!matchedPatient) return null;
    return doctorReferrals.find(r => r.patientId === matchedPatient.id);
  }, [matchedPatient, doctorReferrals]);

  // Is this referral specifically to currently logged in pharmacy?
  const isReferredToThisPharmacy = activePatientReferral && activePatientReferral.referredPharmacyId === selectedPharmacy.id;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 text-slate-800 flex flex-col font-sans">

      {/* Persistent prototype disclaimer on unauthenticated login */}
      {!isAuthenticated && (
        <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-[11px] font-extrabold flex items-center justify-between shadow-xs select-none">
          <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
            <span className="flex items-center gap-1.5 uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5 text-slate-950" />
              <span>DEMO ENVIRONMENT — FICTIONAL DATA ONLY — NOT FOR REAL MEDICAL USE</span>
            </span>
            <span className="hidden sm:inline-block font-medium text-slate-900 text-[10px]">
              Centralized Digital Healthcare System • Simulated OTP Verification
            </span>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. PHARMACY LOGIN SCREEN (IF LOGGED OUT) */}
      {/* ======================================================== */}
      {!isAuthenticated ? (
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-slate-100 via-sky-50/40 to-indigo-50/40">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Logo and Pharmacy Branding */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center">
                <img
                  src="/setu247-logo.png"
                  alt="Setu 247 — Connecting Healthcare | 24*7"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">
                Pharmacy Portal
              </h1>
              <p className="text-xs text-slate-500">
                Authorized Electronic Health Record (EHR) Dispensing Terminal
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Select Partner Pharmacy:
                </label>
                <select
                  value={selectedPharmacy.id}
                  onChange={(e) => {
                    const found = INITIAL_PHARMACY_PARTNERS.find(p => p.id === e.target.value);
                    if (found) setSelectedPharmacy(found);
                  }}
                  className="w-full text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold text-slate-800"
                >
                  {INITIAL_PHARMACY_PARTNERS.map(ph => (
                    <option key={ph.id} value={ph.id}>{ph.name} ({ph.city})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Pharmacy Registration / Retail License ID:
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Store className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={loginPharmacyId}
                    onChange={(e) => setLoginPharmacyId(e.target.value)}
                    placeholder="e.g. PHARM-APOLLO-01"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs font-medium text-slate-800"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Staff ID / Pharmacist License:
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={loginStaffId}
                    onChange={(e) => setLoginStaffId(e.target.value)}
                    placeholder="e.g. STF-PHARM-882"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs font-medium text-slate-800"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Password:
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPasswordModal(true)}
                    className="text-[11px] font-semibold text-sky-700 hover:text-sky-900 underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs font-medium text-slate-800"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Authorize &amp; Open Pharmacy Terminal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick 1-Click Demo Login Shortcuts */}
            <div className="pt-2 border-t border-slate-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 text-center">
                Demo 1-Click Pharmacist Login
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin(0)}
                  className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-sky-50 hover:border-sky-300 text-[11px] font-bold text-slate-700 text-center transition-all cursor-pointer"
                >
                  Apollo Pharmacy →
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin(1)}
                  className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-sky-50 hover:border-sky-300 text-[11px] font-bold text-slate-700 text-center transition-all cursor-pointer"
                >
                  MedPlus Chemists →
                </button>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-400">
              <span>Form 20/21 Drug License Verified • HIPAA &amp; ABDM Gateway Compliant</span>
            </div>

            {/* Pre-Login Need Help & Support Section */}
            <PreLoginHelpSupport
              portalRole="pharmacy"
              portalName="Retail & In-Hospital Pharmacy"
            />

          </div>
        </div>
      ) : (
        /* ======================================================== */
        /* AUTHENTICATED PHARMACY WORKSPACE */
        /* ======================================================== */
        <div className="flex-1 flex flex-col md:flex-row min-h-0">

          {/* ======================================================== */}
          {/* 8. PHARMACY NAVIGATION SIDEBAR (Collapsible, Fixed In Place) */}
          {/* ======================================================== */}
          <aside className={`w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-between flex-shrink-0 transition-all duration-200 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:self-start md:overflow-y-auto no-scrollbar ${isSidebarCollapsed ? 'md:w-16' : 'md:w-64'
            }`}>
            <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">

              {/* Pharmacy Identity in Sidebar */}
              <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-slate-100">
                <div className="min-w-0">
                  <span className="text-[9px] sm:text-[10px] font-extrabold text-sky-700 uppercase tracking-wider block">
                    Pharmacy Terminal
                  </span>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                    {selectedPharmacy.name}
                  </h3>
                </div>

                {/* Mobile Logout Quick Trigger */}
                <button
                  onClick={handleLogout}
                  className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>

                {/* Desktop Collapse Toggle */}
                <button
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className="hidden md:flex p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 ml-auto"
                  title="Toggle sidebar collapse"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Items - Swipeable on mobile (< md), vertical on desktop */}
              <nav className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: Layers },
                  { id: 'find-patient', label: 'Find Patient (OTP)', icon: Search, badge: isOtpVerified ? 'Verified' : undefined },
                  { id: 'current-rx', label: 'Current Prescriptions', icon: Pill, count: currentPrescriptions.length },
                  { id: 'rx-history', label: 'Prescription History', icon: History },
                  { id: 'referrals', label: 'Doctor Referrals', icon: UserCheck, count: doctorReferrals.length },
                  { id: 'dispensing', label: 'Dispensing History', icon: Package, count: dispensingLogs.length },
                  { id: 'profile', label: 'Pharmacy Profile', icon: Store },
                  { id: 'notifications', label: 'Notifications', icon: Bell, count: 3 },
                  { id: 'audit-log', label: 'Audit Log', icon: FileSpreadsheet },
                  { id: 'support', label: 'Support & Helpdesk', icon: LifeBuoy },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveNav(item.id as any)}
                      className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${isActive
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                        }`}
                      title={item.label}
                    >
                      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                        <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.count !== undefined && (
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full ml-1 flex-shrink-0 ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                          }`}>
                          {item.count}
                        </span>
                      )}

                      {item.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded font-extrabold uppercase bg-emerald-100 text-emerald-800 ml-1 flex-shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

            </div>

            {/* Sidebar Footer with Logged In Pharmacist & Logout (Desktop) */}
            <div className="hidden md:block p-4 border-t border-slate-100 space-y-3">
              {!isSidebarCollapsed && (
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    RC
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate">{loggedPharmacist.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{loggedPharmacist.registrationNo}</p>
                  </div>
                </div>
              )}

              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                {!isSidebarCollapsed && <span>Logout</span>}
              </button>
            </div>
          </aside>

          {/* ======================================================== */}
          {/* MAIN PHARMACY CONTENT COLUMN */}
          {/* ======================================================== */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* Prototype Disclaimer Banner for Authenticated Pharmacy Portal */}
            <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-[11px] font-extrabold flex items-center justify-between shadow-xs select-none">
              <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
                <span className="flex items-center gap-1.5 uppercase tracking-wider">
                  <AlertTriangle className="w-3.5 h-3.5 text-slate-950" />
                  <span>DEMO ENVIRONMENT — FICTIONAL DATA ONLY — NOT FOR REAL MEDICAL USE</span>
                </span>
                <span className="hidden sm:inline-block font-medium text-slate-900 text-[10px]">
                  Centralized Digital Healthcare System • Simulated OTP Verification
                </span>
              </div>
            </div>

            {/* Top Simulated SMS Alert (When OTP is dispatched) */}
            {showSmsBanner && (
              <div className="sticky top-16 z-40 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white px-4 py-2.5 shadow-xl border-b border-indigo-500/40 animate-in slide-in-from-top duration-200">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                      <Smartphone className="w-4 h-4 animate-bounce" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                        Simulated SMS Gateway • Patient Mobile: {matchedPatient?.phone}
                        <span className="px-1.5 py-0.2 rounded text-[9px] bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                          Delivered
                        </span>
                      </span>
                      <p className="text-xs text-slate-200 font-mono mt-0.5">
                        &ldquo;Setu247 Care: <strong>{selectedPharmacy.name}</strong> has requested access to dispense your active prescriptions. Verification OTP is <strong className="text-amber-400 tracking-widest bg-amber-400/10 px-1.5 py-0.5 rounded text-sm">{simulatedOtp}</strong>. Valid for 10 mins.&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEnteredOtp(simulatedOtp)}
                      className="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold hover:shadow-md transition-all cursor-pointer flex items-center gap-1"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Auto-Fill OTP ({simulatedOtp})</span>
                    </button>
                    <button
                      onClick={() => setShowSmsBanner(false)}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* MAIN PHARMACY CONTENT AREA */}
            {/* ======================================================== */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">

            {/* Top Operational Status Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-200">
                  <Store className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{selectedPharmacy.name}</h2>
                  <p className="text-xs text-slate-500">
                    {selectedPharmacy.address} • License: <strong>DL-20-4491</strong> • Pharmacist On-Duty: <strong>{loggedPharmacist.name}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  EHR Integration Active
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* ======================================================== */}
            {/* VIEW A: PHARMACY DASHBOARD */}
            {/* ======================================================== */}
            {activeNav === 'dashboard' && (
              <div className="space-y-6">

                {/* 2. Dashboard Statistics Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Rx Viewed</span>
                    <p className="text-2xl font-extrabold text-slate-900">1,248</p>
                    <span className="text-[10px] text-sky-600 font-bold flex items-center gap-0.5">
                      +14% this month
                    </span>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Current Active Rx</span>
                    <p className="text-2xl font-extrabold text-sky-700">{currentPrescriptions.filter(p => p.status === 'Active').length}</p>
                    <span className="text-[10px] text-slate-500 font-medium">Eligible for dispensing</span>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pending Verifications</span>
                    <p className="text-2xl font-extrabold text-amber-600">7</p>
                    <span className="text-[10px] text-amber-600 font-bold">Awaiting OTP consent</span>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Doctor Referrals</span>
                    <p className="text-2xl font-extrabold text-indigo-700">{doctorReferrals.length}</p>
                    <span className="text-[10px] text-indigo-600 font-bold">Preferred network</span>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Recent Patients</span>
                    <p className="text-2xl font-extrabold text-emerald-700">12</p>
                    <span className="text-[10px] text-emerald-600 font-bold">Today</span>
                  </div>
                </div>

                {/* Quick Patient Search Section on Dashboard */}
                <div className="bg-white text-slate-900 rounded-3xl p-6 border border-slate-200/80 shadow-card relative overflow-hidden">
                  <div className="relative z-10 max-w-2xl space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full inline-block">
                        Patient Medication Access
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-slate-900">
                        Lookup Patient &amp; Verify Digital Prescription
                      </h2>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Enter Patient Health ID or ABHA Number. A secure 6-digit verification code will be sent to the patient&apos;s registered mobile number to authorize prescription viewing and medication dispensing.
                      </p>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={patientIdInput}
                          onChange={(e) => setPatientIdInput(e.target.value)}
                          placeholder="e.g. 91-8849-2011-4029 or PAT-101 or +91 98765 43210"
                          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white shadow-xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          handleFindPatient();
                          setActiveNav('find-patient');
                        }}
                        className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer flex-shrink-0"
                      >
                        <Search className="w-4 h-4" />
                        <span>Find Patient</span>
                      </button>
                    </div>

                    {/* Quick Demo Patients Chips */}
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      <span className="text-[11px] text-slate-500 font-semibold">Quick Demo Patient:</span>
                      {INITIAL_PATIENT_USERS.slice(0, 3).map(pat => (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => {
                            handleSelectPatientChip(pat);
                            setActiveNav('find-patient');
                          }}
                          className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 hover:bg-sky-50 text-slate-700 border border-slate-200 transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <span>{pat.name}</span>
                          <span className="text-[9px] text-sky-700 font-mono">({pat.bloodGroup})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dashboard Split View: Active Referrals & Quick Dispensing Queue */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  {/* Doctor Referrals Highlight */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-indigo-600" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Active Doctor Referrals to this Pharmacy
                        </h3>
                      </div>
                      <button
                        onClick={() => setActiveNav('referrals')}
                        className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                      >
                        View all ({doctorReferrals.length}) →
                      </button>
                    </div>

                    <div className="space-y-3">
                      {doctorReferrals.map((ref) => (
                        <div key={ref.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-indigo-300 transition-all space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-slate-900">{ref.doctorName}</span>
                                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                                  {ref.doctorSpecialty}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5">{ref.doctorHospital}</p>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              {ref.status}
                            </span>
                          </div>

                          <div className="text-[11px] text-slate-600 bg-white p-2 rounded-xl border border-slate-200/60">
                            <strong>Patient:</strong> {ref.patientName} • <strong>Linked Rx:</strong> <span className="font-mono text-sky-700">{ref.linkedRxId}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Dispensing Log Preview */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-sky-600" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Recent Dispensed Medications
                        </h3>
                      </div>
                      <button
                        onClick={() => setActiveNav('dispensing')}
                        className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                      >
                        View log ({dispensingLogs.length}) →
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {dispensingLogs.map((log) => (
                        <div key={log.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-slate-900 block">{log.medicineName}</span>
                            <span className="text-[11px] text-slate-500">Patient: {log.patientName} • Batch: {log.batchNumber}</span>
                          </div>
                          <div className="text-right">
                            <span className="px-2 py-0.5 rounded font-extrabold text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {log.quantityDispensed} Units
                            </span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">{log.dispensingDate.split(' ')[0]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* 3. PATIENT SEARCH AND OTP VERIFICATION WORKFLOW */}
            {/* ======================================================== */}
            {activeNav === 'find-patient' && (
              <div className="max-w-3xl mx-auto space-y-6">

                {/* Step Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">

                  {/* Step Header */}
                  <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold text-sky-700 uppercase tracking-wider">
                        Step-by-Step Verification Gateway
                      </span>
                      <h2 className="text-lg font-bold text-slate-900">
                        Patient Identity Lookup &amp; Simulated OTP Verification
                      </h2>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        To protect patient confidential health records, medical and prescription data can only be unlocked with explicit patient authorization via real-time mobile OTP.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200 flex items-center gap-1 flex-shrink-0">
                      <Lock className="w-3 h-3 text-slate-500" />
                      ABDM FHIR M2
                    </span>
                  </div>

                  {/* Step 1 & 2: Search Input */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-700 block">
                      Step 1: Enter Patient ID / Health ID / Registered Mobile:
                    </label>

                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={patientIdInput}
                          onChange={(e) => {
                            setPatientIdInput(e.target.value);
                            setHasSearched(false);
                            setOtpSent(false);
                            setIsOtpVerified(false);
                          }}
                          placeholder="e.g. 91-8849-2011-4029 or PAT-101 or +91 98765 43210"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs font-medium text-slate-800"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleFindPatient}
                        className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>Find Patient</span>
                      </button>
                    </div>

                    {/* Quick Demo Patient Pickers */}
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Quick Demo:</span>
                      {INITIAL_PATIENT_USERS.slice(0, 3).map(pat => (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => handleSelectPatientChip(pat)}
                          className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${matchedPatient?.id === pat.id
                              ? 'bg-sky-50 text-sky-800 border-sky-300 ring-1 ring-sky-400'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                        >
                          <span>{pat.name}</span>
                          <span className="text-[9px] text-slate-400">({pat.bloodGroup})</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Minimal Masked Patient Information (Before Verification) */}
                  {hasSearched && matchedPatient && !isOtpVerified && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-600" />
                          <span>Step 2: Patient Match Found (Masked for Privacy)</span>
                        </span>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                          Access Locked
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-white border border-slate-200/80 text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Masked Name</span>
                          <span className="font-extrabold text-slate-800 font-mono text-sm">{maskName(matchedPatient.name)}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Masked Mobile</span>
                          <span className="font-bold text-slate-800 font-mono">{maskPhone(matchedPatient.phone)}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Masked Health ID</span>
                          <span className="font-bold text-slate-800 font-mono">{maskAbha(matchedPatient.abhaId)}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        ⚠️ Full prescription details, allergies, and dispensing records are restricted until the patient provides verbal consent via the 6-digit OTP sent to their mobile device.
                      </p>

                      {/* Step 4: Click Send OTP */}
                      {!otpSent ? (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <Send className="w-4 h-4" />
                            <span>Send Simulated OTP to {maskPhone(matchedPatient.phone)}</span>
                          </button>
                        </div>
                      ) : (
                        /* Step 5: Enter OTP Form */
                        <form onSubmit={handleVerifyOtp} className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-3.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              <KeyRound className="w-4 h-4 text-sky-600" />
                              <span>Step 3: Enter 6-Digit OTP</span>
                            </span>
                            <span className="text-[11px] text-slate-500 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              Valid for 10:00 mins
                            </span>
                          </div>

                          <div>
                            <input
                              type="text"
                              maxLength={6}
                              value={enteredOtp}
                              onChange={(e) => {
                                setEnteredOtp(e.target.value.replace(/\D/g, ''));
                                setOtpError('');
                              }}
                              placeholder="• • • • • •"
                              className="w-full text-center tracking-[0.6em] text-xl font-mono font-extrabold py-3 px-4 rounded-xl bg-white border border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-inner text-slate-900"
                            />
                            {otpError && (
                              <p className="text-xs font-bold text-rose-600 mt-1 flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>{otpError}</span>
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <button
                              type="button"
                              onClick={handleSendOtp}
                              className="text-xs font-bold text-sky-700 hover:text-sky-900 underline cursor-pointer"
                            >
                              Resend OTP
                            </button>

                            <button
                              type="submit"
                              disabled={isVerifyingOtp || enteredOtp.length < 6}
                              className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              {isVerifyingOtp ? (
                                <RefreshCw className="w-4 h-4 animate-spin" />
                              ) : (
                                <CheckCircle2 className="w-4 h-4" />
                              )}
                              <span>{isVerifyingOtp ? 'Verifying...' : 'Verify OTP & Unlock Records'}</span>
                            </button>
                          </div>
                        </form>
                      )}

                    </div>
                  )}

                  {/* Step 6: Success Screen (After OTP Verification) */}
                  {isOtpVerified && matchedPatient && (
                    <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in zoom-in-95">
                      <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                        <Check className="w-6 h-6 stroke-[3]" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-emerald-950">
                          Verification Successful: Patient EHR Unlocked
                        </h3>
                        <p className="text-xs text-emerald-800">
                          Consent confirmed for <strong>{matchedPatient.name}</strong> ({matchedPatient.phone}). You are authorized to review current prescriptions, verify doctor referrals, and record dispensing.
                        </p>
                      </div>

                      <div className="flex items-center justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveNav('current-rx')}
                          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <Pill className="w-4 h-4" />
                          <span>View Current Prescriptions ({currentPrescriptions.length})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveNav('referrals')}
                          className="px-4 py-2.5 rounded-xl bg-white text-emerald-800 border border-emerald-300 hover:bg-emerald-100/50 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <UserCheck className="w-4 h-4" />
                          <span>Check Doctor Referral</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* 4. CURRENT PRESCRIPTIONS & PATIENT DASHBOARD */}
            {/* ======================================================== */}
            {activeNav === 'current-rx' && (
              <div className="space-y-6">

                {/* Patient Information Master Header */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-sky-100 border-2 border-sky-300 overflow-hidden flex-shrink-0">
                        <img
                          src={matchedPatient ? matchedPatient.avatar : INITIAL_PATIENT_USERS[0].avatar}
                          alt="Patient"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-base font-bold text-slate-900">
                            {matchedPatient ? matchedPatient.name : 'Arjun Sharma'}
                          </h2>
                          <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold flex items-center gap-1">
                            <Droplet className="w-3 h-3 fill-red-500 text-red-500" />
                            {matchedPatient ? matchedPatient.bloodGroup : 'O+'}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            {isOtpVerified ? 'OTP Verified' : 'Demo Patient Profile'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500">
                          Patient ID: <strong className="font-mono text-slate-700">{matchedPatient ? matchedPatient.id : 'pat-101'}</strong> •
                          Age: <strong>{matchedPatient ? matchedPatient.age : 34} Yrs</strong> ({matchedPatient ? matchedPatient.gender : 'Male'}) •
                          Phone: <strong>{matchedPatient ? matchedPatient.phone : '+91 98765 43210'}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => setActiveNav('find-patient')}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>Change Patient</span>
                      </button>
                    </div>
                  </div>

                  {/* Documented Allergy Warning */}
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Documented Allergy Alert:</strong> Patient has severe documented hypersensitivity to <strong>Penicillin &amp; Amoxicillin (Beta-Lactam antibiotics)</strong>. Review all prescriptions for cross-reactivity prior to dispensing.
                    </div>
                  </div>

                  {/* Current Referral Status Chip */}
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">Referral Status:</span>
                      {isReferredToThisPharmacy ? (
                        <span className="font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                          Referred to {selectedPharmacy.name} by Dr. Priya Sharma
                        </span>
                      ) : (
                        <span className="font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                          General Patient Visit
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setActiveNav('referrals')}
                      className="font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1"
                    >
                      <span>View Doctor Referral Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Current Active Prescriptions List */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Valid &amp; Active Prescriptions</h3>
                      <p className="text-xs text-slate-500">Authorized medical prescriptions available for fulfillment</p>
                    </div>
                    <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-200">
                      {currentPrescriptions.length} Prescriptions Found
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {currentPrescriptions.map((rx) => {
                      const remaining = rx.quantityPrescribed - rx.quantityDispensed;
                      const isExpired = rx.status === 'Expired';
                      const isCancelled = rx.status === 'Cancelled';
                      const isFullyDispensed = rx.status === 'Dispensed';

                      return (
                        <div
                          key={rx.id}
                          className={`bg-white rounded-3xl p-5 border transition-all space-y-4 shadow-card ${rx.allergyWarning
                              ? 'border-amber-300 ring-1 ring-amber-300'
                              : 'border-slate-200 hover:border-sky-300'
                            }`}
                        >
                          {/* Header of card */}
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 border ${rx.allergyWarning
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : 'bg-sky-50 text-sky-700 border-sky-200'
                                }`}>
                                <Pill className="w-5 h-5 stroke-[2]" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="text-base font-bold text-slate-900">{rx.medicineName}</h4>
                                  <span className="text-xs font-semibold text-slate-500">({rx.genericName})</span>
                                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${rx.status === 'Active'
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : rx.status === 'Partially Dispensed'
                                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                                        : rx.status === 'Dispensed'
                                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                                          : 'bg-slate-100 text-slate-500 border-slate-200'
                                    }`}>
                                    {rx.status}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Prescribed by <strong>{rx.doctorName}</strong> ({rx.doctorSpecialty}) • {rx.doctorHospital}
                                </p>
                              </div>
                            </div>

                            <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100 self-start">
                              {rx.id}
                            </span>
                          </div>

                          {/* Allergy Warning if present */}
                          {rx.allergyWarning && (
                            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                              <span>{rx.allergyWarning}</span>
                            </div>
                          )}

                          {/* Specification Table */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Dosage &amp; Form</span>
                              <p className="font-bold text-slate-800 mt-0.5">{rx.dosage} ({rx.dosageForm})</p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Frequency</span>
                              <p className="font-bold text-sky-700 mt-0.5">{rx.frequency}</p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Route</span>
                              <p className="font-bold text-slate-800 mt-0.5">{rx.route}</p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Duration</span>
                              <p className="font-bold text-slate-800 mt-0.5">{rx.duration}</p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Prescribed Qty</span>
                              <p className="font-bold text-slate-900 mt-0.5">{rx.quantityPrescribed} units</p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Remaining Qty</span>
                              <p className={`font-extrabold mt-0.5 ${remaining > 0 ? 'text-emerald-700' : 'text-slate-400'}`}>
                                {remaining} units
                              </p>
                            </div>
                          </div>

                          {/* Special Instructions & Actions */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                            <p className="text-[11px] text-slate-500 italic max-w-xl">
                              &ldquo;{rx.instructions}&rdquo; • Date: {rx.datePrescribed} (Valid until {rx.expiryDate})
                            </p>

                            <div className="flex items-center gap-2 self-end sm:self-auto">
                              <button
                                type="button"
                                onClick={() => setViewingRx(rx)}
                                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>View Details</span>
                              </button>

                              <button
                                type="button"
                                disabled={isExpired || isCancelled || isFullyDispensed}
                                onClick={() => handleOpenDispenseModal(rx)}
                                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${isFullyDispensed
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                                    : isCancelled || isExpired
                                      ? 'bg-rose-50 text-rose-400 cursor-not-allowed border border-rose-200'
                                      : 'bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white shadow-sm hover:shadow-md cursor-pointer'
                                  }`}
                              >
                                <Package className="w-3.5 h-3.5" />
                                <span>{isFullyDispensed ? 'Fully Dispensed' : 'Dispense Medicine'}</span>
                              </button>
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* 4. PAST PRESCRIPTIONS (HISTORY) */}
            {/* ======================================================== */}
            {activeNav === 'rx-history' && (
              <div className="space-y-5">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Historical Prescriptions Archive</h3>
                    <p className="text-xs text-slate-500">Searchable history of previous medicines, dispensing dates, and pharmacies</p>
                  </div>

                  <span className="text-xs font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl">
                    ⚠️ Historical Records Only — Not Valid for Dispensing
                  </span>
                </div>

                {/* Filters & Search */}
                <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={historySearchQuery}
                      onChange={(e) => setHistorySearchQuery(e.target.value)}
                      placeholder="Search previous medicine, generic, doctor, or pharmacy..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-semibold">Status:</span>
                    <select
                      value={historyStatusFilter}
                      onChange={(e) => setHistoryStatusFilter(e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 font-bold text-slate-700"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Dispensed">Dispensed</option>
                      <option value="Expired">Expired</option>
                    </select>
                  </div>
                </div>

                {/* History Table */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                          <th className="py-3 px-4">Medicine &amp; Strength</th>
                          <th className="py-3 px-4">Prescribing Doctor</th>
                          <th className="py-3 px-4">Prescribed Date</th>
                          <th className="py-3 px-4">Dispensing Pharmacy</th>
                          <th className="py-3 px-4">Dispensed Date</th>
                          <th className="py-3 px-4">Qty</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredHistory.map((rx) => (
                          <tr key={rx.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3 px-4">
                              <span className="font-bold text-slate-900 block">{rx.medicineName}</span>
                              <span className="text-[11px] text-slate-400">{rx.genericName}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="font-semibold text-slate-800 block">{rx.doctorName}</span>
                              <span className="text-[11px] text-slate-400">{rx.doctorSpecialty}</span>
                            </td>
                            <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">
                              {rx.datePrescribed}
                            </td>
                            <td className="py-3 px-4">
                              <span className="font-bold text-slate-700 block">{rx.dispensedBy || 'Central Store'}</span>
                              <span className="text-[10px] text-slate-400">Batch: {rx.batchNumber || 'BAT-2025-99'}</span>
                            </td>
                            <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">
                              {rx.dispensedDate || 'Completed'}
                            </td>
                            <td className="py-3 px-4 font-bold text-slate-900">
                              {rx.quantityDispensed} units
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-slate-100 text-slate-600 border border-slate-200">
                                {rx.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => setViewingRx(rx)}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] transition-colors cursor-pointer"
                              >
                                View Doc
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredHistory.length === 0 && (
                    <div className="p-8 text-center text-xs text-slate-500">
                      No historical prescriptions match your search criteria.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* 5. DOCTOR & PHARMACY REFERRAL INFORMATION */}
            {/* ======================================================== */}
            {activeNav === 'referrals' && (
              <div className="space-y-6">

                <div>
                  <h3 className="text-sm font-bold text-slate-900">Doctor &amp; Pharmacy Clinical Referral Tracking</h3>
                  <p className="text-xs text-slate-500">Transparent doctor referral pipeline connecting prescribing physicians directly to partner pharmacies</p>
                </div>

                {/* Visual Referral Connection Diagram Card */}
                <div className="bg-white text-slate-900 rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full inline-block">
                    Centralized Ecosystem Connection
                  </span>

                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-2">

                    {/* Node 1: Doctor / Hospital */}
                    <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 w-full md:w-auto">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] text-sky-700 uppercase font-bold block">1. Prescribing Clinician</span>
                        <h4 className="text-xs font-bold text-slate-900">Dr. Priya Sharma (Cardiology)</h4>
                        <p className="text-[11px] text-slate-500">Apollo Heart Institute</p>
                      </div>
                    </div>

                    <div className="hidden md:flex flex-col items-center text-sky-600">
                      <ArrowRight className="w-5 h-5" />
                      <span className="text-[9px] font-mono mt-0.5">EHR Linked</span>
                    </div>

                    {/* Node 2: Patient Prescription */}
                    <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 w-full md:w-auto">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                        <Pill className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] text-sky-700 uppercase font-bold block">2. Patient Prescription</span>
                        <h4 className="text-xs font-bold text-slate-900">Arjun Sharma (PAT-101)</h4>
                        <p className="text-[11px] text-slate-500">Rx-APOLLO-9921 (90-Day Regimen)</p>
                      </div>
                    </div>

                    <div className="hidden md:flex flex-col items-center text-sky-600">
                      <ArrowRight className="w-5 h-5" />
                      <span className="text-[9px] font-mono mt-0.5">Referral Match</span>
                    </div>

                    {/* Node 3: Referred Pharmacy */}
                    <div className="flex items-center gap-3 bg-sky-50 p-3.5 rounded-2xl border border-sky-200 w-full md:w-auto ring-1 ring-sky-300">
                      <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">
                        <Store className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] text-sky-700 uppercase font-bold block">3. Designated Pharmacy</span>
                        <h4 className="text-xs font-bold text-slate-900">{selectedPharmacy.name}</h4>
                        <p className="text-[11px] text-sky-700 font-semibold">Reg ID: DL-PHARM-2020-0491</p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Referral Cards List */}
                <div className="space-y-4">
                  {doctorReferrals.map((ref) => {
                    const isForThisPharmacy = ref.referredPharmacyId === selectedPharmacy.id;

                    return (
                      <div
                        key={ref.id}
                        className={`bg-white rounded-3xl p-6 border shadow-card transition-all space-y-4 ${isForThisPharmacy
                            ? 'border-indigo-300 ring-2 ring-indigo-200'
                            : 'border-slate-200'
                          }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-bold font-mono text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                                {ref.id}
                              </span>

                              {isForThisPharmacy ? (
                                <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-600 to-cyan-600 text-white flex items-center gap-1 shadow-xs">
                                  <Sparkles className="w-3 h-3 text-amber-300" />
                                  Referred to This Pharmacy
                                </span>
                              ) : (
                                <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                                  External Network Pharmacy
                                </span>
                              )}

                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                                {ref.status}
                              </span>
                            </div>

                            <h4 className="text-sm font-bold text-slate-900 mt-1">
                              Referring Doctor: {ref.doctorName} ({ref.doctorSpecialty})
                            </h4>
                            <p className="text-xs text-slate-600">
                              {ref.doctorHospital} • Registration: <strong>{ref.doctorRegNo}</strong>
                            </p>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <span className="text-[11px] text-slate-400 block font-medium">Referral Date &amp; Time</span>
                            <span className="text-xs font-bold text-slate-700">{ref.referralDate}</span>
                          </div>
                        </div>

                        {/* Referral Details Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase block">Referred Patient</span>
                            <span className="font-extrabold text-slate-900">{ref.patientName}</span>
                            <span className="text-[11px] text-slate-400 block font-mono">({ref.patientId})</span>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase block">Referred Pharmacy Facility</span>
                            <span className="font-bold text-slate-900">{ref.referredPharmacyName}</span>
                            <span className="text-[11px] text-slate-400 block font-mono">{ref.pharmacyRegId}</span>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase block">Linked Prescription ID</span>
                            <span className="font-extrabold text-sky-700 font-mono">{ref.linkedRxId}</span>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-600">
                          <strong>Doctor&apos;s Referral Note:</strong> {ref.reasonNotes}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* 7. DISPENSING HISTORY TAB */}
            {/* ======================================================== */}
            {activeNav === 'dispensing' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Pharmacist Dispensing Log &amp; Audit Trail</h3>
                    <p className="text-xs text-slate-500">Official log of all fulfilled prescriptions and batch tracking</p>
                  </div>
                  <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-200">
                    {dispensingLogs.length} Transactions Recorded
                  </span>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                          <th className="py-3 px-4">Transaction ID</th>
                          <th className="py-3 px-4">Rx Number</th>
                          <th className="py-3 px-4">Patient Name</th>
                          <th className="py-3 px-4">Medication</th>
                          <th className="py-3 px-4">Quantity</th>
                          <th className="py-3 px-4">Batch Number</th>
                          <th className="py-3 px-4">Dispensing Date</th>
                          <th className="py-3 px-4">Pharmacist</th>
                          <th className="py-3 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {dispensingLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-slate-700">{log.id}</td>
                            <td className="py-3 px-4 font-mono text-sky-700 font-bold">{log.rxId}</td>
                            <td className="py-3 px-4 font-bold text-slate-900">{log.patientName}</td>
                            <td className="py-3 px-4 font-semibold text-slate-800">{log.medicineName}</td>
                            <td className="py-3 px-4 font-extrabold text-sky-700">{log.quantityDispensed} units</td>
                            <td className="py-3 px-4 font-mono text-slate-600">{log.batchNumber}</td>
                            <td className="py-3 px-4 text-slate-600">{log.dispensingDate}</td>
                            <td className="py-3 px-4 text-slate-700">{log.pharmacistName}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                                {log.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* PHARMACY PROFILE TAB */}
            {/* ======================================================== */}
            {activeNav === 'profile' && (
              <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card space-y-6">
                <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                  <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center">
                    <Store className="w-8 h-8 stroke-[2]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{selectedPharmacy.name}</h2>
                    <p className="text-xs text-slate-500">{selectedPharmacy.address} • {selectedPharmacy.city}</p>
                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 mt-1">
                      ABDM Accredited Pharmacy Partner
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Form 20 / 21 Drug License</span>
                    <p className="font-extrabold text-slate-800 text-sm">DL-20-4491-DEL &amp; DL-21-4492-DEL</p>
                    <p className="text-[11px] text-slate-500">Valid through: 31 Dec 2028</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Supervising Pharmacist</span>
                    <p className="font-extrabold text-slate-800 text-sm">{loggedPharmacist.name}</p>
                    <p className="text-[11px] text-slate-500">{loggedPharmacist.degree} • Reg #{loggedPharmacist.registrationNo}</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Cold-Chain Storage Certification</span>
                    <p className="font-bold text-emerald-700">Certified 2°C - 8°C Monitored</p>
                    <p className="text-[11px] text-slate-500">Insulin, vaccines, and biologics compliance active</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Operating Hours &amp; SOS Delivery</span>
                    <p className="font-bold text-slate-800">24 Hours / 7 Days Open</p>
                    <p className="text-[11px] text-slate-500">Express delivery within 30-45 minutes</p>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* NOTIFICATIONS TAB */}
            {/* ======================================================== */}
            {activeNav === 'notifications' && (
              <div className="max-w-2xl mx-auto space-y-3">
                <h3 className="text-sm font-bold text-slate-900">Pharmacy Operational Notifications</h3>
                <div className="space-y-2">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">New Doctor Referral Received</h4>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Dr. Priya Sharma referred patient Arjun Sharma for 90-day maintenance cardio prescription (RX-APOLLO-9921).
                      </p>
                      <span className="text-[10px] text-slate-400 font-medium mt-1 block">15 Oct 2026 • 03:30 PM</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Critical Allergy Alert Flagged</h4>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Patient Arjun Sharma has Penicillin allergy. Prescription Moxclav was automatically locked against dispensing.
                      </p>
                      <span className="text-[10px] text-slate-400 font-medium mt-1 block">10 Oct 2026 • 02:15 PM</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">ABDM Registry Sync Completed</h4>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        All local dispensing transactions synced to National Digital Health Locker gateway.
                      </p>
                      <span className="text-[10px] text-slate-400 font-medium mt-1 block">Today • 09:00 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* AUDIT LOG TAB */}
            {/* ======================================================== */}
            {activeNav === 'audit-log' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">HIPAA &amp; ABDM Compliance Audit Log</h3>
                  <p className="text-xs text-slate-500">Tamper-evident record of all patient lookups, consent verifications, and dispensing timestamps</p>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-4 space-y-2">
                  {[
                    { event: 'PATIENT_CONSENT_OTP_VERIFIED', user: 'Ramesh Chander (B.Pharm)', target: 'Arjun Sharma (PAT-101)', time: 'Today • 11:42 AM', details: 'Authorized 6-digit OTP verification via mobile +91 98765 43210' },
                    { event: 'MEDICATION_DISPENSED', user: 'Ramesh Chander (B.Pharm)', target: 'RX-APOLLO-9924 (Montair LC)', time: '02 Oct 2026 • 11:45 AM', details: 'Full 7 units dispensed under batch BAT-MLC-2026-90' },
                    { event: 'PRESCRIPTION_ACCESSED', user: 'Ramesh Chander (B.Pharm)', target: 'RX-APOLLO-9921 (Telma 40)', time: '15 Sep 2026 • 04:00 PM', details: 'Clinical record viewed after patient consent authorization' },
                    { event: 'PHARMACY_TERMINAL_LOGIN', user: 'Ramesh Chander (STF-PHARM-882)', target: 'Apollo Pharmacy Galleria Hub', time: 'Today • 09:15 AM', details: 'Authenticated via biometric staff credentials' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                            {item.event}
                          </span>
                          <span className="font-bold text-slate-800">{item.target}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1">{item.details} • Logged by: {item.user}</p>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeNav === 'support' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6">
                <UserSupportCenter userRole="pharmacy" />
              </div>
            )}

          </main>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. PRESCRIPTION DETAILS DOCUMENT MODAL */}
      {/* ======================================================== */}
      {viewingRx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-5 max-h-[90vh] flex flex-col animate-in zoom-in-95">

            {/* Header / Hospital Letterhead */}
            <div className="flex items-start justify-between pb-4 border-b-2 border-slate-100 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-cyan-600 text-white flex items-center justify-center shadow-md">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900">{viewingRx.doctorHospital}</h3>
                  <p className="text-xs text-slate-500">Official Electronic Prescription (ABDM Compliant)</p>
                  <p className="text-[10px] text-slate-400 font-mono">Rx ID: {viewingRx.id} • Issued: {viewingRx.datePrescribed}</p>
                </div>
              </div>

              <button onClick={() => setViewingRx(null)} className="text-slate-400 hover:text-slate-700 p-1">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Document Content */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs">

              {/* Doctor & Patient Information */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Prescribing Physician</span>
                  <p className="font-extrabold text-slate-900 text-sm">{viewingRx.doctorName}</p>
                  <p className="text-slate-600">{viewingRx.doctorSpecialty}</p>
                  <p className="text-[10px] text-slate-400 font-mono">Reg No: {viewingRx.doctorRegistrationNo}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Patient Details</span>
                  <p className="font-extrabold text-slate-900 text-sm">{viewingRx.patientName}</p>
                  <p className="text-slate-600">Patient ID: {viewingRx.patientId}</p>
                  <p className="text-[10px] text-slate-400">Validity: Valid for {viewingRx.duration} (Expires {viewingRx.expiryDate})</p>
                </div>
              </div>

              {/* Medication Details */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <div>
                    <span className="text-base font-extrabold text-sky-800">Rx 1. {viewingRx.medicineName}</span>
                    <span className="text-xs text-slate-500 block">Generic: {viewingRx.genericName}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
                    {viewingRx.dosageForm}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Dosage &amp; Route</span>
                    <span className="font-bold text-slate-800">{viewingRx.dosage} ({viewingRx.route})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Frequency</span>
                    <span className="font-bold text-sky-700">{viewingRx.frequency}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Quantity</span>
                    <span className="font-bold text-slate-900">{viewingRx.quantityPrescribed} units</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                  <strong>Special Instructions:</strong> {viewingRx.instructions}
                </div>
              </div>

              {/* Digital Signature */}
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <div>
                    <span className="font-bold text-emerald-900 block text-xs">Digitally Signed &amp; Cryptographically Verified</span>
                    <span className="text-[10px] text-emerald-700 font-mono">Signer: {viewingRx.doctorName} • SHA-256 Verified on ABDM</span>
                  </div>
                </div>
                <Award className="w-5 h-5 text-emerald-600" />
              </div>

            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
              <button
                type="button"
                onClick={() => setViewingRx(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs"
              >
                Close
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => alert(`Printing official digital prescription copy for ${viewingRx.id}...`)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Prescription</span>
                </button>

                {viewingRx.status === 'Active' && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = viewingRx;
                      setViewingRx(null);
                      handleOpenDispenseModal(target);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Package className="w-4 h-4" />
                    <span>Proceed to Dispense</span>
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 7. INTERACTIVE DISPENSING WORKFLOW MODAL */}
      {/* ======================================================== */}
      {dispensingModalRx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95">

            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-200">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Medication Dispensing Terminal</h3>
                  <p className="text-xs text-slate-500">Record physical dispensing &amp; inventory fulfillment</p>
                </div>
              </div>
              <button onClick={() => setDispensingModalRx(null)} className="text-slate-400 hover:text-slate-700 p-1">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmDispensing} className="space-y-4 text-xs">

              {/* Medication Card */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-900 text-sm">{dispensingModalRx.medicineName}</span>
                  <span className="font-bold text-sky-700">{dispensingModalRx.strength}</span>
                </div>
                <p className="text-slate-600">Generic: {dispensingModalRx.genericName}</p>
                <p className="text-slate-500">
                  Prescribed: <strong>{dispensingModalRx.quantityPrescribed} units</strong> • Already Dispensed: <strong>{dispensingModalRx.quantityDispensed} units</strong>
                </p>
              </div>

              {/* Safety Check Confirmation */}
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>
                  <strong>Safety Clearance:</strong> No drug-drug interactions or active patient allergies detected for this medication.
                </span>
              </div>

              {/* Dispense Form Fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Quantity to Dispense:</label>
                  <input
                    type="number"
                    min={1}
                    max={dispensingModalRx.quantityPrescribed - dispensingModalRx.quantityDispensed || dispensingModalRx.quantityPrescribed}
                    value={dispenseQty}
                    onChange={(e) => setDispenseQty(parseInt(e.target.value) || 0)}
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Batch / Lot Number:</label>
                  <input
                    type="text"
                    value={dispenseBatch}
                    onChange={(e) => setDispenseBatch(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono text-slate-900 font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Dispensing Status:</label>
                <select
                  value={dispenseStatus}
                  onChange={(e) => setDispenseStatus(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold text-slate-900"
                >
                  <option value="Dispensed">Dispensed (Full Prescription Complete)</option>
                  <option value="Partially Dispensed">Partially Dispensed (Refill Balance Remaining)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Pharmacist Dispensing Note:</label>
                <textarea
                  rows={2}
                  value={dispenseNote}
                  onChange={(e) => setDispenseNote(e.target.value)}
                  placeholder="e.g. Advised patient to take after meals. Cold-chain storage confirmed."
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setDispensingModalRx(null)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Confirm &amp; Record Dispensing</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Forgot Password Demo Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center mx-auto">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Pharmacy Password Recovery</h3>
            <p className="text-xs text-slate-500">
              For this prototype demo, you can login directly using Staff ID <strong>STF-PHARM-882</strong> and Password <strong>password123</strong>, or use the 1-Click Demo Login button.
            </p>
            <button
              onClick={() => setShowForgotPasswordModal(false)}
              className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs"
            >
              Back to Login
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
