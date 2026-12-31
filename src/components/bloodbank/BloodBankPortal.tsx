import React, { useState, useMemo, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Droplet,
  ShieldAlert,
  HeartPulse,
  Clock,
  Building2,
  User,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Truck,
  MapPin,
  Search,
  Filter,
  RefreshCw,
  ChevronRight,
  ArrowRight,
  Eye,
  Calendar,
  FileText,
  Check,
  ChevronDown,
  CheckSquare,
  Sparkles,
  Navigation,
  Phone,
  Activity,
  BarChart2,
  PieChart,
  Layers,
  PackageCheck,
  AlertCircle,
  Lock,
  LogIn,
  LogOut,
  ArrowUpDown,
  ShieldCheck,
  Thermometer,
  Radio,
  Flame,
  Award,
  SlidersHorizontal,
  UserCheck,
  Stethoscope,
  Info,
  ChevronLeft,
  Share2,
  Copy,
  Printer,
  Boxes,
  Send,
  Timer,
  Plus,
  Ban,
  LifeBuoy
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import {
  BloodGroup,
  BloodComponent,
  BloodRequestPriority,
  BloodRequestStatus,
  BloodRequest,
  BloodInventoryItem,
  BloodBankInstitution,
  BloodBankDoctor,
  BloodBankAlert,
  BloodBankDispatchRecord,
  BloodBankAuditLog
} from '../../types';

// ==========================================
// MOCK DATA: BLOOD INVENTORY
// ==========================================
const INITIAL_BLOOD_INVENTORY: BloodInventoryItem[] = [
  // PRBC (Packed Red Blood Cells) - 2°C to 6°C
  { id: 'INV-PRBC-O-POS', bloodGroup: 'O+', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 28, reservedUnits: 6, unitsAvailableForAllocation: 22, collectionDate: '2026-10-08', expiryDate: '2026-11-19', storageTemp: '3.5°C', storageLocation: 'Cold Room Alpha (Rack A1)', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-PRBC-O-NEG', bloodGroup: 'O-', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 3, reservedUnits: 2, unitsAvailableForAllocation: 1, collectionDate: '2026-10-12', expiryDate: '2026-11-23', storageTemp: '3.6°C', storageLocation: 'Cold Room Alpha (Rack A2 - Universal SOS)', stockStatus: 'Critical Shortage', quarantinedUnits: 0 },
  { id: 'INV-PRBC-A-POS', bloodGroup: 'A+', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 22, reservedUnits: 4, unitsAvailableForAllocation: 18, collectionDate: '2026-10-05', expiryDate: '2026-11-16', storageTemp: '3.8°C', storageLocation: 'Cold Room Alpha (Rack B1)', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-PRBC-A-NEG', bloodGroup: 'A-', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 6, reservedUnits: 1, unitsAvailableForAllocation: 5, collectionDate: '2026-10-10', expiryDate: '2026-11-21', storageTemp: '3.7°C', storageLocation: 'Cold Room Alpha (Rack B2)', stockStatus: 'Low Stock', quarantinedUnits: 0 },
  { id: 'INV-PRBC-B-POS', bloodGroup: 'B+', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 31, reservedUnits: 5, unitsAvailableForAllocation: 26, collectionDate: '2026-10-09', expiryDate: '2026-11-20', storageTemp: '4.0°C', storageLocation: 'Cold Room Alpha (Rack C1)', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-PRBC-B-NEG', bloodGroup: 'B-', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 5, reservedUnits: 2, unitsAvailableForAllocation: 3, collectionDate: '2026-10-11', expiryDate: '2026-11-22', storageTemp: '3.9°C', storageLocation: 'Cold Room Alpha (Rack C2)', stockStatus: 'Low Stock', quarantinedUnits: 0 },
  { id: 'INV-PRBC-AB-POS', bloodGroup: 'AB+', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 14, reservedUnits: 2, unitsAvailableForAllocation: 12, collectionDate: '2026-10-07', expiryDate: '2026-11-18', storageTemp: '4.1°C', storageLocation: 'Cold Room Alpha (Rack D1)', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-PRBC-AB-NEG', bloodGroup: 'AB-', component: 'Packed Red Blood Cells (PRBC)', availableUnits: 2, reservedUnits: 1, unitsAvailableForAllocation: 1, collectionDate: '2026-10-14', expiryDate: '2026-11-25', storageTemp: '3.7°C', storageLocation: 'Cold Room Alpha (Rack D2)', stockStatus: 'Critical Shortage', quarantinedUnits: 0 },

  // Platelets (Random Donor / Apheresis) - 20°C to 24°C with Continuous Agitation
  { id: 'INV-PLT-O-POS', bloodGroup: 'O+', component: 'Platelets', availableUnits: 9, reservedUnits: 3, unitsAvailableForAllocation: 6, collectionDate: '2026-10-14', expiryDate: '2026-10-19', storageTemp: '22.1°C (Agitator #1)', storageLocation: 'Flatbed Agitator Bay 1', stockStatus: 'Near Expiry', quarantinedUnits: 0 },
  { id: 'INV-PLT-A-POS', bloodGroup: 'A+', component: 'Platelets', availableUnits: 8, reservedUnits: 2, unitsAvailableForAllocation: 6, collectionDate: '2026-10-13', expiryDate: '2026-10-18', storageTemp: '22.0°C (Agitator #1)', storageLocation: 'Flatbed Agitator Bay 1', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-PLT-B-POS', bloodGroup: 'B+', component: 'Platelets', availableUnits: 11, reservedUnits: 1, unitsAvailableForAllocation: 10, collectionDate: '2026-10-15', expiryDate: '2026-10-20', storageTemp: '22.3°C (Agitator #2)', storageLocation: 'Flatbed Agitator Bay 2', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-PLT-O-NEG', bloodGroup: 'O-', component: 'Platelets', availableUnits: 3, reservedUnits: 1, unitsAvailableForAllocation: 2, collectionDate: '2026-10-14', expiryDate: '2026-10-19', storageTemp: '22.1°C (Agitator #2)', storageLocation: 'Flatbed Agitator Bay 2', stockStatus: 'Low Stock', quarantinedUnits: 0 },

  // Fresh Frozen Plasma (FFP) - ≤ -18°C
  { id: 'INV-FFP-O-POS', bloodGroup: 'O+', component: 'Fresh Frozen Plasma (FFP)', availableUnits: 45, reservedUnits: 8, unitsAvailableForAllocation: 37, collectionDate: '2026-09-10', expiryDate: '2027-09-09', storageTemp: '-26.5°C', storageLocation: 'Deep Cryo-Freezer 01', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-FFP-AB-POS', bloodGroup: 'AB+', component: 'Fresh Frozen Plasma (FFP)', availableUnits: 18, reservedUnits: 2, unitsAvailableForAllocation: 16, collectionDate: '2026-09-15', expiryDate: '2027-09-14', storageTemp: '-27.0°C (Universal Plasma)', storageLocation: 'Deep Cryo-Freezer 01', stockStatus: 'Available', quarantinedUnits: 0 },
  { id: 'INV-FFP-B-POS', bloodGroup: 'B+', component: 'Fresh Frozen Plasma (FFP)', availableUnits: 24, reservedUnits: 3, unitsAvailableForAllocation: 21, collectionDate: '2026-09-12', expiryDate: '2027-09-11', storageTemp: '-26.0°C', storageLocation: 'Deep Cryo-Freezer 02', stockStatus: 'Available', quarantinedUnits: 0 },

  // Cryoprecipitate
  { id: 'INV-CRYO-ALL', bloodGroup: 'O+', component: 'Cryoprecipitate', availableUnits: 16, reservedUnits: 2, unitsAvailableForAllocation: 14, collectionDate: '2026-09-20', expiryDate: '2027-09-19', storageTemp: '-28.2°C', storageLocation: 'Deep Cryo-Freezer 02', stockStatus: 'Available', quarantinedUnits: 0 },

  // Whole Blood
  { id: 'INV-WB-B-POS', bloodGroup: 'B+', component: 'Whole Blood', availableUnits: 7, reservedUnits: 0, unitsAvailableForAllocation: 7, collectionDate: '2026-10-11', expiryDate: '2026-11-08', storageTemp: '4.2°C', storageLocation: 'Cold Room Beta', stockStatus: 'Available', quarantinedUnits: 0 }
];

// ==========================================
// MOCK DATA: INCOMING BLOOD REQUESTS
// ==========================================
const INITIAL_BLOOD_REQUESTS: BloodRequest[] = [
  {
    id: 'BLD-REQ-2026-901',
    requesterType: 'Hospital',
    priority: 'Critical',
    hospitalId: 'hosp-1',
    hospitalName: 'Apollo Multispecialty Hospital',
    hospitalAddress: 'Mathura Road, Sarita Vihar, New Delhi',
    department: 'Emergency & Trauma Surgery OT-3',
    doctorId: 'doc-vikram',
    doctorName: 'Dr. Vikram Anand',
    doctorSpecialty: 'Chief Orthopedic Trauma Surgeon',
    doctorContact: '+91 98111 88201',
    doctorRegistration: 'MCI-DL-2012-4091',
    bloodGroup: 'O-',
    component: 'Packed Red Blood Cells (PRBC)',
    unitsRequested: 3,
    unitsAllocated: 0,
    requestedAt: '2026-10-16 11:45 AM',
    requiredBy: '2026-10-16 12:45 PM',
    deadlineMinutesRemaining: 24,
    clinicalIndication: 'Grade-IV High-Velocity Polytrauma with Pelvic Fracture, Massive Retroperitoneal Hemorrhage & Hypovolemic Shock (BP: 74/40). Emergency crossmatch requested.',
    deliveryLocation: 'OT-3, 2nd Floor Emergency Wing, Red Trauma Bay',
    status: 'New',
    patientRef: {
      maskedName: 'Ar*** Sh****',
      patientId: 'pat-101',
      ageGender: '42 Yrs • Male',
      bloodGroupConfirmed: 'O-',
      abhaMasked: '91-4829-****-4412',
      crossmatchStatus: 'Emergency Uncrossmatched',
      antibodyScreen: 'Negative'
    },
    specialRequirements: ['Leukoreduced', 'Rapid Thawing Not Required', 'Emergency High-Flow Transfusion Line'],
    timeline: [
      { stage: 'Hospital Requisition Submitted', timestamp: '11:45 AM', actor: 'Dr. Vikram Anand (Apollo Trauma OT)', note: 'STAT critical request submitted via Setu247 EHR emergency hospital bridge.' },
      { stage: 'Automated Triaging', timestamp: '11:46 AM', actor: 'System Gateway', note: 'Priority escalated to CRITICAL (<60 min deadline). SMS & Audio alerts triggered.' }
    ]
  },
  {
    id: 'BLD-REQ-2026-902',
    requesterType: 'Hospital',
    priority: 'Critical',
    hospitalId: 'hosp-2',
    hospitalName: 'Fortis Escorts Heart Institute',
    hospitalAddress: 'Okhla Road, New Delhi',
    department: 'Cardiothoracic Surgery (CTVS OT-1)',
    doctorId: 'doc-priya',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Senior Consultant Cardiac Surgeon',
    doctorContact: '+91 98710 44321',
    doctorRegistration: 'MCI-DL-2014-9921',
    bloodGroup: 'B+',
    component: 'Packed Red Blood Cells (PRBC)',
    unitsRequested: 4,
    unitsAllocated: 4,
    requestedAt: '2026-10-16 10:30 AM',
    requiredBy: '2026-10-16 01:00 PM',
    deadlineMinutesRemaining: 39,
    clinicalIndication: 'Emergency Open Ascending Aortic Aneurysm Repair with Cardiopulmonary Bypass. Severe microvascular coagulopathy post-protamine reversal.',
    deliveryLocation: 'CTVS OT-1, Cardiac Block 3rd Floor',
    status: 'Ready for Dispatch',
    patientRef: {
      maskedName: 'Ra*** Gu****',
      patientId: 'pat-104',
      ageGender: '61 Yrs • Male',
      bloodGroupConfirmed: 'B+',
      abhaMasked: '91-5512-****-3301',
      crossmatchStatus: 'Compatible',
      antibodyScreen: 'Negative'
    },
    specialRequirements: ['Leukoreduced', 'Irradiated Unit', 'Pre-warmed Cold Box Required'],
    timeline: [
      { stage: 'Hospital Requisition Submitted', timestamp: '10:30 AM', actor: 'Dr. Priya Sharma (CTVS)', note: 'Direct hospital requisition placed during elective-turned-emergency bypass.' },
      { stage: 'Request Accepted', timestamp: '10:35 AM', actor: 'Dr. Devendra Roy (Transfusion Dir)', note: 'Verified 4 units B+ PRBC batch compatibility.' },
      { stage: 'Stock Allocated', timestamp: '10:42 AM', actor: 'Staff Tech A. Verma', note: 'Allocated units #B-PRBC-881, #882, #883, #884 from Cold Room Alpha.' },
      { stage: 'Packed for Dispatch', timestamp: '11:15 AM', actor: 'Cold-Chain Dispatch Desk', note: 'Insulated container verified at 3.6°C with barcoded transport seals.' }
    ],
    dispatchDetails: {
      vehicleNumber: 'DL-01-AMB-9912',
      driverName: 'Mukesh Kumar (Dedicated Cryo-Van)',
      driverPhone: '+91 98990 11200',
      coldBoxTemp: '3.6°C',
      dispatchTime: 'Pending Gate Exit'
    }
  },
  {
    id: 'BLD-REQ-2026-903',
    requesterType: 'Patient (Hospital Referred)',
    priority: 'Critical',
    hospitalId: 'hosp-2',
    hospitalName: 'Fortis Memorial Research Institute',
    hospitalAddress: 'Sector 44, Gurugram, Haryana',
    department: 'Obstetrics & High-Risk Delivery Room',
    doctorId: 'doc-ananya',
    doctorName: 'Dr. Ananya Roy',
    doctorSpecialty: 'Senior Obstetrician & Gynecologist',
    doctorContact: '+91 99100 22319',
    doctorRegistration: 'MCI-HR-2016-7782',
    bloodGroup: 'AB-',
    component: 'Fresh Frozen Plasma (FFP)',
    unitsRequested: 2,
    unitsAllocated: 1,
    requestedAt: '2026-10-16 11:10 AM',
    requiredBy: '2026-10-16 01:15 PM',
    deadlineMinutesRemaining: 54,
    clinicalIndication: 'Severe Postpartum Hemorrhage (PPH) following emergency Cesarean section with Uterine Atony. Estimated blood loss > 1800mL. Disseminated Intravascular Coagulation (DIC) risk. Requisition placed by patient family with verified treating hospital reference slip.',
    deliveryLocation: 'Labor Room Red Section, Bed OB-04',
    status: 'Partially Fulfilled',
    patientRef: {
      maskedName: 'Po*** Sh****',
      patientId: 'pat-102',
      ageGender: '34 Yrs • Female',
      bloodGroupConfirmed: 'AB-',
      abhaMasked: '91-3829-****-9102',
      crossmatchStatus: 'In Process',
      antibodyScreen: 'Negative',
      attendantName: 'Rohit Sharma (Spouse)',
      attendantContact: '+91 99100 22319'
    },
    hospitalReference: {
      hospitalName: 'Fortis Memorial Research Institute',
      department: 'Obstetrics & High-Risk Delivery Room',
      ipdOrCaseNumber: 'IPD-FMRI-2026-8812',
      doctorName: 'Dr. Ananya Roy',
      doctorRegistration: 'MCI-HR-2016-7782',
      doctorContact: '+91 99100 22319',
      prescriptionVerified: true,
      referenceNotes: 'Signed hospital requisition form & blood sample tube verified with barcode #BAR-FMRI-9912. Verified by Transfusion Intake Desk.'
    },
    specialRequirements: ['Rapid Thawing Bath 37°C Required', 'Single-Donor Plasma Preferred'],
    timeline: [
      { stage: 'Patient Requisition (Hospital Ref) Ingested', timestamp: '11:10 AM', actor: 'Rohit Sharma (Patient Attendant) / Intake Tech', note: 'Patient attendant presented signed hospital requisition slip from Fortis Memorial (IPD-FMRI-2026-8812).' },
      { stage: 'Hospital Reference Verification', timestamp: '11:14 AM', actor: 'Immunohematology Officer', note: 'Doctor registration MCI-HR-2016-7782 authenticated. Patient hospital admission confirmed.' },
      { stage: 'Partial Allocation', timestamp: '11:22 AM', actor: 'Dr. Devendra Roy', note: '1 Unit AB- FFP allocated. 1 unit awaiting secondary deep freezer check.' }
    ]
  },
  {
    id: 'BLD-REQ-2026-904',
    requesterType: 'Hospital',
    priority: 'Urgent',
    hospitalId: 'hosp-3',
    hospitalName: 'Max Super Speciality Saket',
    hospitalAddress: '1, 2 Press Enclave Marg, Saket, New Delhi',
    department: 'Medical Oncology & Hematology BMT Unit',
    doctorId: 'doc-rajesh',
    doctorName: 'Dr. Rajesh Khanna',
    doctorSpecialty: 'Lead Hemato-Oncologist',
    doctorContact: '+91 98101 55677',
    doctorRegistration: 'MCI-DL-2009-3120',
    bloodGroup: 'A+',
    component: 'Platelets',
    unitsRequested: 2,
    unitsAllocated: 2,
    requestedAt: '2026-10-16 09:15 AM',
    requiredBy: '2026-10-16 02:30 PM',
    deadlineMinutesRemaining: 129,
    clinicalIndication: 'Acute Myeloid Leukemia (AML) Consolidation Chemo Day 14 with severe thrombocytopenia (Platelet count: 9,000/mcL) with spontaneous petechial hemorrhage & epistaxis.',
    deliveryLocation: 'BMT Isolation Ward 4, Room 412',
    status: 'Accepted',
    patientRef: {
      maskedName: 'Ka*** Sh****',
      patientId: 'pat-103',
      ageGender: '19 Yrs • Male',
      bloodGroupConfirmed: 'A+',
      abhaMasked: '91-7721-****-1092',
      crossmatchStatus: 'Compatible',
      antibodyScreen: 'Negative'
    },
    specialRequirements: ['Single Donor Apheresis Platelets (SDAP)', 'Irradiated', 'CMV Seronegative'],
    timeline: [
      { stage: 'Hospital Requisition Submitted', timestamp: '09:15 AM', actor: 'Dr. Rajesh Khanna (BMT)', note: 'Direct hospital requisition for planned prophylactic platelet transfusion.' },
      { stage: 'Accepted by Blood Bank', timestamp: '09:40 AM', actor: 'Staff Tech M. Joshi', note: 'Apheresis Unit #SDAP-A-901 and #902 reserved from Flatbed Agitator 1.' }
    ]
  },
  {
    id: 'BLD-REQ-2026-905',
    requesterType: 'Patient (Hospital Referred)',
    priority: 'Routine',
    hospitalId: 'hosp-4',
    hospitalName: 'AIIMS Trauma & Emergency Centre',
    hospitalAddress: 'Ring Road, Ansari Nagar, New Delhi',
    department: 'Neurosurgery & Spine Operating Suite',
    doctorId: 'doc-kunal',
    doctorName: 'Dr. Kunal Singhania',
    doctorSpecialty: 'Associate Professor of Neurosurgery',
    doctorContact: '+91 98180 99401',
    doctorRegistration: 'MCI-DL-2017-8821',
    bloodGroup: 'O+',
    component: 'Packed Red Blood Cells (PRBC)',
    unitsRequested: 2,
    unitsAllocated: 2,
    requestedAt: '2026-10-16 08:30 AM',
    requiredBy: '2026-10-16 04:00 PM',
    deadlineMinutesRemaining: 219,
    clinicalIndication: 'Elective Craniotomy for Right Cerebellopontine Angle Schwannoma Excision. Crossmatched reserve required. Patient family submitted requisition with certified AIIMS hospital reference.',
    deliveryLocation: 'Neuro OT-2, 4th Floor',
    status: 'Dispatched',
    patientRef: {
      maskedName: 'Su*** Me****',
      patientId: 'pat-105',
      ageGender: '52 Yrs • Female',
      bloodGroupConfirmed: 'O+',
      abhaMasked: '91-1192-****-8842',
      crossmatchStatus: 'Compatible',
      antibodyScreen: 'Negative',
      attendantName: 'Amit Mehta (Son)',
      attendantContact: '+91 98112 00331'
    },
    hospitalReference: {
      hospitalName: 'AIIMS Trauma & Emergency Centre',
      department: 'Neurosurgery & Spine Operating Suite',
      ipdOrCaseNumber: 'IPD-AIIMS-7729',
      doctorName: 'Dr. Kunal Singhania',
      doctorRegistration: 'MCI-DL-2017-8821',
      doctorContact: '+91 98180 99401',
      prescriptionVerified: true,
      referenceNotes: 'Certified AIIMS elective surgery blood requisition letter stamped by Neurosurgery Dept.'
    },
    specialRequirements: ['Standard Leukoreduced PRBC'],
    timeline: [
      { stage: 'Patient Requisition (Hospital Ref) Ingested', timestamp: '08:30 AM', actor: 'Amit Mehta (Patient Attendant)', note: 'Requisition submitted with verified AIIMS hospital reference & signed surgical slip.' },
      { stage: 'Stock Allocated', timestamp: '09:00 AM', actor: 'Staff Tech A. Verma', note: '2 Units O+ PRBC allocated against crossmatched sample.' },
      { stage: 'Dispatched', timestamp: '11:00 AM', actor: 'Courier Express Dispatch', note: 'Transported via Blood-Courier Van DL-04-C-4410.' }
    ],
    dispatchDetails: {
      vehicleNumber: 'DL-04-C-4410',
      driverName: 'Satish Chand (Govt Transfusion Dispatch)',
      driverPhone: '+91 98112 00331',
      coldBoxTemp: '3.9°C',
      dispatchTime: '11:00 AM'
    }
  },
  {
    id: 'BLD-REQ-2026-906',
    requesterType: 'Hospital',
    priority: 'Routine',
    hospitalId: 'hosp-1',
    hospitalName: 'Apollo Multispecialty Hospital',
    hospitalAddress: 'Mathura Road, Sarita Vihar, New Delhi',
    department: 'Gastroenterology & Endoscopy OT',
    doctorId: 'doc-sunil',
    doctorName: 'Dr. Sunil Bansal',
    doctorSpecialty: 'Consultant Gastroenterologist',
    doctorContact: '+91 98103 22910',
    doctorRegistration: 'MCI-DL-2011-1992',
    bloodGroup: 'B-',
    component: 'Packed Red Blood Cells (PRBC)',
    unitsRequested: 1,
    unitsAllocated: 1,
    requestedAt: '2026-10-15 04:00 PM',
    requiredBy: '2026-10-16 11:00 AM',
    deadlineMinutesRemaining: 0,
    clinicalIndication: 'Chronic Liver Cirrhosis with Portal Hypertension and recurrent Upper GI bleeding (Bleeding Esophageal Varices post-banding).',
    deliveryLocation: 'Medical Ward 3B, Bed 312',
    status: 'Completed',
    patientRef: {
      maskedName: 'Vi*** Ku****',
      patientId: 'pat-106',
      ageGender: '58 Yrs • Male',
      bloodGroupConfirmed: 'B-',
      abhaMasked: '91-6621-****-9901',
      crossmatchStatus: 'Compatible',
      antibodyScreen: 'Negative'
    },
    specialRequirements: ['Fresh Unit (< 14 days post collection)'],
    timeline: [
      { stage: 'Hospital Requisition Submitted', timestamp: '15 Oct 04:00 PM', actor: 'Dr. Sunil Bansal', note: 'Direct hospital supportive transfusion requisition.' },
      { stage: 'Allocated & Dispatched', timestamp: '15 Oct 06:30 PM', actor: 'Blood Bank Desk', note: '1 Unit B- PRBC dispatched.' },
      { stage: 'Transfusion Completed', timestamp: '16 Oct 10:15 AM', actor: 'Apollo Staff Nurse M. George', note: 'Transfusion completed with no adverse reaction recorded.' }
    ],
    dispatchDetails: {
      vehicleNumber: 'DL-01-AMB-8812',
      driverName: 'Mukesh Kumar',
      driverPhone: '+91 98990 11200',
      coldBoxTemp: '4.0°C',
      dispatchTime: '15 Oct 06:30 PM',
      handoverConfirmedAt: '15 Oct 07:15 PM',
      handoverRecipientName: 'Staff Nurse Maria George (Emp #NUR-402)'
    }
  }
];

// ==========================================
// MOCK DATA: CONNECTED HOSPITALS
// ==========================================
const CONNECTED_INSTITUTIONS: BloodBankInstitution[] = [
  {
    id: 'hosp-1',
    name: 'Apollo Multispecialty Hospital',
    type: 'Hospital',
    location: 'Sarita Vihar, South Delhi',
    distanceKm: 8.4,
    coordinates: { x: 35, y: 45 },
    authorizedContact: 'Dr. Neeraj Tyagi (Med Sup)',
    contactPhone: '+91 11 2692 5858',
    activeRequestsCount: 2,
    criticalRequestsCount: 1,
    fulfillmentRate: 98.2,
    lastRequestDate: 'Today, 11:45 AM',
    accreditationStatus: 'NABH Accredited Tertiary Care'
  },
  {
    id: 'hosp-2',
    name: 'Fortis Escorts Heart Institute',
    type: 'Hospital',
    location: 'Okhla Road, New Delhi',
    distanceKm: 6.2,
    coordinates: { x: 60, y: 30 },
    authorizedContact: 'Col. (Dr.) Arvind Bahl',
    contactPhone: '+91 11 4713 5000',
    activeRequestsCount: 2,
    criticalRequestsCount: 2,
    fulfillmentRate: 99.0,
    lastRequestDate: 'Today, 11:10 AM',
    accreditationStatus: 'NABH Accredited Cardiac Centre'
  },
  {
    id: 'hosp-3',
    name: 'Max Super Speciality Saket',
    type: 'Hospital',
    location: 'Saket Institutional Area, New Delhi',
    distanceKm: 12.1,
    coordinates: { x: 25, y: 70 },
    authorizedContact: 'Dr. Sandeep Buddhiraja',
    contactPhone: '+91 11 2651 5050',
    activeRequestsCount: 1,
    criticalRequestsCount: 0,
    fulfillmentRate: 97.5,
    lastRequestDate: 'Today, 09:15 AM',
    accreditationStatus: 'JCI & NABH Accredited Hospital'
  },
  {
    id: 'hosp-4',
    name: 'AIIMS Trauma & Emergency Centre',
    type: 'Trauma Centre',
    location: 'Ansari Nagar, New Delhi',
    distanceKm: 9.8,
    coordinates: { x: 50, y: 60 },
    authorizedContact: 'Dr. Amit Gupta (Chief of Trauma Surgery)',
    contactPhone: '+91 11 2659 8700',
    activeRequestsCount: 1,
    criticalRequestsCount: 0,
    fulfillmentRate: 95.8,
    lastRequestDate: 'Today, 08:30 AM',
    accreditationStatus: 'Apex Government Trauma Centre'
  },
  {
    id: 'hosp-5',
    name: 'Medanta The Medicity Hospital',
    type: 'Hospital',
    location: 'CH Bakhtawar Singh Rd, Sector 38, Gurugram',
    distanceKm: 18.5,
    coordinates: { x: 80, y: 75 },
    authorizedContact: 'Dr. Yatin Mehta (Director, Critical Care)',
    contactPhone: '+91 124 414 1414',
    activeRequestsCount: 1,
    criticalRequestsCount: 0,
    fulfillmentRate: 98.4,
    lastRequestDate: 'Today, 11:10 AM',
    accreditationStatus: 'NABH & NABL Multi-Organ Centre'
  }
];

// ==========================================
// MOCK DATA: CONNECTED DOCTORS
// ==========================================
const CONNECTED_DOCTORS: BloodBankDoctor[] = [
  { id: 'doc-vikram', name: 'Dr. Vikram Anand', hospitalName: 'Apollo Multispecialty Hospital', department: 'Trauma & Orthopedic Surgery', specialty: 'MS (Ortho), FNB Trauma', registrationNumber: 'MCI-DL-2012-4091', contactPhone: '+91 98111 88201', activeRequestsCount: 1 },
  { id: 'doc-priya', name: 'Dr. Priya Sharma', hospitalName: 'Fortis Escorts Heart Institute', department: 'Cardiothoracic Surgery', specialty: 'M.Ch (CTVS), Senior Consultant', registrationNumber: 'MCI-DL-2014-9921', contactPhone: '+91 98710 44321', activeRequestsCount: 1 },
  { id: 'doc-ananya', name: 'Dr. Ananya Roy', hospitalName: 'Fortis Memorial Research Institute', department: 'Obstetrics & High-Risk Delivery', specialty: 'MD (OBGYN), DGO', registrationNumber: 'MCI-HR-2016-7782', contactPhone: '+91 99100 22319', activeRequestsCount: 1 },
  { id: 'doc-rajesh', name: 'Dr. Rajesh Khanna', hospitalName: 'Max Super Speciality Saket', department: 'Medical Oncology & BMT', specialty: 'DM (Clinical Hematology)', registrationNumber: 'MCI-DL-2009-3120', contactPhone: '+91 98101 55677', activeRequestsCount: 1 },
  { id: 'doc-kunal', name: 'Dr. Kunal Singhania', hospitalName: 'AIIMS Trauma & Emergency Centre', department: 'Neurosurgery & Spine', specialty: 'M.Ch (Neurosurgery)', registrationNumber: 'MCI-DL-2017-8821', contactPhone: '+91 98180 99401', activeRequestsCount: 1 }
];

// ==========================================
// MOCK DATA: ALERTS
// ==========================================
const INITIAL_ALERTS: BloodBankAlert[] = [
  { id: 'ALT-01', type: 'critical_request', title: 'STAT Critical Request: O- Negative PRBC Needed', message: 'Apollo Emergency Trauma OT-3 submitted STAT requisition for 3 units O- PRBC. Patient in hemorrhagic shock. Deadline in 24 mins.', timestamp: '11:45 AM', priority: 'critical', read: false, relatedRequestId: 'BLD-REQ-2026-901' },
  { id: 'ALT-02', type: 'low_stock', title: 'Critical Stock Alert: O- Negative Inventory', message: 'Only 1 unit of O- Negative PRBC remains unreserved. Universal donor reserves below safety buffer (minimum threshold: 4 units).', timestamp: '11:46 AM', priority: 'critical', read: false },
  { id: 'ALT-03', type: 'deadline_approaching', title: 'Deadline Approaching: Fortis CTVS OT-1', message: 'Requisition BLD-REQ-2026-902 (4 units B+ PRBC) scheduled for surgery handover in 39 minutes. Cold container packed and waiting for courier dispatch.', timestamp: '11:15 AM', priority: 'high', read: true, relatedRequestId: 'BLD-REQ-2026-902' },
  { id: 'ALT-04', type: 'status_change', title: 'Partial Fulfillment: Patient Requisition (Fortis Ref)', message: '1 unit AB- FFP allocated for patient Poonam Sharma (Referred by Fortis Memorial Research Institute). 1 unit pending crossmatch verification.', timestamp: '11:22 AM', priority: 'medium', read: true, relatedRequestId: 'BLD-REQ-2026-903' }
];

// ==========================================
// MOCK DATA: AUDIT LOGS
// ==========================================
const INITIAL_AUDIT_LOGS: BloodBankAuditLog[] = [
  { id: 'LOG-8801', timestamp: 'Today • 11:46 AM', actor: 'System Gateway (ABDM-EHR)', action: 'REQUISITION_INGESTED', target: 'BLD-REQ-2026-901 (Apollo Trauma)', details: 'Received 3 units O- PRBC emergency trauma order via HL7 FHIR BloodRequisition resource.', severity: 'critical' },
  { id: 'LOG-8802', timestamp: 'Today • 11:22 AM', actor: 'Dr. Devendra Roy (Transfusion Dir)', action: 'PARTIAL_STOCK_ALLOCATED', target: 'BLD-REQ-2026-903 (Patient: Poonam Sharma / Fortis Ref)', details: 'Allocated 1 unit AB- FFP from Cryo-Freezer 01 against verified hospital requisition slip #FMRI-OBG-441. Second unit marked awaiting stock verification.', severity: 'warning' },
  { id: 'LOG-8803', timestamp: 'Today • 10:42 AM', actor: 'Tech A. Verma (Immunohematology)', action: 'STOCK_RESERVED_CROSSMATCHED', target: 'BLD-REQ-2026-902 (Fortis CTVS)', details: 'Crossmatched and reserved 4 units B+ PRBC (#881, #882, #883, #884). Cold box calibrated to 3.6°C.', severity: 'info' },
  { id: 'LOG-8804', timestamp: 'Today • 09:40 AM', actor: 'Tech M. Joshi (Apheresis Lab)', action: 'APHERESIS_UNITS_RESERVED', target: 'BLD-REQ-2026-904 (Max Saket BMT)', details: 'Reserved 2 units single-donor apheresis platelets (SDAP) on Agitator 1. Irradiated label attached.', severity: 'info' },
  { id: 'LOG-8805', timestamp: 'Today • 08:00 AM', actor: 'Dr. Devendra Roy (Director)', action: 'DAILY_INVENTORY_RECONCILIATION', target: 'Depot Stock Register', details: 'Morning physical stock audit confirmed 198 total blood and component units. Cold chain integrity certified.', severity: 'info' }
];

export const BloodBankPortal: React.FC = () => {
  const { showToast } = usePlatform();

  const addToast = (t: { id?: string; type: 'success' | 'info' | 'warning' | 'error'; title: string; message?: string }) => {
    showToast(t.type, t.title, t.message);
  };

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDetailsModalOpen(false);
        setIsAllocationModalOpen(false);
        setIsDispatchModalOpen(false);
        setIsRejectModalOpen(false);
        setIsAddBatchModalOpen(false);
        setIsCreateRequisitionModalOpen(false);
        setShowForgotPasswordModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Authentication State (Requires login first before entering dashboard)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loginStaffId, setLoginStaffId] = useState('STF-BB-402');
  const [loginPassword, setLoginPassword] = useState('demo123');
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);

  // Active Navigation Tab
  type BloodBankTab =
    | 'dashboard'
    | 'urgent-requests'
    | 'all-requests'
    | 'inventory'
    | 'institutions'
    | 'doctors'
    | 'dispatch'
    | 'geo-map'
    | 'notifications'
    | 'analytics'
    | 'audit-logs'
    | 'profile'
    | 'support';

  const [activeTab, setActiveTab] = useState<BloodBankTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Core Data States
  const [requests, setRequests] = useState<BloodRequest[]>(INITIAL_BLOOD_REQUESTS);
  const [inventory, setInventory] = useState<BloodInventoryItem[]>(INITIAL_BLOOD_INVENTORY);
  const [alerts, setAlerts] = useState<BloodBankAlert[]>(INITIAL_ALERTS);
  const [auditLogs, setAuditLogs] = useState<BloodBankAuditLog[]>(INITIAL_AUDIT_LOGS);

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBloodGroupFilter, setSelectedBloodGroupFilter] = useState<string>('all');
  const [selectedComponentFilter, setSelectedComponentFilter] = useState<string>('all');
  const [selectedPriorityFilter, setSelectedPriorityFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedInstitutionFilter, setSelectedInstitutionFilter] = useState<string>('all');
  const [selectedRequesterFilter, setSelectedRequesterFilter] = useState<'all' | 'Hospital' | 'Patient (Hospital Referred)'>('all');
  const [sortBy, setSortBy] = useState<'deadline' | 'priority' | 'time'>('deadline');

  // Modals & Workflows
  const [selectedRequest, setSelectedRequest] = useState<BloodRequest | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [allocationUnits, setAllocationUnits] = useState<number>(1);
  const [allocationNote, setAllocationNote] = useState('Verified ABO/Rh compatibility and crossmatch negative. Units allocated for patient reserve.');

  // Rejection Modal
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  // Dispatch Modal
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState(false);
  const [dispatchVehicle, setDispatchVehicle] = useState('DL-01-AMB-9912 (Dedicated Transfusion Courier)');
  const [dispatchDriver, setDispatchDriver] = useState('Mukesh Kumar (Certified Cold-Chain Handler)');
  const [dispatchTemp, setDispatchTemp] = useState('3.8°C (Insulated Cold-Box Pack)');

  // Replenish / Add Batch Modal
  const [isAddBatchModalOpen, setIsAddBatchModalOpen] = useState(false);
  const [batchGroup, setBatchGroup] = useState<BloodGroup>('O-');
  const [batchComponent, setBatchComponent] = useState<BloodComponent>('Packed Red Blood Cells (PRBC)');
  const [batchQuantity, setBatchQuantity] = useState(4);

  // New Requisition Intake Modal States
  const [isCreateRequisitionModalOpen, setIsCreateRequisitionModalOpen] = useState(false);
  const [newReqType, setNewReqType] = useState<'Hospital' | 'Patient (Hospital Referred)'>('Hospital');
  const [newReqHospital, setNewReqHospital] = useState('Apollo Multispecialty Hospital');
  const [newReqDept, setNewReqDept] = useState('Emergency Trauma Care');
  const [newReqDoctor, setNewReqDoctor] = useState('Dr. Vikram Anand');
  const [newReqDoctorReg, setNewReqDoctorReg] = useState('MCI-DL-2012-4091');
  const [newReqDoctorContact, setNewReqDoctorContact] = useState('+91 98111 88201');
  const [newReqPatientName, setNewReqPatientName] = useState('Rameshwar Singh');
  const [newReqPatientAge, setNewReqPatientAge] = useState('45 Yrs • Male');
  const [newReqBloodGroup, setNewReqBloodGroup] = useState<BloodGroup>('O-');
  const [newReqComponent, setNewReqComponent] = useState<BloodComponent>('Packed Red Blood Cells (PRBC)');
  const [newReqUnits, setNewReqUnits] = useState(2);
  const [newReqPriority, setNewReqPriority] = useState<BloodRequestPriority>('Critical');
  const [newReqIndication, setNewReqIndication] = useState('Acute hemorrhagic shock post road traffic accident.');
  const [newReqLocation, setNewReqLocation] = useState('Trauma ICU Bay 3, Bed 108');

  // Patient Requisition with Hospital Ref specifics
  const [newReqAttendantName, setNewReqAttendantName] = useState('Sunita Singh (Wife)');
  const [newReqAttendantContact, setNewReqAttendantContact] = useState('+91 98711 00293');
  const [newReqRefHospital, setNewReqRefHospital] = useState('Max Super Speciality Saket');
  const [newReqRefCaseNo, setNewReqRefCaseNo] = useState('IPD-MAX-2026-9041');
  const [newReqRefDoctor, setNewReqRefDoctor] = useState('Dr. Rajesh Khanna');
  const [newReqRefDoctorReg, setNewReqRefDoctorReg] = useState('MCI-DL-2009-3120');
  const [newReqSlipVerified, setNewReqSlipVerified] = useState(true);

  // Selected Map Marker
  const [selectedMapInstitution, setSelectedMapInstitution] = useState<BloodBankInstitution | null>(null);

  // -------------------------------------------------------------
  // COMPUTED STATISTICS
  // -------------------------------------------------------------
  const stats = useMemo(() => {
    const totalRequests = requests.length;
    const criticalRequests = requests.filter(r => r.priority === 'Critical' && r.status !== 'Completed' && r.status !== 'Rejected').length;
    const awaitingConfirmation = requests.filter(r => r.status === 'New' || r.status === 'Under Review').length;
    const inPreparation = requests.filter(r => r.status === 'Accepted' || r.status === 'Partially Fulfilled' || r.status === 'Ready for Dispatch').length;
    const completedRequests = requests.filter(r => r.status === 'Completed').length;

    // Total PRBC units available
    const totalPrbcAvailable = inventory
      .filter(i => i.component === 'Packed Red Blood Cells (PRBC)')
      .reduce((acc, curr) => acc + curr.availableUnits, 0);

    // Low stock count
    const lowStockCount = inventory.filter(i => i.stockStatus === 'Low Stock' || i.stockStatus === 'Critical Shortage').length;

    // Requests deadline < 60 mins
    const approachingDeadlineCount = requests.filter(r => r.status !== 'Completed' && r.status !== 'Rejected' && r.deadlineMinutesRemaining <= 60).length;

    return {
      totalRequests,
      criticalRequests,
      awaitingConfirmation,
      inPreparation,
      completedRequests,
      totalPrbcAvailable,
      lowStockCount,
      approachingDeadlineCount
    };
  }, [requests, inventory]);

  // Critical incoming request approaching deadline (for top broadcast)
  const imminentCriticalRequest = useMemo(() => {
    return requests
      .filter(r => r.priority === 'Critical' && r.status !== 'Completed' && r.status !== 'Rejected')
      .sort((a, b) => a.deadlineMinutesRemaining - b.deadlineMinutesRemaining)[0] || null;
  }, [requests]);

  // Filtered Requests
  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      // Search
      const matchesSearch =
        req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.hospitalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.clinicalIndication.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (req.patientRef?.maskedName && req.patientRef.maskedName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (req.hospitalReference?.hospitalName && req.hospitalReference.hospitalName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (req.hospitalReference?.ipdOrCaseNumber && req.hospitalReference.ipdOrCaseNumber.toLowerCase().includes(searchQuery.toLowerCase()));

      // Filters
      const matchesGroup = selectedBloodGroupFilter === 'all' || req.bloodGroup === selectedBloodGroupFilter;
      const matchesComponent = selectedComponentFilter === 'all' || req.component === selectedComponentFilter;
      const matchesPriority = selectedPriorityFilter === 'all' || req.priority === selectedPriorityFilter;
      const matchesStatus = selectedStatusFilter === 'all' || req.status === selectedStatusFilter;
      const matchesInstitution = selectedInstitutionFilter === 'all' || req.hospitalId === selectedInstitutionFilter;
      const matchesRequester = selectedRequesterFilter === 'all' || req.requesterType === selectedRequesterFilter;

      return matchesSearch && matchesGroup && matchesComponent && matchesPriority && matchesStatus && matchesInstitution && matchesRequester;
    }).sort((a, b) => {
      if (sortBy === 'deadline') {
        return a.deadlineMinutesRemaining - b.deadlineMinutesRemaining;
      }
      if (sortBy === 'priority') {
        const order: Record<BloodRequestPriority, number> = { 'Critical': 1, 'Urgent': 2, 'Routine': 3 };
        return order[a.priority] - order[b.priority];
      }
      return 0;
    });
  }, [requests, searchQuery, selectedBloodGroupFilter, selectedComponentFilter, selectedPriorityFilter, selectedStatusFilter, selectedInstitutionFilter, selectedRequesterFilter, sortBy]);

  // -------------------------------------------------------------
  // ACTIONS & WORKFLOW HANDLERS
  // -------------------------------------------------------------

  const handleOpenDetails = (req: BloodRequest) => {
    setSelectedRequest(req);
    setIsDetailsModalOpen(true);
  };

  const handleOpenAllocation = (req: BloodRequest) => {
    setSelectedRequest(req);
    // Find unallocated units needed
    const remainingNeeded = Math.max(1, req.unitsRequested - req.unitsAllocated);
    setAllocationUnits(remainingNeeded);
    setIsAllocationModalOpen(true);
  };

  const handleConfirmAllocation = () => {
    if (!selectedRequest) return;

    // Check available inventory
    const matchingInventory = inventory.find(i =>
      i.bloodGroup === selectedRequest.bloodGroup &&
      i.component === selectedRequest.component
    );

    if (!matchingInventory || matchingInventory.unitsAvailableForAllocation < allocationUnits) {
      addToast({
        id: `toast-err-${Date.now()}`,
        type: 'error',
        title: 'Insufficient Eligible Stock',
        message: `Only ${matchingInventory ? matchingInventory.unitsAvailableForAllocation : 0} units of ${selectedRequest.bloodGroup} ${selectedRequest.component} available for allocation.`
      });
      return;
    }

    // Decrement available inventory and increment reserved
    setInventory(prev => prev.map(item => {
      if (item.id === matchingInventory.id) {
        const newAvailable = item.availableUnits - allocationUnits;
        const newReserved = item.reservedUnits + allocationUnits;
        const newAvailableForAlloc = item.unitsAvailableForAllocation - allocationUnits;
        return {
          ...item,
          availableUnits: newAvailable,
          reservedUnits: newReserved,
          unitsAvailableForAllocation: newAvailableForAlloc,
          stockStatus: newAvailableForAlloc <= 2 ? 'Critical Shortage' : newAvailableForAlloc <= 6 ? 'Low Stock' : 'Available'
        };
      }
      return item;
    }));

    // Update Request status
    const newAllocatedTotal = selectedRequest.unitsAllocated + allocationUnits;
    const isFullyAllocated = newAllocatedTotal >= selectedRequest.unitsRequested;
    const newStatus: BloodRequestStatus = isFullyAllocated ? 'Ready for Dispatch' : 'Partially Fulfilled';

    const newEvent = {
      stage: isFullyAllocated ? 'Fully Allocated & Crossmatched' : 'Partially Allocated',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: 'Dr. Devendra Roy (Transfusion Dir)',
      note: `${allocationUnits} unit(s) of ${selectedRequest.bloodGroup} ${selectedRequest.component} allocated. Note: ${allocationNote}`
    };

    const updatedRequest: BloodRequest = {
      ...selectedRequest,
      unitsAllocated: newAllocatedTotal,
      status: newStatus,
      timeline: [...selectedRequest.timeline, newEvent]
    };

    setRequests(prev => prev.map(r => r.id === selectedRequest.id ? updatedRequest : r));
    setSelectedRequest(updatedRequest);

    // Audit Log
    const newLog: BloodBankAuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      actor: 'Dr. Devendra Roy (STF-BB-402)',
      action: 'STOCK_ALLOCATED',
      target: `${selectedRequest.id} (${selectedRequest.hospitalName})`,
      details: `Allocated ${allocationUnits} unit(s) of ${selectedRequest.bloodGroup} ${selectedRequest.component}. New Status: ${newStatus}`,
      severity: 'info'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setIsAllocationModalOpen(false);

    addToast({
      id: `toast-alloc-${Date.now()}`,
      type: 'success',
      title: 'Blood Units Successfully Allocated',
      message: `${allocationUnits} units of ${selectedRequest.bloodGroup} allocated to ${selectedRequest.hospitalName}. Status set to ${newStatus}.`
    });
  };

  const handleConfirmDispatch = () => {
    if (!selectedRequest) return;

    const newEvent = {
      stage: 'Dispatched via Cryo-Ambulance',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: 'Dispatch Operations Lead',
      note: `Units packed in validated cold-box container. Carrier: ${dispatchVehicle}. Driver: ${dispatchDriver}. Container Temp: ${dispatchTemp}.`
    };

    const updated: BloodRequest = {
      ...selectedRequest,
      status: 'Dispatched',
      dispatchDetails: {
        vehicleNumber: dispatchVehicle,
        driverName: dispatchDriver,
        driverPhone: '+91 98990 11200',
        coldBoxTemp: dispatchTemp,
        dispatchTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      timeline: [...selectedRequest.timeline, newEvent]
    };

    setRequests(prev => prev.map(r => r.id === selectedRequest.id ? updated : r));
    setSelectedRequest(updated);

    // Add to audit logs
    const newLog: BloodBankAuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      actor: 'Dispatch Desk (STF-BB-402)',
      action: 'ORDER_DISPATCHED',
      target: `${selectedRequest.id} -> ${selectedRequest.hospitalName}`,
      details: `Dispatched ${selectedRequest.unitsAllocated} units under ${dispatchTemp} in vehicle ${dispatchVehicle}.`,
      severity: 'info'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setIsDispatchModalOpen(false);

    addToast({
      id: `toast-disp-${Date.now()}`,
      type: 'success',
      title: 'Blood Units Dispatched',
      message: `Emergency blood dispatch underway for ${selectedRequest.hospitalName} (${dispatchVehicle}).`
    });
  };

  const handleConfirmHandover = (req: BloodRequest) => {
    const newEvent = {
      stage: 'Handover & Transfusion Confirmed',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: 'Hospital Blood Bank Officer',
      note: 'Verified seal integrity and temperature upon arrival. Transfusion initiated.'
    };

    const updated: BloodRequest = {
      ...req,
      status: 'Completed',
      timeline: [...req.timeline, newEvent],
      dispatchDetails: req.dispatchDetails ? {
        ...req.dispatchDetails,
        handoverConfirmedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        handoverRecipientName: 'Senior Transfusion Nurse (Apollo SARITA)'
      } : undefined
    };

    setRequests(prev => prev.map(r => r.id === req.id ? updated : r));
    if (selectedRequest?.id === req.id) {
      setSelectedRequest(updated);
    }

    const newLog: BloodBankAuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      actor: 'Hospital Receiving Staff',
      action: 'HANDOVER_COMPLETED',
      target: `${req.id}`,
      details: 'Recipient hospital confirmed temperature check and biological integrity. Case completed.',
      severity: 'info'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    addToast({
      id: `toast-comp-${Date.now()}`,
      type: 'success',
      title: 'Transfusion Requisition Completed',
      message: `Requisition ${req.id} finalized and logged to national transfusion registry.`
    });
  };

  const handleRejectRequest = () => {
    if (!selectedRequest || !rejectionReason.trim()) return;

    const newEvent = {
      stage: 'Requisition Rejected with Reason',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: 'Dr. Devendra Roy (Transfusion Dir)',
      note: `Clinical rejection recorded: ${rejectionReason}`
    };

    const updated: BloodRequest = {
      ...selectedRequest,
      status: 'Rejected',
      rejectionReason,
      timeline: [...selectedRequest.timeline, newEvent]
    };

    setRequests(prev => prev.map(r => r.id === selectedRequest.id ? updated : r));
    setSelectedRequest(updated);

    const newLog: BloodBankAuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      actor: 'Dr. Devendra Roy (STF-BB-402)',
      action: 'REQUISITION_REJECTED',
      target: `${selectedRequest.id}`,
      details: `Rejection justification: ${rejectionReason}`,
      severity: 'warning'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setIsRejectModalOpen(false);
    setRejectionReason('');

    addToast({
      id: `toast-rej-${Date.now()}`,
      type: 'info',
      title: 'Requisition Formally Rejected',
      message: `Request ${selectedRequest.id} marked as rejected with documented clinical reason.`
    });
  };

  const handleReplenishBatch = () => {
    setInventory(prev => prev.map(item => {
      if (item.bloodGroup === batchGroup && item.component === batchComponent) {
        const newAvail = item.availableUnits + batchQuantity;
        const newAvailAlloc = item.unitsAvailableForAllocation + batchQuantity;
        return {
          ...item,
          availableUnits: newAvail,
          unitsAvailableForAllocation: newAvailAlloc,
          stockStatus: 'Available'
        };
      }
      return item;
    }));

    const newLog: BloodBankAuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      actor: 'Dr. Devendra Roy (Director)',
      action: 'INVENTORY_REPLENISHED',
      target: `${batchGroup} ${batchComponent}`,
      details: `Received donation batch of ${batchQuantity} fresh units from Voluntary Blood Camp.`,
      severity: 'info'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setIsAddBatchModalOpen(false);

    addToast({
      id: `toast-batch-${Date.now()}`,
      type: 'success',
      title: 'Blood Stock Successfully Replenished',
      message: `Added ${batchQuantity} units of ${batchGroup} ${batchComponent} to inventory.`
    });
  };

  const handleCreateRequisition = () => {
    const randomSuffix = Math.floor(910 + Math.random() * 80);
    const reqId = `BLD-REQ-2026-${randomSuffix}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newReq: BloodRequest = {
      id: reqId,
      requesterType: newReqType,
      priority: newReqPriority,
      hospitalId: newReqType === 'Hospital' ? 'hosp-1' : 'hosp-3',
      hospitalName: newReqType === 'Hospital' ? newReqHospital : `${newReqRefHospital} (Patient Requisition)`,
      hospitalAddress: newReqType === 'Hospital' ? 'Sarita Vihar, South Delhi' : 'Press Enclave Marg, Saket, New Delhi',
      department: newReqType === 'Hospital' ? newReqDept : 'Inpatient Care Unit',
      doctorId: newReqType === 'Hospital' ? 'doc-vikram' : 'doc-rajesh',
      doctorName: newReqType === 'Hospital' ? newReqDoctor : newReqRefDoctor,
      doctorSpecialty: newReqType === 'Hospital' ? 'Attending Specialist' : 'Treating Physician',
      doctorContact: newReqType === 'Hospital' ? newReqDoctorContact : '+91 98101 55677',
      doctorRegistration: newReqType === 'Hospital' ? newReqDoctorReg : newReqRefDoctorReg,
      bloodGroup: newReqBloodGroup,
      component: newReqComponent,
      unitsRequested: Number(newReqUnits),
      unitsAllocated: 0,
      requestedAt: `Today, ${timeStr}`,
      requiredBy: newReqPriority === 'Critical' ? 'Within 45 Mins' : newReqPriority === 'Urgent' ? 'Within 2 Hours' : 'Within 6 Hours',
      deadlineMinutesRemaining: newReqPriority === 'Critical' ? 45 : newReqPriority === 'Urgent' ? 120 : 360,
      clinicalIndication: newReqIndication,
      deliveryLocation: newReqLocation,
      status: 'New',
      patientRef: {
        maskedName: newReqPatientName.length > 4 ? `${newReqPatientName.slice(0, 2)}*** ${newReqPatientName.slice(-2)}` : `${newReqPatientName}*`,
        patientId: `pat-${Math.floor(110 + Math.random() * 800)}`,
        ageGender: newReqPatientAge,
        bloodGroupConfirmed: newReqBloodGroup,
        abhaMasked: '91-5521-****-4419',
        crossmatchStatus: 'In Process',
        antibodyScreen: 'Negative',
        attendantName: newReqType === 'Patient (Hospital Referred)' ? newReqAttendantName : undefined,
        attendantContact: newReqType === 'Patient (Hospital Referred)' ? newReqAttendantContact : undefined
      },
      hospitalReference: newReqType === 'Patient (Hospital Referred)' ? {
        hospitalName: newReqRefHospital,
        department: 'Treating Inpatient Ward',
        ipdOrCaseNumber: newReqRefCaseNo,
        doctorName: newReqRefDoctor,
        doctorRegistration: newReqRefDoctorReg,
        doctorContact: '+91 98101 55677',
        prescriptionVerified: newReqSlipVerified,
        referenceNotes: 'Hospital requisition slip signed by treating physician authenticated at depot intake.'
      } : undefined,
      specialRequirements: ['Standard Leukoreduced PRBC'],
      timeline: [
        {
          stage: newReqType === 'Hospital' ? 'Hospital Direct Requisition Submitted' : 'Patient Requisition (Hospital Ref) Ingested',
          timestamp: timeStr,
          actor: newReqType === 'Hospital' ? `${newReqDoctor} (${newReqHospital})` : `${newReqAttendantName} (Patient Attendant)`,
          note: newReqType === 'Hospital'
            ? 'STAT emergency requisition placed directly by hospital clinical team.'
            : `Requisition submitted with verified hospital reference from ${newReqRefHospital} (${newReqRefCaseNo}).`
        }
      ]
    };

    setRequests(prev => [newReq, ...prev]);

    const newLog: BloodBankAuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: `Today • ${timeStr}`,
      actor: newReqType === 'Hospital' ? `${newReqHospital} (EHR Bridge)` : `Intake Officer (Patient: ${newReqPatientName})`,
      action: 'REQUISITION_INGESTED',
      target: `${reqId} (${newReqType === 'Hospital' ? newReqHospital : `Patient with ${newReqRefHospital} Ref`})`,
      details: `${newReqUnits} units ${newReqBloodGroup} ${newReqComponent} queued. Channel: ${newReqType}. Direct clinic requests restricted under NBTC regulations.`,
      severity: newReqPriority === 'Critical' ? 'critical' : 'info'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setIsCreateRequisitionModalOpen(false);

    addToast({
      id: `toast-new-${Date.now()}`,
      type: 'success',
      title: 'Blood Requisition Successfully Queued',
      message: `${newReqType} order for ${newReqUnits} units of ${newReqBloodGroup} ${newReqComponent} is now active.`
    });
  };

  const handleFormLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!loginStaffId.trim()) {
      addToast({
        id: `toast-err-${Date.now()}`,
        type: 'error',
        title: 'Staff ID Required',
        message: 'Please provide your Blood Bank Staff ID (e.g. STF-BB-402).'
      });
      return;
    }
    if (!loginPassword.trim()) {
      addToast({
        id: `toast-err-${Date.now()}`,
        type: 'error',
        title: 'Password Required',
        message: 'Please provide your password credentials.'
      });
      return;
    }

    setIsAuthenticated(true);
    setActiveTab('dashboard');
    addToast({
      id: `toast-auth-${Date.now()}`,
      type: 'success',
      title: 'Blood Bank Terminal Unlocked',
      message: `Signed in as ${loginStaffId}. Central Transfusion Operations Dashboard active.`
    });
  };

  const handleQuickDemoLogin = () => {
    setLoginStaffId('STF-BB-402');
    setLoginPassword('demo123');
    setIsAuthenticated(true);
    setActiveTab('dashboard');
    addToast({
      id: `toast-auth-${Date.now()}`,
      type: 'success',
      title: 'Authenticated as Transfusion Director',
      message: 'Access granted to Setu247 Central Blood & Biologics Bank.'
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    addToast({
      id: `toast-logout-${Date.now()}`,
      type: 'info',
      title: 'Signed Out from Terminal',
      message: 'Blood bank session closed. Please log in to access the dashboard.'
    });
  };

  // Helper for priority badge styling
  const renderPriorityBadge = (priority: BloodRequestPriority) => {
    switch (priority) {
      case 'Critical':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-600 text-white animate-pulse shadow-xs">
            <Flame className="w-3.5 h-3.5" />
            <span>CRITICAL (IMMEDIATE)</span>
          </span>
        );
      case 'Urgent':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-xs">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>URGENT (&lt; 2 HRS)</span>
          </span>
        );
      case 'Routine':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
            <Clock className="w-3.5 h-3.5 text-sky-600" />
            <span>ROUTINE (ELECTIVE)</span>
          </span>
        );
    }
  };

  // Helper for status badge styling
  const renderStatusBadge = (status: BloodRequestStatus) => {
    const config: Record<BloodRequestStatus, { bg: string; text: string; border: string }> = {
      'New': { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
      'Under Review': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
      'Accepted': { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
      'Partially Fulfilled': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
      'Awaiting Stock': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
      'Ready for Dispatch': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-300' },
      'Dispatched': { bg: 'bg-blue-600', text: 'text-white', border: 'border-blue-600' },
      'Completed': { bg: 'bg-emerald-600', text: 'text-white', border: 'border-emerald-600' },
      'Rejected': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
      'Cancelled': { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-300' }
    };
    const c = config[status] || { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-300' };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${c.bg} ${c.text} ${c.border}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">

      {/* ======================================================== */}
      {/* PERSISTENT DEMO DISCLAIMER BANNER (STICKY) */}
      {/* ======================================================== */}
      <div className="sticky top-0 z-40 bg-amber-500 text-slate-950 px-4 py-1.5 text-[11px] font-extrabold flex items-center justify-between shadow-xs select-none">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <span className="flex items-center gap-1.5 uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5 text-slate-950" />
            <span>DEMO ENVIRONMENT — FICTIONAL DATA ONLY — NOT FOR REAL MEDICAL USE</span>
          </span>
          <span className="hidden sm:inline-block font-medium text-slate-900 text-[10px]">
            Centralized Digital Healthcare System • Simulated Blood Bank Operations
          </span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* CRITICAL REQUEST LIVE BROADCAST MARQUEE */}
      {/* ======================================================== */}
      {imminentCriticalRequest && isAuthenticated && (
        <div className="sticky top-[29px] z-30 bg-gradient-to-r from-rose-950 via-rose-900 to-slate-950 text-white px-4 py-2 border-b border-rose-500/40 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap text-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
              </span>
              <div className="flex items-center gap-2">
                <span className="font-extrabold uppercase tracking-wider text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded text-[10px] border border-rose-500/30">
                  STAT EMERGENCY ALERT
                </span>
                <span className="font-semibold text-rose-100">
                  {imminentCriticalRequest.hospitalName} ({imminentCriticalRequest.department}) requires{' '}
                  <strong className="text-white underline font-mono text-sm">{imminentCriticalRequest.unitsRequested} Units of {imminentCriticalRequest.bloodGroup} {imminentCriticalRequest.component}</strong>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs bg-black/30 px-2 py-1 rounded">
                <Clock className="w-3.5 h-3.5" />
                <span>Needed in ~{imminentCriticalRequest.deadlineMinutesRemaining} mins</span>
              </div>
              <button
                onClick={() => {
                  setSelectedRequest(imminentCriticalRequest);
                  setIsDetailsModalOpen(true);
                }}
                className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center gap-1"
              >
                <span>Fulfill Request</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. BLOOD BANK LOGIN SCREEN (IF LOGGED OUT) */}
      {/* ======================================================== */}
      {!isAuthenticated ? (
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-slate-100 via-rose-50/40 to-slate-100">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-col items-center text-center gap-2">
              <img
                src="/setu247-logo.png"
                alt="Setu 247 — Connecting Healthcare | 24*7"
                className="h-12 w-auto object-contain"
              />
              <div>
                <h1 className="text-lg font-extrabold text-slate-900 tracking-tight">BloodLink</h1>
                <p className="text-xs text-slate-500">Central Transfusion & Blood Depot Gateway</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-50/80 border border-rose-200 text-xs text-rose-900 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authorized Blood Bank Terminal</p>
                <p className="text-[11px] text-rose-800 mt-0.5">
                  Restricted access for certified immunohematology officers and blood bank laboratory technicians.
                </p>
              </div>
            </div>

            <form onSubmit={handleFormLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Blood Bank Depot / Registration ID
                </label>
                <input
                  type="text"
                  value="DL-BB-2022-0994 (Setu247 Central Transfusion Depot)"
                  disabled
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-xs font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Authorized Staff ID
                </label>
                <input
                  type="text"
                  value={loginStaffId}
                  onChange={(e) => setLoginStaffId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  placeholder="e.g. STF-BB-402"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPasswordModal(true)}
                    className="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  placeholder="••••••••"
                />
              </div>

              {/* Quick Demo Credentials Pill Selection */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Quick Preset Staff Credentials
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginStaffId('STF-BB-402');
                      setLoginPassword('demo123');
                    }}
                    className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${loginStaffId === 'STF-BB-402'
                        ? 'border-rose-300 bg-rose-50/70 text-rose-900 font-bold shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                  >
                    <p className="font-bold text-[11px] truncate">Dr. Devendra Roy</p>
                    <p className="text-[10px] text-slate-500 font-mono">STF-BB-402 (Director)</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLoginStaffId('STF-BB-308');
                      setLoginPassword('demo123');
                    }}
                    className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${loginStaffId === 'STF-BB-308'
                        ? 'border-rose-300 bg-rose-50/70 text-rose-900 font-bold shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                  >
                    <p className="font-bold text-[11px] truncate">Pooja Deshmukh</p>
                    <p className="text-[10px] text-slate-500 font-mono">STF-BB-308 (Technician)</p>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Blood Depot</span>
              </button>
            </form>

            {/* Quick Demo 1-Click Login */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>1-Click Demo Login as Dr. Devendra Roy (Director)</span>
              </button>
            </div>

            {/* Pre-Login Need Help & Support Section */}
            <PreLoginHelpSupport
              portalRole="bloodbank"
              portalName="Blood Transfusion & Depot Grid"
            />
          </div>
        </div>
      ) : (
        /* ======================================================== */
        /* AUTHENTICATED BLOOD BANK OPERATIONAL WORKSPACE */
        /* ======================================================== */
        <div className="flex-1 flex flex-col md:flex-row min-h-0">

          {/* ====================================================== */}
          {/* SIDEBAR NAVIGATION */}
          {/* ====================================================== */}
          <aside className={`w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col transition-all duration-300 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:self-start md:overflow-y-auto no-scrollbar ${sidebarCollapsed ? 'md:w-16' : 'md:w-64'
            }`}>
            {/* Blood Bank Identity Header */}
            <div className="p-3 sm:p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-red-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20 flex-shrink-0">
                  <Droplet className="w-4 h-4 sm:w-5 sm:h-5 fill-white/20" />
                </div>
                <div className="overflow-hidden">
                  <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">Setu247 Central BB</h2>
                  <p className="text-[9px] sm:text-[10px] text-slate-500 font-mono">DL-BB-2022-0994</p>
                </div>
              </div>

              {/* Mobile Logout Button */}
              <button
                onClick={handleLogout}
                className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>

              {/* Desktop Sidebar Collapse Toggle */}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="hidden md:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              >
                <ChevronLeft className={`w-4 h-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Navigation Menu - Swipeable on mobile (< md), vertical on desktop */}
            <nav className="p-2 flex md:flex-col gap-1 overflow-x-auto no-scrollbar flex-1 md:overflow-y-auto text-xs font-semibold">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'dashboard'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <Activity className="w-4 h-4 flex-shrink-0" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => setActiveTab('urgent-requests')}
                className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'urgent-requests'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <Flame className="w-4 h-4 flex-shrink-0 text-amber-300" />
                  <span>Urgent Requests</span>
                </div>
                {stats.criticalRequests > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-rose-700 ml-1 flex-shrink-0">
                    {stats.criticalRequests}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('all-requests')}
                className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'all-requests'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <FileText className="w-4 h-4 flex-shrink-0" />
                  <span>All Requisitions</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 ml-1 flex-shrink-0">{requests.length}</span>
              </button>

              <button
                onClick={() => setActiveTab('inventory')}
                className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'inventory'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <Boxes className="w-4 h-4 flex-shrink-0" />
                  <span>Blood Inventory</span>
                </div>
                {stats.lowStockCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 ml-1 flex-shrink-0">
                    {stats.lowStockCount} Low
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('institutions')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'institutions'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <Building2 className="w-4 h-4 flex-shrink-0" />
                <span>Accredited Hospitals</span>
              </button>

              <button
                onClick={() => setActiveTab('doctors')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'doctors'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <Stethoscope className="w-4 h-4 flex-shrink-0" />
                <span>Requesting Doctors</span>
              </button>

              <button
                onClick={() => setActiveTab('dispatch')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'dispatch'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <Truck className="w-4 h-4 flex-shrink-0" />
                <span>Dispatch & Transport</span>
              </button>

              <button
                onClick={() => setActiveTab('geo-map')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'geo-map'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Geographic Map</span>
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'notifications'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>Emergency Alerts</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping ml-1 flex-shrink-0" />
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'analytics'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <BarChart2 className="w-4 h-4 flex-shrink-0" />
                <span>Reports & Analytics</span>
              </button>

              <button
                onClick={() => setActiveTab('audit-logs')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'audit-logs'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <CheckSquare className="w-4 h-4 flex-shrink-0" />
                <span>Audit Log</span>
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'profile'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <Award className="w-4 h-4 flex-shrink-0" />
                <span>Depot Profile</span>
              </button>

              <button
                onClick={() => setActiveTab('support')}
                className={`flex-shrink-0 md:w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${activeTab === 'support'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
              >
                <LifeBuoy className="w-4 h-4 flex-shrink-0" />
                <span>Support & Helpdesk</span>
              </button>
            </nav>

            {/* Operator Info & Logout (Desktop) */}
            <div className="hidden md:block p-3 border-t border-slate-200">
              {!sidebarCollapsed ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-xs">
                      DR
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-slate-800 truncate">Dr. Devendra Roy</p>
                      <p className="text-[10px] text-slate-500 truncate">Director (Immunohematology)</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 px-3 rounded-lg text-rose-600 hover:bg-rose-50 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleLogout}
                  className="w-full p-2 text-rose-600 hover:bg-rose-50 rounded-lg flex justify-center cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </aside>

          {/* ====================================================== */}
          {/* MAIN CONTENT AREA */}
          {/* ====================================================== */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">

            {/* Top Operational Status Header */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Setu247 Central Blood & Biologics Depot
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>NABH & CDSCO Certified</span>
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  License: <span className="font-mono font-semibold text-slate-700">DL-BB-2022-0994</span> • Transfusion Officer: <span className="font-medium text-slate-700">Dr. Devendra Roy (MD Immunohematology)</span> • 24×7 Rapid Trauma Dispatch Active
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAddBatchModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Droplet className="w-3.5 h-3.5 fill-white/20" />
                  <span>Replenish Stock</span>
                </button>
                <button
                  onClick={() => {
                    addToast({
                      id: `toast-sync-${Date.now()}`,
                      type: 'info',
                      title: 'EHR Requisition Stream Refreshed',
                      message: 'Checked active FHIR BloodRequisition queues across 5 connected hospitals.'
                    });
                  }}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
                  title="Sync with Hospital Bridges"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ==================================================== */}
            {/* VIEW 1: DASHBOARD OVERVIEW */}
            {/* ==================================================== */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">

                {/* 1. Dashboard Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Inflow Requests</span>
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                        <FileText className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-slate-900">{stats.totalRequests}</span>
                      <span className="text-[11px] font-semibold text-emerald-600">+18% this week</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Across 5 network hospitals</p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-rose-200 shadow-xs relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 rounded-full blur-xl pointer-events-none" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">Critical Requests</span>
                      <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center animate-pulse">
                        <Flame className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-rose-600">{stats.criticalRequests}</span>
                      <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                        Immediate Action
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Trauma & OT surgeries</p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">In Prep / Allocated</span>
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                        <PackageCheck className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-slate-900">{stats.inPreparation}</span>
                      <span className="text-[11px] font-semibold text-teal-600">Crossmatched</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Ready or dispatching</p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fulfillment Rate</span>
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-slate-900">96.4%</span>
                      <span className="text-[11px] font-semibold text-slate-500">16.2 min avg TAT</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Benchmarked vs NABH goal</p>
                  </div>
                </div>

                {/* 2. Blood Group Available Stock Matrix Widget */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                        <Droplet className="w-4 h-4 text-rose-600 fill-rose-600" />
                        <span>Live Blood Group Inventory Matrix</span>
                      </h2>
                      <p className="text-xs text-slate-500">
                        Real-time PRBC (Packed Red Blood Cells) inventory balance across all 8 ABO/Rh types
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveTab('inventory')}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Open Full Inventory Table</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                    {(['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] as BloodGroup[]).map(group => {
                      const item = inventory.find(i => i.bloodGroup === group && i.component === 'Packed Red Blood Cells (PRBC)');
                      const count = item ? item.availableUnits : 0;
                      const isLow = item?.stockStatus === 'Low Stock' || item?.stockStatus === 'Critical Shortage';
                      const isUniversal = group === 'O-';

                      return (
                        <div
                          key={group}
                          onClick={() => {
                            setSelectedBloodGroupFilter(group);
                            setActiveTab('inventory');
                          }}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer hover:shadow-md ${isLow
                              ? 'bg-rose-50/80 border-rose-300 text-rose-950'
                              : 'bg-slate-50/80 border-slate-200 hover:border-slate-300'
                            }`}
                        >
                          <div className="flex items-center justify-center gap-1">
                            <span className="text-base font-black tracking-tight">{group}</span>
                            {isUniversal && (
                              <span className="text-[9px] font-extrabold bg-rose-600 text-white px-1 rounded" title="Universal Donor">SOS</span>
                            )}
                          </div>
                          <div className="text-xl font-extrabold mt-1 text-slate-900">
                            {count} <span className="text-[10px] font-normal text-slate-500">units</span>
                          </div>
                          <div className="mt-1.5">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${isLow
                                ? 'bg-rose-200 text-rose-900'
                                : 'bg-emerald-100 text-emerald-800'
                              }`}>
                              {item?.stockStatus || 'Sufficient'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Urgent Blood Requisitions Table Preview */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Flame className="w-5 h-5 text-rose-600" />
                      <div>
                        <h2 className="text-base font-extrabold text-slate-900">Urgent Blood Requests Queue</h2>
                        <p className="text-xs text-slate-500">Hospital surgical cases sorted by remaining deadline</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveTab('urgent-requests')}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                      >
                        View All Requests ({requests.length})
                      </button>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {requests.slice(0, 4).map(req => (
                      <div key={req.id} className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono font-bold text-xs text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                              {req.id}
                            </span>
                            {renderPriorityBadge(req.priority)}
                            {renderStatusBadge(req.status)}
                            {req.requesterType === 'Hospital' ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-800 border border-sky-200 flex items-center gap-1">
                                <Building2 className="w-3 h-3 text-sky-600" />
                                <span>Hospital Direct</span>
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200 flex items-center gap-1">
                                <UserCheck className="w-3 h-3 text-purple-600" />
                                <span>Patient (Hospital Ref)</span>
                              </span>
                            )}
                            <span className="text-xs text-slate-400 font-mono">
                              Deadline: {req.requiredBy} ({req.deadlineMinutesRemaining}m left)
                            </span>
                          </div>

                          {req.requesterType === 'Hospital' ? (
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-sm text-slate-900">{req.hospitalName}</span>
                              <span className="text-xs text-slate-500">• {req.department}</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-extrabold text-sm text-purple-950 flex items-center gap-1">
                                <User className="w-3.5 h-3.5 text-purple-600" />
                                <span>Patient: {req.patientRef.maskedName}</span>
                              </span>
                              {req.hospitalReference && (
                                <span className="text-xs text-purple-700 bg-purple-50 px-2 py-0.5 rounded font-semibold border border-purple-200 flex items-center gap-1">
                                  <Building2 className="w-3 h-3 text-purple-600" />
                                  <span>Ref: {req.hospitalReference.hospitalName} ({req.hospitalReference.ipdOrCaseNumber})</span>
                                </span>
                              )}
                            </div>
                          )}

                          <p className="text-xs text-slate-600 line-clamp-1 italic">
                            &ldquo;{req.clinicalIndication}&rdquo;
                          </p>

                          <div className="flex items-center gap-4 text-xs text-slate-500 pt-0.5 flex-wrap">
                            <span className="flex items-center gap-1 text-slate-700 font-semibold">
                              <User className="w-3.5 h-3.5 text-slate-400" />
                              {req.requesterType === 'Hospital' ? req.doctorName : `Attendant: ${req.patientRef.attendantName || req.doctorName}`} ({req.doctorSpecialty})
                            </span>
                            <span className="flex items-center gap-1 font-mono font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                              <Droplet className="w-3 h-3 fill-rose-600 text-rose-600" />
                              {req.bloodGroup} • {req.unitsRequested} Units ({req.component})
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            onClick={() => handleOpenDetails(req)}
                            className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-white text-slate-700 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Details</span>
                          </button>

                          {req.status === 'New' || req.status === 'Under Review' || req.status === 'Partially Fulfilled' ? (
                            <button
                              onClick={() => handleOpenAllocation(req)}
                              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-1"
                            >
                              <PackageCheck className="w-3.5 h-3.5" />
                              <span>Allocate Stock</span>
                            </button>
                          ) : req.status === 'Ready for Dispatch' ? (
                            <button
                              onClick={() => {
                                setSelectedRequest(req);
                                setIsDispatchModalOpen(true);
                              }}
                              className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              <span>Dispatch</span>
                            </button>
                          ) : req.status === 'Dispatched' ? (
                            <button
                              onClick={() => handleConfirmHandover(req)}
                              className="px-3.5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all cursor-pointer flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Confirm Handover</span>
                            </button>
                          ) : (
                            <span className="text-xs font-semibold text-slate-400">Archived</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 2 & 3: URGENT & ALL BLOOD REQUESTS */}
            {/* ==================================================== */}
            {(activeTab === 'urgent-requests' || activeTab === 'all-requests') && (
              <div className="space-y-5">

                {/* Regulatory Policy Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white border border-rose-500/30 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-600/30 border border-rose-500/40 flex items-center justify-center text-rose-300 flex-shrink-0 mt-0.5">
                      <ShieldAlert className="w-5 h-5 text-rose-400" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded border border-rose-500/30">
                          Transfusion Governance Protocol
                        </span>
                        <span className="text-xs font-bold text-white">NBTC & CDSCO Compliance Rule</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        <strong className="text-white">Hospital Direct Requisitions:</strong> Only accredited tertiary hospitals can directly request blood for admitted patients. <strong className="text-white">Patients</strong> can request blood by presenting a certified <strong className="text-rose-300">Hospital Reference</strong>. <span className="text-rose-300 font-semibold underline">Clinics are prohibited from requesting blood</span> under national transfusion regulations.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsCreateRequisitionModalOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 flex-shrink-0 self-start md:self-auto cursor-pointer shadow-md transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Ingest Requisition</span>
                  </button>
                </div>

                {/* Search & Filter Header */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-extrabold text-slate-900">
                        {activeTab === 'urgent-requests' ? 'Urgent Blood Requisitions Queue' : 'All Blood Requisitions'}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Filter, allocate stock, and dispatch blood bags with strict hospital & reference verification
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        onClick={() => setIsCreateRequisitionModalOpen(true)}
                        className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ Ingest Requisition</span>
                      </button>

                      <span className="text-xs font-bold text-slate-500 ml-1">Sort by:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700 cursor-pointer"
                      >
                        <option value="deadline">Clinical Deadline Urgency</option>
                        <option value="priority">Priority Tier (Critical First)</option>
                        <option value="time">Latest Submitted</option>
                      </select>
                    </div>
                  </div>

                  {/* Filter Controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search hospital, ref, doctor..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                      />
                    </div>

                    <select
                      value={selectedRequesterFilter}
                      onChange={(e) => setSelectedRequesterFilter(e.target.value as any)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-800 cursor-pointer"
                    >
                      <option value="all">Channel: All Requesters</option>
                      <option value="Hospital">Hospital Direct Requisitions</option>
                      <option value="Patient (Hospital Referred)">Patient Requests (Hospital Ref)</option>
                    </select>

                    <select
                      value={selectedBloodGroupFilter}
                      onChange={(e) => setSelectedBloodGroupFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white text-slate-700 cursor-pointer"
                    >
                      <option value="all">Blood Group: All (8 Groups)</option>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>

                    <select
                      value={selectedComponentFilter}
                      onChange={(e) => setSelectedComponentFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white text-slate-700 cursor-pointer"
                    >
                      <option value="all">Component: All Components</option>
                      <option value="Packed Red Blood Cells (PRBC)">PRBC (Red Blood Cells)</option>
                      <option value="Platelets">Platelets (Random/Apheresis)</option>
                      <option value="Fresh Frozen Plasma (FFP)">Fresh Frozen Plasma (FFP)</option>
                      <option value="Cryoprecipitate">Cryoprecipitate</option>
                      <option value="Whole Blood">Whole Blood</option>
                    </select>

                    <select
                      value={selectedPriorityFilter}
                      onChange={(e) => setSelectedPriorityFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white text-slate-700 cursor-pointer"
                    >
                      <option value="all">Priority: All Priorities</option>
                      <option value="Critical">Critical (Immediate)</option>
                      <option value="Urgent">Urgent (&lt; 2h)</option>
                      <option value="Routine">Routine</option>
                    </select>

                    <select
                      value={selectedStatusFilter}
                      onChange={(e) => setSelectedStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white text-slate-700 cursor-pointer"
                    >
                      <option value="all">Status: All Statuses</option>
                      <option value="New">New</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Partially Fulfilled">Partially Fulfilled</option>
                      <option value="Ready for Dispatch">Ready for Dispatch</option>
                      <option value="Dispatched">Dispatched</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>

                {/* Request Cards List */}
                <div className="space-y-4">
                  {filteredRequests.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
                        <Search className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-bold text-slate-800">No matching blood requisitions found</h3>
                      <p className="text-xs text-slate-500 mt-1">Try resetting your search query or dropdown filters.</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedRequesterFilter('all');
                          setSelectedBloodGroupFilter('all');
                          setSelectedComponentFilter('all');
                          setSelectedPriorityFilter('all');
                          setSelectedStatusFilter('all');
                          setSelectedInstitutionFilter('all');
                        }}
                        className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    filteredRequests.map(req => {
                      const isCritical = req.priority === 'Critical';
                      const isAllocated = req.unitsAllocated > 0;

                      return (
                        <div
                          key={req.id}
                          className={`bg-white rounded-2xl p-5 border transition-all hover:shadow-md ${isCritical ? 'border-rose-300 shadow-rose-500/5' : 'border-slate-200'
                            }`}
                        >
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">

                            {/* Request Info Block */}
                            <div className="space-y-2.5 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                                  {req.id}
                                </span>
                                {renderPriorityBadge(req.priority)}
                                {renderStatusBadge(req.status)}

                                {/* Requester Channel Badge */}
                                {req.requesterType === 'Hospital' ? (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-800 border border-sky-200 flex items-center gap-1">
                                    <Building2 className="w-3 h-3 text-sky-600" />
                                    <span>Hospital Direct Order</span>
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200 flex items-center gap-1">
                                    <UserCheck className="w-3 h-3 text-purple-600" />
                                    <span>Patient Requisition (Hospital Referred)</span>
                                  </span>
                                )}

                                <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 flex items-center gap-1">
                                  <Timer className="w-3 h-3" />
                                  <span>Needed By {req.requiredBy} ({req.deadlineMinutesRemaining} mins remaining)</span>
                                </span>
                              </div>

                              {/* Requester Identity Details */}
                              {req.requesterType === 'Hospital' ? (
                                <div className="flex items-baseline gap-2 flex-wrap">
                                  <h3 className="text-base font-black text-slate-900">{req.hospitalName}</h3>
                                  <span className="text-xs text-slate-500">Dept: <strong className="text-slate-700">{req.department}</strong></span>
                                </div>
                              ) : (
                                <div className="space-y-1.5">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h3 className="text-base font-black text-purple-950 flex items-center gap-1.5">
                                      <User className="w-4 h-4 text-purple-600" />
                                      <span>Patient: {req.patientRef.maskedName} ({req.patientRef.ageGender})</span>
                                    </h3>
                                    {req.patientRef.attendantName && (
                                      <span className="text-xs text-slate-500">Attendant: <strong className="text-slate-700">{req.patientRef.attendantName}</strong></span>
                                    )}
                                  </div>
                                  {req.hospitalReference && (
                                    <div className="p-2.5 rounded-xl bg-purple-50/80 border border-purple-200 text-xs flex items-center justify-between flex-wrap gap-2 text-purple-950">
                                      <div className="flex items-center gap-2">
                                        <Building2 className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" />
                                        <span>Referring Hospital: <strong>{req.hospitalReference.hospitalName}</strong></span>
                                        <span className="font-mono text-purple-700 bg-white/80 px-1.5 py-0.5 rounded border border-purple-200 text-[11px]">
                                          {req.hospitalReference.ipdOrCaseNumber}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                                        <span>Verified Stamped Slip ({req.hospitalReference.doctorName})</span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                                <div>
                                  <span className="text-slate-400 block text-[10px] uppercase font-bold">
                                    {req.requesterType === 'Hospital' ? 'Authorized Clinician' : 'Certified Referring Doctor'}
                                  </span>
                                  <span className="font-bold text-slate-800">{req.doctorName}</span>
                                  <span className="text-slate-500 block text-[11px]">{req.doctorSpecialty} • Reg: {req.doctorRegistration}</span>
                                </div>

                                <div>
                                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Transfusion Destination</span>
                                  <span className="font-bold text-slate-800">{req.deliveryLocation}</span>
                                  <span className="text-slate-500 block text-[11px]">Facility: {req.hospitalAddress}</span>
                                </div>
                              </div>

                              <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-amber-900">
                                <span className="font-bold">Clinical Indication: </span>
                                <span className="italic">{req.clinicalIndication}</span>
                              </div>

                              {/* Special Requirements tags */}
                              {req.specialRequirements && req.specialRequirements.length > 0 && (
                                <div className="flex items-center gap-1.5 flex-wrap pt-1">
                                  <span className="text-[10px] font-bold text-slate-400 uppercase">Processing Requirements:</span>
                                  {req.specialRequirements.map((spec, i) => (
                                    <span key={i} className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                                      {spec}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Units & Allocation Actions Block */}
                            <div className="lg:w-72 flex flex-col justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex-shrink-0">
                              <div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                                  Required Blood Component
                                </span>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-2xl font-black text-rose-700 font-mono">
                                    {req.bloodGroup}
                                  </span>
                                  <span className="text-xs font-bold text-slate-800">
                                    {req.component}
                                  </span>
                                </div>

                                <div className="mt-3 space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-500">Units Requested:</span>
                                    <span className="font-bold text-slate-900">{req.unitsRequested} Units</span>
                                  </div>
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-500">Units Allocated:</span>
                                    <span className={`font-bold ${req.unitsAllocated === req.unitsRequested ? 'text-emerald-700' : 'text-amber-700'}`}>
                                      {req.unitsAllocated} / {req.unitsRequested} Units
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="space-y-2 pt-2 border-t border-slate-200">
                                <button
                                  onClick={() => handleOpenDetails(req)}
                                  className="w-full py-2 px-3 rounded-lg border border-slate-300 hover:bg-white text-slate-700 font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Full Requisition Form</span>
                                </button>

                                {req.status === 'New' || req.status === 'Under Review' || req.status === 'Partially Fulfilled' ? (
                                  <button
                                    onClick={() => handleOpenAllocation(req)}
                                    className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                                  >
                                    <PackageCheck className="w-3.5 h-3.5" />
                                    <span>Allocate Blood Stock</span>
                                  </button>
                                ) : req.status === 'Ready for Dispatch' ? (
                                  <button
                                    onClick={() => {
                                      setSelectedRequest(req);
                                      setIsDispatchModalOpen(true);
                                    }}
                                    className="w-full py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                                  >
                                    <Truck className="w-3.5 h-3.5" />
                                    <span>Prepare Dispatch</span>
                                  </button>
                                ) : req.status === 'Dispatched' ? (
                                  <button
                                    onClick={() => handleConfirmHandover(req)}
                                    className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>Confirm Handover</span>
                                  </button>
                                ) : (
                                  <div className="p-2 rounded bg-slate-100 text-center text-xs font-semibold text-slate-500">
                                    Fulfilled & Archived
                                  </div>
                                )}
                              </div>
                            </div>

                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 4: BLOOD INVENTORY MANAGEMENT */}
            {/* ==================================================== */}
            {activeTab === 'inventory' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                      <Boxes className="w-5 h-5 text-rose-600" />
                      <span>Simulated Blood & Biologics Inventory</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Segregated cold-chain storage with ABO/Rh component segregation, shelf-life monitors, and quarantine controls
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsAddBatchModalOpen(true)}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white text-xs font-bold hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Droplet className="w-3.5 h-3.5 fill-white/20" />
                      <span>Log New Donor Units</span>
                    </button>
                  </div>
                </div>

                {/* Inventory Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                        <tr>
                          <th className="py-3 px-4">Blood Group</th>
                          <th className="py-3 px-4">Component</th>
                          <th className="py-3 px-4">Physical Units</th>
                          <th className="py-3 px-4">Reserved</th>
                          <th className="py-3 px-4">Net For Allocation</th>
                          <th className="py-3 px-4">Storage Environment</th>
                          <th className="py-3 px-4">Earliest Expiry</th>
                          <th className="py-3 px-4">Stock Health</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {inventory.map(item => {
                          const isLow = item.stockStatus === 'Low Stock' || item.stockStatus === 'Critical Shortage';
                          return (
                            <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3 px-4">
                                <span className="font-mono font-black text-sm text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                                  {item.bloodGroup}
                                </span>
                              </td>
                              <td className="py-3 px-4 font-bold text-slate-800">
                                {item.component}
                              </td>
                              <td className="py-3 px-4 font-mono font-bold text-slate-900">
                                {item.availableUnits} units
                              </td>
                              <td className="py-3 px-4 font-mono text-amber-700">
                                {item.reservedUnits} units
                              </td>
                              <td className="py-3 px-4">
                                <span className={`font-mono font-black text-sm ${item.unitsAvailableForAllocation <= 2 ? 'text-rose-600' : 'text-emerald-700'
                                  }`}>
                                  {item.unitsAvailableForAllocation} units
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-600">
                                <div className="flex items-center gap-1 font-mono text-[11px]">
                                  <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                                  <span>{item.storageTemp}</span>
                                </div>
                                <span className="text-[10px] text-slate-400 block">{item.storageLocation}</span>
                              </td>
                              <td className="py-3 px-4 font-mono text-slate-600">
                                {item.expiryDate}
                              </td>
                              <td className="py-3 px-4">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.stockStatus === 'Critical Shortage'
                                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                                    : item.stockStatus === 'Low Stock'
                                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                      : item.stockStatus === 'Near Expiry'
                                        ? 'bg-purple-100 text-purple-800 border border-purple-300'
                                        : 'bg-emerald-100 text-emerald-800'
                                  }`}>
                                  {item.stockStatus}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  onClick={() => {
                                    setBatchGroup(item.bloodGroup);
                                    setBatchComponent(item.component);
                                    setIsAddBatchModalOpen(true);
                                  }}
                                  className="text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                                >
                                  + Replenish
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 5: ACCREDITED HOSPITALS & REFERRAL NETWORK */}
            {/* ==================================================== */}
            {activeTab === 'institutions' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-rose-600" />
                      <span>Accredited Hospital Network & Referral Centers</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Authorized tertiary hospitals and trauma centers licensed to requisition and receive blood bank components. Clinics cannot request blood directly.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1.5 self-start md:self-auto">
                    <ShieldCheck className="w-4 h-4 text-rose-600" />
                    <span>NBTC Accredited Network</span>
                  </span>
                </div>

                {/* Regulatory Requisition Guidelines Banner */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-sky-900 font-bold text-xs">
                      <Building2 className="w-4 h-4 text-sky-600" />
                      <span>Accredited Hospitals</span>
                    </div>
                    <p className="text-[11px] text-sky-800 leading-relaxed">
                      Authorized for direct institutional requisitions for surgical OT suites, ICUs, and emergency trauma bays via digital hospital EHR bridge.
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
                      Direct Requisition Allowed
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-purple-900 font-bold text-xs">
                      <UserCheck className="w-4 h-4 text-purple-600" />
                      <span>Patient / Attendant Requests</span>
                    </div>
                    <p className="text-[11px] text-purple-800 leading-relaxed">
                      Patients and families can requisition blood components by providing an authenticated treating hospital reference slip and doctor council ID.
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                      With Hospital Ref Only
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-amber-950 font-bold text-xs">
                      <Ban className="w-4 h-4 text-rose-600" />
                      <span>Clinics Strictly Prohibited</span>
                    </div>
                    <p className="text-[11px] text-amber-900 leading-relaxed">
                      Under CDSCO and National Blood Transfusion Council mandates, standalone clinics cannot request blood products. Patients must be routed through admitting hospitals.
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded">
                      Clinics Ineligible
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {CONNECTED_INSTITUTIONS.map(inst => (
                    <div key={inst.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 uppercase font-mono">
                              {inst.type}
                            </span>
                            {inst.accreditationStatus && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                                {inst.accreditationStatus}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 mt-1">{inst.name}</h3>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            <span>{inst.location} ({inst.distanceKm} km)</span>
                          </p>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Authorized Contact:</span>
                          <span className="font-semibold text-slate-800">{inst.authorizedContact}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Emergency Phone:</span>
                          <span className="font-mono text-slate-700">{inst.contactPhone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Fulfillment Success:</span>
                          <span className="font-bold text-emerald-600">{inst.fulfillmentRate}%</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                        <span className="font-semibold text-slate-600">
                          Active Orders: <strong className="text-rose-600">{inst.activeRequestsCount}</strong>
                        </span>
                        <button
                          onClick={() => {
                            setSelectedInstitutionFilter(inst.id);
                            setActiveTab('all-requests');
                          }}
                          className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                        >
                          <span>View Requisitions</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 6: REQUESTING DOCTORS DIRECTORY */}
            {/* ==================================================== */}
            {activeTab === 'doctors' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-rose-600" />
                    <span>Requesting Physicians & Surgeons Directory</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Verified medical practitioners with digital prescribing authorization for blood products
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                        <tr>
                          <th className="py-3 px-4">Physician Name</th>
                          <th className="py-3 px-4">Hospital Affiliation</th>
                          <th className="py-3 px-4">Department / Specialty</th>
                          <th className="py-3 px-4">Medical Council Reg.</th>
                          <th className="py-3 px-4">Emergency Contact</th>
                          <th className="py-3 px-4">Active Orders</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {CONNECTED_DOCTORS.map(doc => (
                          <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 px-4">
                              <span className="font-extrabold text-slate-900 block">{doc.name}</span>
                              <span className="text-[10px] text-slate-500">{doc.specialty}</span>
                            </td>
                            <td className="py-3 px-4 text-slate-700 font-semibold">
                              {doc.hospitalName}
                            </td>
                            <td className="py-3 px-4 text-slate-600">
                              {doc.department}
                            </td>
                            <td className="py-3 px-4 font-mono text-slate-600">
                              {doc.registrationNumber}
                            </td>
                            <td className="py-3 px-4 font-mono text-slate-700">
                              {doc.contactPhone}
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                {doc.activeRequestsCount} Requisition(s)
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

            {/* ==================================================== */}
            {/* VIEW 7: GEOGRAPHIC OVERVIEW & INTERACTIVE MAP */}
            {/* ==================================================== */}
            {activeTab === 'geo-map' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-rose-600" />
                      <span>Simulated Regional Transfusion Service Area</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Geographic distribution of requesting hospitals and real-time cold-chain delivery radius
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" /> Critical (&lt; 30m)</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Urgent</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-teal-500" /> Routine</span>
                  </div>
                </div>

                {/* Simulated Canvas Map View */}
                <div className="bg-slate-900 rounded-3xl p-6 relative h-[520px] overflow-hidden border border-slate-800 shadow-xl flex items-center justify-center">

                  {/* Grid Lines Background */}
                  <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />

                  {/* Concentric Radius Rings */}
                  <div className="absolute w-[440px] h-[440px] rounded-full border border-slate-700/60 pointer-events-none" />
                  <div className="absolute w-[280px] h-[280px] rounded-full border border-slate-700/80 pointer-events-none" />
                  <div className="absolute w-[120px] h-[120px] rounded-full border border-rose-500/30 pointer-events-none animate-pulse" />

                  {/* Central Blood Bank Depot Pin */}
                  <div className="absolute z-20 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-600 flex items-center justify-center text-white shadow-xl shadow-rose-600/50 border-2 border-white cursor-pointer hover:scale-110 transition-transform">
                      <Droplet className="w-6 h-6 fill-white/20" />
                    </div>
                    <span className="mt-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/90 text-white text-[10px] font-bold border border-slate-700 shadow-md">
                      Setu247 Central Depot (HQ)
                    </span>
                  </div>

                  {/* Hospital Pins Positioned Geographically */}
                  {CONNECTED_INSTITUTIONS.map(inst => {
                    const isCritical = inst.criticalRequestsCount > 0;
                    return (
                      <div
                        key={inst.id}
                        style={{ left: `${inst.coordinates.x}%`, top: `${inst.coordinates.y}%` }}
                        className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                        onClick={() => setSelectedMapInstitution(inst)}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-125 ${isCritical
                            ? 'bg-rose-600 text-white ring-4 ring-rose-500/40 animate-bounce'
                            : 'bg-teal-500 text-white ring-2 ring-teal-400/40'
                          }`}>
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div className="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-950/90 px-2 py-0.5 rounded text-[10px] font-bold text-slate-200 border border-slate-700 shadow-lg pointer-events-none">
                          {inst.name.split(' ')[0]} ({inst.distanceKm} km)
                        </div>
                      </div>
                    );
                  })}

                  {/* Bottom Legend */}
                  <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1">
                    <p className="font-bold text-white">Simulated GPS Fleet & Facility Tracking</p>
                    <p className="text-slate-400">Target ETA for Critical Orders: &lt; 25 Minutes with Priority Siren Clearance</p>
                  </div>
                </div>

                {/* Selected Map Card Popup */}
                {selectedMapInstitution && (
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-lg flex items-center justify-between flex-wrap gap-4 animate-in fade-in duration-200">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900">{selectedMapInstitution.name}</h3>
                        <span className="text-xs text-slate-500 font-mono">({selectedMapInstitution.distanceKm} km from Depot)</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Contact: {selectedMapInstitution.authorizedContact} • Phone: {selectedMapInstitution.contactPhone}
                      </p>
                      <p className="text-xs font-semibold text-rose-600">
                        Active Requisitions: {selectedMapInstitution.activeRequestsCount} ({selectedMapInstitution.criticalRequestsCount} Critical)
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedInstitutionFilter(selectedMapInstitution.id);
                          setActiveTab('urgent-requests');
                        }}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
                      >
                        Manage Requisitions
                      </button>
                      <button
                        onClick={() => setSelectedMapInstitution(null)}
                        className="p-2 text-slate-400 hover:text-slate-600"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 8: DISPATCH & TRANSPORT LOG */}
            {/* ==================================================== */}
            {activeTab === 'dispatch' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-rose-600" />
                    <span>Cold-Chain Fleet & Transport Verification</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Temperature-controlled blood carrier fleet tracking with receipt sign-off
                  </p>
                </div>

                <div className="space-y-3">
                  {requests.filter(r => r.status === 'Ready for Dispatch' || r.status === 'Dispatched' || r.status === 'Completed').map(req => (
                    <div key={req.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                            {req.id}
                          </span>
                          {renderStatusBadge(req.status)}
                          <span className="text-xs font-bold text-rose-700 font-mono">
                            {req.bloodGroup} • {req.unitsAllocated} Units ({req.component})
                          </span>
                        </div>

                        <h3 className="text-base font-extrabold text-slate-900">{req.hospitalName}</h3>
                        <p className="text-xs text-slate-500">Destination: {req.deliveryLocation}</p>

                        {req.dispatchDetails && (
                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Courier / Vehicle</span>
                              <span className="font-bold text-slate-800">{req.dispatchDetails.vehicleNumber}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Cold Box Temp</span>
                              <span className="font-bold text-blue-600 font-mono">{req.dispatchDetails.coldBoxTemp}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Driver / Escort</span>
                              <span className="font-medium text-slate-700">{req.dispatchDetails.driverName}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {req.status === 'Ready for Dispatch' ? (
                          <button
                            onClick={() => {
                              setSelectedRequest(req);
                              setIsDispatchModalOpen(true);
                            }}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5"
                          >
                            <Truck className="w-4 h-4" />
                            <span>Dispatch Now</span>
                          </button>
                        ) : req.status === 'Dispatched' ? (
                          <button
                            onClick={() => handleConfirmHandover(req)}
                            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Confirm Delivery Handover</span>
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            <span>Handover Signed</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 9: NOTIFICATIONS & EMERGENCY ALERTS */}
            {/* ==================================================== */}
            {activeTab === 'notifications' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-rose-600" />
                      <span>Transfusion Emergency Alert Center</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      High-priority operational warnings and stock depletion alerts
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setAlerts(prev => prev.map(a => ({ ...a, read: true })));
                      addToast({
                        id: `toast-read-${Date.now()}`,
                        type: 'info',
                        title: 'All Alerts Marked as Read',
                        message: 'Cleared unread counters.'
                      });
                    }}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Mark All as Read
                  </button>
                </div>

                <div className="space-y-3">
                  {alerts.map(alert => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-2xl border transition-all ${alert.priority === 'critical'
                          ? 'bg-rose-50/70 border-rose-300'
                          : alert.priority === 'high'
                            ? 'bg-amber-50/70 border-amber-300'
                            : 'bg-white border-slate-200'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${alert.priority === 'critical' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'
                            }`}>
                            <AlertTriangle className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-sm font-extrabold text-slate-900">{alert.title}</h4>
                            <p className="text-xs text-slate-600 mt-1">{alert.message}</p>
                            <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                              {alert.timestamp}
                            </span>
                          </div>
                        </div>

                        {alert.relatedRequestId && (
                          <button
                            onClick={() => {
                              const found = requests.find(r => r.id === alert.relatedRequestId);
                              if (found) {
                                setSelectedRequest(found);
                                setIsDetailsModalOpen(true);
                              }
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer flex-shrink-0"
                          >
                            View Request
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 10: REPORTS & ANALYTICS */}
            {/* ==================================================== */}
            {activeTab === 'analytics' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <BarChart2 className="w-5 h-5 text-rose-600" />
                    <span>Operational Performance & Transfusion Metrics</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Fictional analytics modeling requisition velocity, turnaround times, and component distribution
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Demand by Component</h3>
                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>Packed Red Blood Cells (PRBC)</span>
                          <span>62%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-rose-600 rounded-full" style={{ width: '62%' }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>Fresh Frozen Plasma (FFP)</span>
                          <span>21%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '21%' }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>Platelets (Apheresis & Random)</span>
                          <span>14%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: '14%' }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>Cryoprecipitate</span>
                          <span>3%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: '3%' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Requisitions by Blood Group</h3>
                    <div className="mt-4 space-y-2 text-xs">
                      {[
                        { group: 'O+ Positive', pct: 36, color: 'bg-rose-500' },
                        { group: 'B+ Positive', pct: 32, color: 'bg-teal-500' },
                        { group: 'A+ Positive', pct: 18, color: 'bg-sky-500' },
                        { group: 'O- Negative (Universal SOS)', pct: 8, color: 'bg-red-600' },
                        { group: 'AB+ / AB- / Others', pct: 6, color: 'bg-purple-500' }
                      ].map(item => (
                        <div key={item.group} className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                          <span className="font-semibold text-slate-700">{item.group}</span>
                          <span className="font-bold text-slate-900">{item.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quality & Safety Indices</h3>
                    <div className="mt-4 space-y-3">
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span className="text-[10px] font-bold text-emerald-800 uppercase">Emergency Crossmatch TAT</span>
                        <div className="text-xl font-black text-emerald-900 mt-0.5">14.8 Mins</div>
                        <p className="text-[10px] text-emerald-700 mt-0.5">Well under 30-min standard benchmark</p>
                      </div>

                      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                        <span className="text-[10px] font-bold text-blue-800 uppercase">Cold-Chain Breaches</span>
                        <div className="text-xl font-black text-blue-900 mt-0.5">0.0%</div>
                        <p className="text-[10px] text-blue-700 mt-0.5">100% compliant storage sensor monitoring</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 11: AUDIT & COMPLIANCE LOGS */}
            {/* ==================================================== */}
            {activeTab === 'audit-logs' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                      <CheckSquare className="w-5 h-5 text-rose-600" />
                      <span>National Transfusion Regulatory Audit Log</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tamper-evident chronological transaction trail for CDSCO, NABH, and ABDM compliance inspections
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                        <tr>
                          <th className="py-3 px-4">Event ID</th>
                          <th className="py-3 px-4">Timestamp</th>
                          <th className="py-3 px-4">Operator / Actor</th>
                          <th className="py-3 px-4">Action Code</th>
                          <th className="py-3 px-4">Target Requisition</th>
                          <th className="py-3 px-4">Audit Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium font-mono text-[11px]">
                        {auditLogs.map(log => (
                          <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 px-4 font-bold text-slate-800">{log.id}</td>
                            <td className="py-3 px-4 text-slate-500">{log.timestamp}</td>
                            <td className="py-3 px-4 text-slate-800 font-sans font-bold">{log.actor}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800">
                                {log.action}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-rose-700 font-semibold">{log.target}</td>
                            <td className="py-3 px-4 text-slate-600 font-sans">{log.details}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* VIEW 12: BLOOD BANK PROFILE & ACCREDITATION */}
            {/* ==================================================== */}
            {activeTab === 'profile' && (
              <div className="space-y-5">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-rose-600 to-red-600 flex items-center justify-center text-white shadow-xl shadow-rose-500/20">
                      <Droplet className="w-8 h-8 fill-white/20" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-900">Setu247 Central Blood & Biologics Depot</h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Central Transfusion Command & Cold-Chain Repository • Sector 29, Institutional Area, Gurugram / New Delhi
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">CDSCO Drug License</span>
                      <p className="font-mono font-bold text-sm text-slate-900">DL-BB-2022-0994 (Form 28C)</p>
                      <p className="text-slate-500 text-[11px]">Valid Through: 31 Dec 2028</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">NABH Accreditation</span>
                      <p className="font-bold text-sm text-emerald-700">Accredited Transfusion Centre</p>
                      <p className="text-slate-500 text-[11px]">Certificate #NABH-BB-2024-0192</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Supervising Transfusion Director</span>
                      <p className="font-bold text-sm text-slate-900">Dr. Devendra Roy, MD</p>
                      <p className="text-slate-500 text-[11px]">Reg: MCI-BB-2015-8812 • 14 Yrs Experience</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 space-y-2">
                    <div className="flex items-center gap-2 font-bold">
                      <ShieldCheck className="w-4 h-4 text-rose-600" />
                      <span>Safe Blood & Transfusion Assurance Protocol</span>
                    </div>
                    <p className="text-[11px] text-rose-800 leading-relaxed">
                      Every unit stored at this depot undergoes standard 5-parameter mandatory serological screening (HIV-1/2, HBV, HCV, Syphilis, and Malaria) via automated Nucleic Acid Testing (NAT) and Chemiluminescence Immunoassay (CLIA). Continuous wireless IoT temperature sensors transmit temperature logs every 60 seconds to prevent cold-chain degradation.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Support & Helpdesk Screen */}
            {activeTab === 'support' && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs animate-in fade-in duration-200">
                <UserSupportCenter userRole="bloodbank" />
              </div>
            )}

          </main>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 1: FULL BLOOD REQUISITION DETAILS & AUDIT */}
      {/* ======================================================== */}
      {isDetailsModalOpen && selectedRequest && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsDetailsModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[88vh] overflow-hidden relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header (Pinned at top) */}
            <div className="flex items-start justify-between p-5 sm:p-6 pb-4 border-b border-slate-200 bg-white flex-shrink-0 z-10">
              <div className="pr-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                    {selectedRequest.id}
                  </span>
                  {selectedRequest.requesterType === 'Hospital' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
                      <Building2 className="w-3 h-3 text-blue-700" />
                      Hospital Direct Order
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">
                      <UserCheck className="w-3 h-3 text-purple-700" />
                      Patient (Hospital Ref)
                    </span>
                  )}
                  {renderPriorityBadge(selectedRequest.priority)}
                  {renderStatusBadge(selectedRequest.status)}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                  Official Blood Requisition Dossier
                </h2>
                <p className="text-xs text-slate-500">
                  {selectedRequest.requesterType === 'Patient (Hospital Referred)'
                    ? `Patient requisition validated via certified hospital reference (${selectedRequest.hospitalReference?.hospitalName || selectedRequest.hospitalName})`
                    : `Direct hospital institutional requisition authorized by ${selectedRequest.doctorName} for ${selectedRequest.hospitalName}`}
                </p>
              </div>

              <button
                onClick={() => setIsDetailsModalOpen(false)}
                className="p-2 -mr-1 -mt-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
                title="Close (Esc)"
                aria-label="Close modal"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Requisition Breakdown (Scrollable Body) */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-xs overscroll-contain">

              {/* Requester Profile & Hospital Reference Dossier */}
              {selectedRequest.requesterType === 'Patient (Hospital Referred)' ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                          <Building2 className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <h4 className="font-extrabold text-purple-950 text-xs uppercase tracking-wide">
                            Mandatory Hospital Reference Dossier
                          </h4>
                          <p className="text-[11px] text-purple-800">
                            Patient requisition authenticated by admitting hospital & treating clinician
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        Treating Hospital Slip Authenticated
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-purple-200/80">
                      <div>
                        <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">Referring Inpatient Hospital</span>
                        <p className="font-black text-slate-900 text-sm mt-0.5">
                          {selectedRequest.hospitalReference?.hospitalName || selectedRequest.hospitalName}
                        </p>
                        <p className="text-slate-600 text-[11px]">Department: {selectedRequest.hospitalReference?.department || selectedRequest.department}</p>
                        <p className="text-purple-900 font-mono font-bold text-xs mt-1">
                          Inpatient / IPD Record: <span className="bg-purple-100 px-1.5 py-0.5 rounded border border-purple-200">{selectedRequest.hospitalReference?.ipdOrCaseNumber || 'IPD-CASE-AUTHENTICATED'}</span>
                        </p>
                        <p className="text-slate-600 text-[11px] mt-0.5">Target Ward: {selectedRequest.deliveryLocation}</p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">Treating Doctor / Specialist</span>
                        <p className="font-black text-slate-900 text-sm mt-0.5">
                          {selectedRequest.hospitalReference?.doctorName || selectedRequest.doctorName}
                        </p>
                        <p className="font-mono text-slate-600 text-[11px]">
                          Council Reg: {selectedRequest.hospitalReference?.doctorRegistration || selectedRequest.doctorRegistration}
                        </p>
                        <p className="text-slate-700 font-mono text-[11px] mt-1">
                          Doctor Tel: {selectedRequest.hospitalReference?.doctorContact || selectedRequest.doctorContact}
                        </p>
                        <p className="text-[11px] text-slate-600 italic mt-0.5">
                          &ldquo;{selectedRequest.hospitalReference?.referenceNotes || 'Signed requisition slip authenticated at central blood bank desk.'}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 flex items-start gap-2.5 text-amber-900">
                    <ShieldAlert className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                    <div className="text-[11px] space-y-0.5">
                      <p className="font-bold">Patient Attendant & Statutory Transfusion Compliance</p>
                      <p className="text-amber-800 leading-relaxed">
                        Requisition submitted by authorized attendant: <strong className="text-amber-950">{selectedRequest.patientRef.attendantName || 'Patient Caregiver'}</strong> (Contact: {selectedRequest.patientRef.attendantContact || '+91 Verified'}). Standalone clinics and nursing homes without cold-storage are strictly prohibited from ordering blood products.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Hospital Direct Institutional Facility & Doctor Info */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Requesting Facility</span>
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">Accredited Hospital</span>
                    </div>
                    <p className="font-black text-slate-900 text-sm">{selectedRequest.hospitalName}</p>
                    <p className="text-slate-600 mt-0.5">{selectedRequest.department}</p>
                    <p className="text-slate-500 text-[11px]">{selectedRequest.hospitalAddress}</p>
                    <p className="text-slate-600 font-semibold mt-1">Target Ward: {selectedRequest.deliveryLocation}</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Authorized Clinician</span>
                    <p className="font-black text-slate-900 text-sm mt-0.5">{selectedRequest.doctorName}</p>
                    <p className="text-slate-600 mt-0.5">{selectedRequest.doctorSpecialty}</p>
                    <p className="font-mono text-slate-500 text-[11px]">Medical Council Reg: {selectedRequest.doctorRegistration}</p>
                    <p className="text-slate-700 font-mono mt-1">Direct Tel: {selectedRequest.doctorContact}</p>
                  </div>
                </div>
              )}

              {/* Blood & Component Specs */}
              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">
                  Requisitioned Biological Component
                </span>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-black text-rose-700 font-mono">
                      {selectedRequest.bloodGroup}
                    </span>
                    <div>
                      <p className="font-bold text-sm text-slate-900">{selectedRequest.component}</p>
                      <p className="text-slate-600 text-[11px]">Units Requested: <strong>{selectedRequest.unitsRequested}</strong> • Allocated: <strong className="text-rose-700">{selectedRequest.unitsAllocated}</strong></p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Clinical Deadline</span>
                    <span className="font-mono font-bold text-rose-700 text-sm">
                      {selectedRequest.requiredBy} ({selectedRequest.deadlineMinutesRemaining}m left)
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-rose-200/60 text-slate-700">
                  <span className="font-bold">Documented Clinical Indication: </span>
                  <span className="italic">{selectedRequest.clinicalIndication}</span>
                </div>
              </div>

              {/* Masked Patient Confidential Transfusion Record */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Patient Reference & Transfusion Safety Record
                  </span>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    ABDM Linked Consent
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-700">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Patient Name</span>
                    <span className="font-bold font-mono">{selectedRequest.patientRef.maskedName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Demographics</span>
                    <span className="font-medium">{selectedRequest.patientRef.ageGender}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Crossmatch</span>
                    <span className="font-bold text-emerald-700">{selectedRequest.patientRef.crossmatchStatus}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Antibody Screen</span>
                    <span className="font-bold text-slate-900">{selectedRequest.patientRef.antibodyScreen}</span>
                  </div>
                </div>
              </div>

              {/* Requisition Timeline */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Requisition Lifecycle & Verification Trail
                </span>
                <div className="space-y-2 pl-2 border-l-2 border-rose-300">
                  {selectedRequest.timeline.map((event, idx) => (
                    <div key={idx} className="relative pl-3 space-y-0.5">
                      <div className="absolute -left-[11px] top-1.5 w-2 h-2 rounded-full bg-rose-600 ring-2 ring-white" />
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{event.stage}</span>
                        <span className="text-[10px] text-slate-400 font-mono">({event.timestamp})</span>
                      </div>
                      <p className="text-[11px] text-slate-600">Actor: <span className="font-medium text-slate-800">{event.actor}</span></p>
                      <p className="text-[11px] text-slate-500 italic">&ldquo;{event.note}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Actions (Pinned at bottom) */}
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/90 flex items-center justify-between flex-wrap gap-2 flex-shrink-0 z-10">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Slip</span>
                </button>
                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>

              <div className="flex items-center gap-2">
                {selectedRequest.status !== 'Completed' && selectedRequest.status !== 'Rejected' && (
                  <button
                    onClick={() => {
                      setIsDetailsModalOpen(false);
                      setIsRejectModalOpen(true);
                    }}
                    className="px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs cursor-pointer transition-colors"
                  >
                    Reject with Reason
                  </button>
                )}

                {selectedRequest.status === 'New' || selectedRequest.status === 'Under Review' || selectedRequest.status === 'Partially Fulfilled' ? (
                  <button
                    onClick={() => {
                      setIsDetailsModalOpen(false);
                      handleOpenAllocation(selectedRequest);
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs hover:shadow-md cursor-pointer flex items-center gap-1.5 transition-all"
                  >
                    <PackageCheck className="w-4 h-4" />
                    <span>Allocate Stock</span>
                  </button>
                ) : selectedRequest.status === 'Ready for Dispatch' ? (
                  <button
                    onClick={() => {
                      setIsDetailsModalOpen(false);
                      setIsDispatchModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5 transition-all shadow-xs"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Dispatch Carrier</span>
                  </button>
                ) : selectedRequest.status === 'Dispatched' ? (
                  <button
                    onClick={() => {
                      handleConfirmHandover(selectedRequest);
                      setIsDetailsModalOpen(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5 transition-all shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm Handover</span>
                  </button>
                ) : null}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: ALLOCATE STOCK WORKFLOW */}
      {/* ======================================================== */}
      {isAllocationModalOpen && selectedRequest && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsAllocationModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Allocate Blood Inventory</h3>
                  <p className="text-xs text-slate-500 font-mono">{selectedRequest.id} • {selectedRequest.hospitalName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsAllocationModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Requested Group & Component:</span>
                  <span className="font-black text-rose-700 text-sm font-mono">{selectedRequest.bloodGroup} • {selectedRequest.component}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Units Requested:</span>
                  <span className="font-bold text-slate-800">{selectedRequest.unitsRequested} Units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Already Allocated:</span>
                  <span className="font-bold text-slate-800">{selectedRequest.unitsAllocated} Units</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200">
                  <span className="text-slate-600 font-bold">Unfulfilled Units Needed:</span>
                  <span className="font-black text-rose-600 font-mono">
                    {Math.max(0, selectedRequest.unitsRequested - selectedRequest.unitsAllocated)} Units
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Units to Allocate From Cold Storage
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={selectedRequest.unitsRequested - selectedRequest.unitsAllocated}
                    value={allocationUnits}
                    onChange={(e) => setAllocationUnits(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold font-mono focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Transfusion Crossmatch & Safety Note
                  </label>
                  <textarea
                    rows={2}
                    value={allocationNote}
                    onChange={(e) => setAllocationNote(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-4 border-t border-slate-200 bg-slate-50/90 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsAllocationModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAllocation}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Confirm Allocation</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: DISPATCH WORKFLOW MODAL */}
      {/* ======================================================== */}
      {isDispatchModalOpen && selectedRequest && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsDispatchModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Prepare Cold-Chain Dispatch</h3>
                  <p className="text-xs text-slate-500 font-mono">{selectedRequest.id} • {selectedRequest.hospitalName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDispatchModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1.5 text-xs text-emerald-950">
                <p className="font-bold flex items-center gap-1.5">
                  <Thermometer className="w-4 h-4 text-emerald-600" />
                  <span>Cold-Chain Preservation Guarantee</span>
                </p>
                <p className="text-[11px] text-emerald-800 leading-relaxed">
                  Confirming dispatch transfers custody of {selectedRequest.unitsAllocated} units of {selectedRequest.bloodGroup} {selectedRequest.component} into an insulated transport container.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Ambulance / Courier Unit
                  </label>
                  <input
                    type="text"
                    value={dispatchVehicle}
                    onChange={(e) => setDispatchVehicle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Certified Cold-Chain Handler
                  </label>
                  <input
                    type="text"
                    value={dispatchDriver}
                    onChange={(e) => setDispatchDriver(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Verified Container Temperature
                  </label>
                  <input
                    type="text"
                    value={dispatchTemp}
                    onChange={(e) => setDispatchTemp(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-4 border-t border-slate-200 bg-slate-50/90 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsDispatchModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDispatch}
                className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Confirm & Release Carrier</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: REJECTION REASON MODAL */}
      {/* ======================================================== */}
      {isRejectModalOpen && selectedRequest && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsRejectModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Reject Requisition</h3>
                  <p className="text-xs text-slate-500">Regulatory reason required for rejection</p>
                </div>
              </div>
              <button
                onClick={() => setIsRejectModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Documented Justification
              </label>
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g. Total component inventory depleted nationwide; emergency donor drive initiated. Re-routed to state apex facility."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
              />
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsRejectModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRejectRequest}
                className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-sm"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 5: ADD BATCH / REPLENISH MODAL */}
      {/* ======================================================== */}
      {isAddBatchModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsAddBatchModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-600 text-white flex items-center justify-center">
                  <Droplet className="w-5 h-5 fill-white/20" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Replenish Depot Inventory</h3>
                  <p className="text-xs text-slate-500">Log fresh volunteer donor units</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddBatchModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 text-xs overscroll-contain">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Blood Group
                </label>
                <select
                  value={batchGroup}
                  onChange={(e) => setBatchGroup(e.target.value as BloodGroup)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold font-mono text-sm"
                >
                  {(['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] as BloodGroup[]).map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Component Type
                </label>
                <select
                  value={batchComponent}
                  onChange={(e) => setBatchComponent(e.target.value as BloodComponent)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium text-xs"
                >
                  <option value="Packed Red Blood Cells (PRBC)">Packed Red Blood Cells (PRBC)</option>
                  <option value="Platelets">Platelets</option>
                  <option value="Fresh Frozen Plasma (FFP)">Fresh Frozen Plasma (FFP)</option>
                  <option value="Cryoprecipitate">Cryoprecipitate</option>
                  <option value="Whole Blood">Whole Blood</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Units to Add
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={batchQuantity}
                  onChange={(e) => setBatchQuantity(parseInt(e.target.value) || 1)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 p-4 border-t border-slate-200 bg-slate-50/90 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsAddBatchModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReplenishBatch}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Check className="w-4 h-4" />
                <span>Confirm Stock Intake</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 6: FORGOT PASSWORD */}
      {/* ======================================================== */}
      {showForgotPasswordModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setShowForgotPasswordModal(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-sm w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-600">
                <Lock className="w-5 h-5" />
                <h3 className="font-extrabold text-sm text-slate-900">Password Reset Protocol</h3>
              </div>
              <button
                onClick={() => setShowForgotPasswordModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              In this prototype demonstration, staff credentials are pre-configured. Use Staff ID <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-rose-700 font-bold">STF-BB-402</code> and Password <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-rose-700 font-bold">demo123</code> or click 1-Click Demo Login.
            </p>
            <button
              onClick={() => setShowForgotPasswordModal(false)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors"
            >
              Return to Login
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 7: OFFICIAL BLOOD REQUISITION INTAKE MODAL */}
      {/* ======================================================== */}
      {isCreateRequisitionModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsCreateRequisitionModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between p-5 sm:p-6 pb-4 border-b border-slate-200 bg-white flex-shrink-0 z-10">
              <div className="pr-4">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-rose-600 to-red-600 text-white flex items-center justify-center shadow-xs">
                    <Droplet className="w-4 h-4 fill-white/20" />
                  </span>
                  <span className="text-xs font-mono font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                    INTAKE DESK
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                  Queue New Blood Requisition
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  NBTC statutory intake: Direct hospital orders or patient requests with verified hospital reference
                </p>
              </div>

              <button
                onClick={() => setIsCreateRequisitionModalOpen(false)}
                className="p-2 -mr-1 -mt-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-xs overscroll-contain">

              {/* Channel Switcher Tabs */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Authorized Requester Channel
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setNewReqType('Hospital')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${newReqType === 'Hospital'
                        ? 'bg-white text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <span>Accredited Hospital Direct</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewReqType('Patient (Hospital Referred)')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${newReqType === 'Patient (Hospital Referred)'
                        ? 'bg-white text-purple-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    <UserCheck className="w-4 h-4 text-purple-600" />
                    <span>Patient (Hospital Reference)</span>
                  </button>
                </div>
              </div>

              {/* Regulatory Notice Banner: Clinics Strictly Prohibited */}
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-amber-950">
                <Ban className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <div className="text-[11px] space-y-0.5">
                  <p className="font-bold text-amber-900">
                    Transfusion Safety Rule: Clinics Cannot Request Blood
                  </p>
                  <p className="text-amber-800 leading-relaxed">
                    Under National Blood Transfusion Council (NBTC) regulations, standalone clinics and nursing homes lack licensed cold-storage and cannot place requisitions. Only accredited tertiary hospitals can order directly; patients must furnish a verified inpatient hospital reference.
                  </p>
                </div>
              </div>

              {/* TAB 1: ACCREDITED HOSPITAL DIRECT FIELDS */}
              {newReqType === 'Hospital' ? (
                <div className="space-y-3.5 p-4 rounded-2xl bg-blue-50/40 border border-blue-200/80">
                  <div className="flex items-center gap-2 pb-2 border-b border-blue-200/60">
                    <Building2 className="w-4 h-4 text-blue-700" />
                    <span className="font-bold text-xs text-blue-950">Accredited Hospital & Clinician Details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Accredited Hospital
                      </label>
                      <select
                        value={newReqHospital}
                        onChange={(e) => setNewReqHospital(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold text-xs"
                      >
                        <option value="Apollo Multispecialty Hospital">Apollo Multispecialty Hospital (Sarita Vihar)</option>
                        <option value="Fortis Memorial Research Institute">Fortis Memorial Research Institute (Gurugram)</option>
                        <option value="Max Super Speciality Hospital">Max Super Speciality Saket</option>
                        <option value="AIIMS Trauma & Emergency Centre">AIIMS Trauma & Emergency Centre (Ring Road)</option>
                        <option value="Medanta The Medicity Hospital">Medanta The Medicity Hospital (Sector 38)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Department / Ward
                      </label>
                      <input
                        type="text"
                        value={newReqDept}
                        onChange={(e) => setNewReqDept(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                        placeholder="e.g. Emergency Trauma Care, OT Suite 2"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Authorizing Doctor
                      </label>
                      <input
                        type="text"
                        value={newReqDoctor}
                        onChange={(e) => setNewReqDoctor(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold"
                        placeholder="e.g. Dr. Vikram Anand"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Doctor Council Reg. No.
                      </label>
                      <input
                        type="text"
                        value={newReqDoctorReg}
                        onChange={(e) => setNewReqDoctorReg(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono text-xs"
                        placeholder="e.g. MCI-DL-2012-4091"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Delivery Location / Inpatient Bed
                    </label>
                    <input
                      type="text"
                      value={newReqLocation}
                      onChange={(e) => setNewReqLocation(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                      placeholder="e.g. Trauma ICU Bay 3, Bed 108"
                    />
                  </div>
                </div>
              ) : (
                /* TAB 2: PATIENT REQUISITION (WITH HOSPITAL REFERENCE) */
                <div className="space-y-3.5 p-4 rounded-2xl bg-purple-50/40 border border-purple-200/80">
                  <div className="flex items-center gap-2 pb-2 border-b border-purple-200/60">
                    <UserCheck className="w-4 h-4 text-purple-700" />
                    <span className="font-bold text-xs text-purple-950">Patient & Mandatory Hospital Reference</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Patient Full Name
                      </label>
                      <input
                        type="text"
                        value={newReqPatientName}
                        onChange={(e) => setNewReqPatientName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold"
                        placeholder="e.g. Rameshwar Singh"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Demographics (Age / Gender)
                      </label>
                      <input
                        type="text"
                        value={newReqPatientAge}
                        onChange={(e) => setNewReqPatientAge(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                        placeholder="e.g. 45 Yrs • Male"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Attendant Name & Relation
                      </label>
                      <input
                        type="text"
                        value={newReqAttendantName}
                        onChange={(e) => setNewReqAttendantName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                        placeholder="e.g. Sunita Singh (Wife)"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Attendant Emergency Contact
                      </label>
                      <input
                        type="text"
                        value={newReqAttendantContact}
                        onChange={(e) => setNewReqAttendantContact(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono text-xs"
                        placeholder="e.g. +91 98711 00293"
                      />
                    </div>
                  </div>

                  {/* Mandatory Certified Hospital Reference Sub-box */}
                  <div className="p-3 rounded-xl bg-purple-100/60 border border-purple-300/80 space-y-2.5">
                    <span className="text-[10px] font-bold text-purple-900 uppercase tracking-wider block">
                      Certified Treating Hospital Reference (Mandatory)
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[9px] font-bold text-purple-900 uppercase mb-0.5">
                          Referring Hospital
                        </label>
                        <select
                          value={newReqRefHospital}
                          onChange={(e) => setNewReqRefHospital(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-purple-300 bg-white font-semibold text-xs text-purple-950"
                        >
                          <option value="Fortis Memorial Research Institute">Fortis Memorial Research Institute</option>
                          <option value="Max Super Speciality Saket">Max Super Speciality Saket</option>
                          <option value="AIIMS Trauma & Emergency Centre">AIIMS Trauma & Emergency Centre</option>
                          <option value="Apollo Multispecialty Hospital">Apollo Multispecialty Hospital</option>
                          <option value="Medanta The Medicity Hospital">Medanta The Medicity Hospital</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-purple-900 uppercase mb-0.5">
                          Admission / IPD Case No.
                        </label>
                        <input
                          type="text"
                          value={newReqRefCaseNo}
                          onChange={(e) => setNewReqRefCaseNo(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-purple-300 bg-white font-mono font-bold text-xs text-purple-950"
                          placeholder="e.g. IPD-MAX-2026-9041"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-purple-900 uppercase mb-0.5">
                          Treating Physician / Surgeon
                        </label>
                        <input
                          type="text"
                          value={newReqRefDoctor}
                          onChange={(e) => setNewReqRefDoctor(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-purple-300 bg-white text-xs font-semibold"
                          placeholder="e.g. Dr. Rajesh Khanna"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-purple-900 uppercase mb-0.5">
                          Doctor Council Reg. No.
                        </label>
                        <input
                          type="text"
                          value={newReqRefDoctorReg}
                          onChange={(e) => setNewReqRefDoctorReg(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-purple-300 bg-white font-mono text-xs"
                          placeholder="e.g. MCI-DL-2009-3120"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-xs font-semibold text-purple-950 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newReqSlipVerified}
                        onChange={(e) => setNewReqSlipVerified(e.target.checked)}
                        className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4 cursor-pointer"
                      />
                      <span>Physical Hospital Requisition Slip Signed & Stamped Verified</span>
                    </label>
                  </div>
                </div>
              )}

              {/* COMMON CLINICAL BLOOD REQUIREMENTS */}
              <div className="space-y-3 p-4 rounded-2xl bg-rose-50/50 border border-rose-200">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">
                  Requisitioned Blood Specimen
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Blood Group
                    </label>
                    <select
                      value={newReqBloodGroup}
                      onChange={(e) => setNewReqBloodGroup(e.target.value as BloodGroup)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono font-bold text-xs"
                    >
                      {(['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] as BloodGroup[]).map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Component Type
                    </label>
                    <select
                      value={newReqComponent}
                      onChange={(e) => setNewReqComponent(e.target.value as BloodComponent)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium"
                    >
                      <option value="Packed Red Blood Cells (PRBC)">PRBC (Red Cells)</option>
                      <option value="Platelets">Platelets</option>
                      <option value="Fresh Frozen Plasma (FFP)">FFP (Plasma)</option>
                      <option value="Cryoprecipitate">Cryoprecipitate</option>
                      <option value="Whole Blood">Whole Blood</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Units Requested
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={newReqUnits}
                      onChange={(e) => setNewReqUnits(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono font-bold text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Clinical Urgency Tier
                    </label>
                    <select
                      value={newReqPriority}
                      onChange={(e) => setNewReqPriority(e.target.value as BloodRequestPriority)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold text-xs"
                    >
                      <option value="Critical">Critical (Immediate STAT Transfusion)</option>
                      <option value="Urgent">Urgent (Within 2 Hours)</option>
                      <option value="Routine">Routine (Elective / Scheduled Surgery)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Documented Clinical Indication
                    </label>
                    <input
                      type="text"
                      value={newReqIndication}
                      onChange={(e) => setNewReqIndication(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                      placeholder="e.g. Acute hemorrhagic shock post trauma"
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between gap-3 p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsCreateRequisitionModalOpen(false)}
                className="py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCreateRequisition}
                className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs hover:shadow-md cursor-pointer flex items-center gap-1.5 transition-all shadow-sm"
              >
                <Check className="w-4 h-4" />
                <span>Validate & Queue Requisition</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
