import React, { useState, useMemo, useRef, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Search, 
  X, 
  Stethoscope, 
  FlaskConical, 
  Pill, 
  Building2, 
  Siren, 
  Activity, 
  ShieldCheck, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  Droplet,
  Compass,
  Calendar,
  Video,
  CreditCard,
  Gift,
  UserCheck,
  Star
} from 'lucide-react';
import { 
  MOCK_LAB_TESTS, 
  MOCK_MEDICINES, 
  MOCK_AMBULANCES, 
  MOCK_BLOOD_BANKS, 
  INITIAL_HOSPITALS 
} from '../../mock/mockData';

export type SearchCategory = 
  | 'all' 
  | 'sections'
  | 'doctors' 
  | 'labs' 
  | 'pharmacy' 
  | 'hospitals' 
  | 'emergency' 
  | 'paramedical' 
  | 'insurance' 
  | 'records';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: SearchCategory;
  categoryLabel: string;
  categoryBadgeColor: string;
  icon: React.ComponentType<{ className?: string }>;
  price?: string | number;
  rating?: number;
  badge?: string;
  searchTokens: string[];
  actionLabel: string;
  onSelect: () => void;
}

// Paramedical items available across the platform
const PARAMEDICAL_ITEMS = [
  {
    id: 'pm-1',
    name: 'Post-Operative Clinical Home Nursing',
    roleTitle: 'Registered GNM / B.Sc Clinical Nurse',
    price: 1499,
    badge: 'Hospital-Trained • Verified BLS',
    keywords: ['nurse', 'nursing', 'wound dressing', 'injection', 'iv drip', 'catheter', 'post-op', 'surgery recovery', 'home care']
  },
  {
    id: 'pm-2',
    name: 'Ortho & Neuro Physiotherapy at Home',
    roleTitle: 'Senior Consultant Physiotherapist (MPT)',
    price: 850,
    badge: 'Includes Portable Electrotherapy Kit',
    keywords: ['physio', 'physiotherapy', 'knee pain', 'back pain', 'stroke recovery', 'paralysis', 'joint replacement', 'exercise']
  },
  {
    id: 'pm-3',
    name: 'Trained General Duty Attendant (GDA)',
    roleTitle: 'Certified Caregiver / Attendant',
    price: 950,
    badge: 'Police Verified • Elderly Care',
    keywords: ['attendant', 'elderly', 'elder care', 'bedridden', 'bathing', 'caregiver', 'senior citizen', 'home support']
  },
  {
    id: 'pm-4',
    name: 'Critical Care ICU at Home',
    roleTitle: 'ICU Specialist Nurse (ACLS Certified)',
    price: 3200,
    badge: 'Tele-Intensivist 24/7 Backup',
    keywords: ['icu', 'ventilator', 'bipap', 'tracheostomy', 'oxygen', 'critical care', 'cardiac monitor']
  },
  {
    id: 'pm-5',
    name: 'Mother & Newborn Postnatal Care',
    roleTitle: 'Pediatric & Lactation Specialist Nurse',
    price: 1200,
    badge: 'Postnatal & Lactation Certified',
    keywords: ['baby', 'mother', 'postnatal', 'lactation', 'infant', 'jaundice', 'pediatric nurse', 'massage']
  },
  {
    id: 'pm-6',
    name: 'On-Demand Clinical Procedures at Doorstep',
    roleTitle: 'Certified Clinical Nurse Technician',
    price: 450,
    badge: 'Arrival in 60-90 Mins',
    keywords: ['injection', 'iv cannula', 'stitches removal', 'dressing', 'saline drip', 'blood sample']
  },
  {
    id: 'pm-7',
    name: 'Therapeutic Yoga & Holistic Healing at Home',
    roleTitle: 'Certified AYUSH Medical Yoga Therapist',
    price: 650,
    badge: 'AYUSH Certified',
    keywords: ['yoga', 'wellness', 'pranayama', 'breathing', 'stress', 'hypertension', 'spine alignment']
  }
];

export interface SectionItemDef {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  categoryBadgeColor: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  searchTokens: string[];
  actionLabel: string;
  screen?: any;
  isAiDrawer?: boolean;
}

export const ECOSYSTEM_SECTIONS: SectionItemDef[] = [
  {
    id: 'sec-doctors',
    title: 'Doctors & Specialists Directory',
    subtitle: 'Find verified doctors, cardiologists, dermatologists & surgeons',
    categoryLabel: 'Doctors',
    categoryBadgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: Stethoscope,
    badge: 'Directory',
    searchTokens: ['doctor', 'doctors', 'specialist', 'specialists', 'physician', 'speciality', 'surgeon', 'clinic', 'consultation', 'cardiologist', 'dermatologist', 'pediatrician', 'orthopedic'],
    actionLabel: 'Browse Doctors',
    screen: 'doctors'
  },
  {
    id: 'sec-labs',
    title: 'Diagnostic Labs & Radiology',
    subtitle: 'Book blood tests, pathology packages, 3T MRI, CT scans & X-rays',
    categoryLabel: 'Lab Tests',
    categoryBadgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
    icon: FlaskConical,
    badge: 'Home Collection',
    searchTokens: ['lab', 'labs', 'radiology', 'diagnostic', 'pathology', 'blood test', 'scan', 'mri', 'ct scan', 'xray', 'ultrasound', 'cbc', 'thyroid'],
    actionLabel: 'Explore Labs',
    screen: 'lab-radiology'
  },
  {
    id: 'sec-pharmacy',
    title: 'Online Pharmacy & Medicines',
    subtitle: 'Order 100% genuine medicines, OTC drugs & doorstep express delivery',
    categoryLabel: 'Pharmacy',
    categoryBadgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: Pill,
    badge: 'Express Delivery',
    searchTokens: ['pharmacy', 'medicine', 'medicines', 'drugs', 'chemist', 'order medicine', 'prescription', 'tablets', 'syrup', 'paracetamol', 'vitamins'],
    actionLabel: 'Order Medicines',
    screen: 'pharmacy'
  },
  {
    id: 'sec-emergency',
    title: '24/7 Emergency Ambulance SOS',
    subtitle: 'Instant GPS ambulance dispatch (BLS, Cardiac ACLS) & SOS hotline',
    categoryLabel: 'Emergency',
    categoryBadgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: Siren,
    badge: '24x7 SOS',
    searchTokens: ['emergency', 'ambulance', 'sos', '108', 'trauma', 'critical', 'urgent', 'cardiac', 'accident', 'icu on wheels'],
    actionLabel: 'Emergency SOS',
    screen: 'emergency'
  },
  {
    id: 'sec-blood-bank',
    title: 'Live Blood Bank & Donor Network',
    subtitle: 'Check real-time blood stock (O+, A+, B+, AB-) & request urgent units',
    categoryLabel: 'Blood Bank',
    categoryBadgeColor: 'bg-red-50 text-red-700 border-red-200',
    icon: Droplet,
    badge: 'Live Stock',
    searchTokens: ['blood', 'blood bank', 'blood donor', 'blood group', 'o+', 'a+', 'b+', 'ab+', 'o-', 'platelets', 'plasma', 'transfusion', 'blood need'],
    actionLabel: 'Check Blood Stock',
    screen: 'blood-bank'
  },
  {
    id: 'sec-clinics',
    title: 'Hospitals & Specialized Clinics',
    subtitle: 'Explore multi-speciality hospitals, emergency OPDs & ICU facilities',
    categoryLabel: 'Hospitals',
    categoryBadgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: Building2,
    badge: 'Partner Network',
    searchTokens: ['hospitals', 'clinics', 'medical center', 'inpatient', 'surgery', 'opd', 'apollo', 'fortis', 'max', 'icu beds', 'healthcare center'],
    actionLabel: 'View Hospitals',
    screen: 'clinics'
  },
  {
    id: 'sec-paramedical',
    title: 'Home Care & Paramedical Services',
    subtitle: 'Hospital-trained nurses, physiotherapists, ICU at home & attendants',
    categoryLabel: 'Home Care',
    categoryBadgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    icon: Activity,
    badge: 'Doorstep Care',
    searchTokens: ['paramedical', 'home care', 'nursing', 'physiotherapy', 'attendant', 'elderly care', 'post-op', 'injection', 'iv drip', 'caregiver'],
    actionLabel: 'Book Home Care',
    screen: 'paramedical'
  },
  {
    id: 'sec-services-provided',
    title: 'Healthcare Services Provided by Us',
    subtitle: 'Explore all 12 verified healthcare ecosystem services provided by Prancura',
    categoryLabel: 'Our Services',
    categoryBadgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: Sparkles,
    badge: 'Official Services',
    searchTokens: ['services', 'our services', 'services provided', 'services provided by us', 'explore more', 'explore services', 'healthcare services', 'all services'],
    actionLabel: 'Explore Services',
    screen: 'services'
  },
  {
    id: 'sec-appointments',
    title: 'My Bookings & Consultations',
    subtitle: 'Track scheduled visits, upcoming consultations, lab tests & care shifts',
    categoryLabel: 'Bookings',
    categoryBadgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: Calendar,
    badge: 'My Bookings',
    searchTokens: ['bookings', 'my bookings', 'appointments', 'visits', 'booking', 'schedule', 'doctor visit', 'my visits', 'upcoming consultation', 'consultation history', 'lab booking'],
    actionLabel: 'View Bookings',
    screen: 'appointments'
  },
  {
    id: 'sec-telehealth',
    title: 'Telehealth Video Consultation Room',
    subtitle: 'Instant and scheduled HD virtual consultations with licensed doctors',
    categoryLabel: 'Telehealth',
    categoryBadgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    icon: Video,
    badge: 'Virtual Care',
    searchTokens: ['telehealth', 'teleconsultation', 'video call', 'online doctor', 'virtual visit', 'web consult', 'remote doctor', 'video consultation'],
    actionLabel: 'Start Video',
    screen: 'telehealth'
  },
  {
    id: 'sec-records',
    title: 'Digital Health Records & ABHA Locker',
    subtitle: 'Unified ABHA health records, electronic prescriptions & lab reports',
    categoryLabel: 'Records',
    categoryBadgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: FileText,
    badge: 'ABHA EHR',
    searchTokens: ['records', 'ehr', 'abha', 'medical records', 'prescriptions', 'reports', 'discharge summary', 'health locker', 'medical history'],
    actionLabel: 'Access Records',
    screen: 'records'
  },
  {
    id: 'sec-insurance',
    title: 'Health Insurance & Cashless Hospitalization',
    subtitle: 'Prancura Comprehensive Shield, cashless hospital coverage & TPA claims',
    categoryLabel: 'Insurance',
    categoryBadgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: ShieldCheck,
    badge: '100% Cashless',
    searchTokens: ['insurance', 'policy', 'cashless', 'mediclaim', 'tpa claims', 'health card', 'coverage', 'hospital claim', 'shield'],
    actionLabel: 'View Policy',
    screen: 'insurance'
  },
  {
    id: 'sec-payments',
    title: 'Medical Invoices & Payment History',
    subtitle: 'Consultation bills, pharmacy receipts, lab payments & refund status',
    categoryLabel: 'Billing',
    categoryBadgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: CreditCard,
    badge: 'Receipts',
    searchTokens: ['payments', 'billing', 'invoices', 'receipts', 'upi', 'transactions', 'refunds', 'bills', 'payment history'],
    actionLabel: 'View Billing',
    screen: 'payments'
  },
  {
    id: 'sec-referrals',
    title: 'Wellness Rewards & Referral Points',
    subtitle: 'Earn 500 Prancura coins by inviting friends; redeem on tests & orders',
    categoryLabel: 'Rewards',
    categoryBadgeColor: 'bg-pink-50 text-pink-700 border-pink-200',
    icon: Gift,
    badge: '500 Coins',
    searchTokens: ['rewards', 'referrals', 'points', 'coins', 'discounts', 'earn', 'invite friends', 'cashback', 'coupons'],
    actionLabel: 'Open Rewards',
    screen: 'referrals'
  },
  {
    id: 'sec-profile',
    title: 'Patient Profile & Emergency Contacts',
    subtitle: 'Manage personal details, blood group (O+), emergency contacts & vitals',
    categoryLabel: 'Profile',
    categoryBadgeColor: 'bg-slate-100 text-slate-700 border-slate-300',
    icon: UserCheck,
    badge: 'My Account',
    searchTokens: ['profile', 'account', 'blood group', 'emergency contacts', 'vitals', 'patient details', 'settings', 'phone', 'address'],
    actionLabel: 'View Profile',
    screen: 'profile'
  },
  {
    id: 'sec-ai',
    title: 'Prancura AI Clinical Assistant',
    subtitle: 'Ask medical questions, check symptoms, drug safety & 24/7 AI triage',
    categoryLabel: 'AI Assistant',
    categoryBadgeColor: 'bg-violet-50 text-violet-700 border-violet-200',
    icon: Sparkles,
    badge: '24/7 Triage',
    searchTokens: ['ai', 'assistant', 'chatbot', 'bot', 'symptom checker', 'triage', 'ask ai', 'chat', 'help', 'artificial intelligence'],
    actionLabel: 'Ask AI',
    isAiDrawer: true
  }
];

// Popular search prompts shown when input is blank
const TRENDING_QUERIES = [
  { label: 'CBC Blood Test', category: 'labs' as const, query: 'CBC' },
  { label: 'Cardiologist', category: 'doctors' as const, query: 'Cardiology' },
  { label: 'Paracetamol & Fever', category: 'pharmacy' as const, query: 'Paracetamol' },
  { label: 'Apollo Hospital', category: 'hospitals' as const, query: 'Apollo' },
  { label: '3T MRI Scan', category: 'labs' as const, query: 'MRI' },
  { label: 'Emergency Ambulance', category: 'emergency' as const, query: 'Ambulance' },
  { label: 'Home Nursing', category: 'paramedical' as const, query: 'Nursing' },
  { label: 'Blood Bank (O+)', category: 'emergency' as const, query: 'Blood' },
  { label: 'Health Insurance', category: 'insurance' as const, query: 'Insurance' },
  { label: 'ABHA Records', category: 'records' as const, query: 'Records' },
  { label: 'My Appointments', category: 'sections' as const, query: 'Appointments' },
];

interface UniversalSearchBarProps {
  placeholder?: string;
  autoFocus?: boolean;
  isModal?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  inputClassName?: string;
}

export const UniversalSearchBar: React.FC<UniversalSearchBarProps> = ({
  placeholder = 'Search doctors, symptoms, lab tests, medicines, hospitals...',
  autoFocus = false,
  isModal = false,
  isOpen = false,
  onClose,
  className = '',
  inputClassName = ''
}) => {
  const { 
    doctors, 
    setPatientScreen, 
    setSelectedDoctorId, 
    setSelectedHospitalId, 
    setIsAiDrawerOpen,
    showToast 
  } = usePlatform();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('all');
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close when clicking outside in non-modal mode
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut: close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFocused(false);
        if (onClose) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Focus input when modal opens
  useEffect(() => {
    if ((isModal && isOpen) || autoFocus) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isModal, isOpen, autoFocus]);

  // Construct master searchable catalog across all platform domains
  const allSearchItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    // 0. Primary Application Sections & Modules
    ECOSYSTEM_SECTIONS.forEach(sec => {
      items.push({
        id: sec.id,
        title: sec.title,
        subtitle: sec.subtitle,
        category: 'sections',
        categoryLabel: sec.categoryLabel,
        categoryBadgeColor: sec.categoryBadgeColor,
        icon: sec.icon,
        badge: sec.badge,
        searchTokens: sec.searchTokens,
        actionLabel: sec.actionLabel,
        onSelect: () => {
          if (sec.isAiDrawer) {
            setIsAiDrawerOpen(true);
            showToast('info', 'Prancura AI Assistant', 'Opened AI Clinical Assistant.');
          } else if (sec.screen) {
            setPatientScreen(sec.screen);
            showToast('info', sec.title, `Navigated to ${sec.title}.`);
          }
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 1. Doctors & Specialists
    doctors.forEach(doc => {
      items.push({
        id: `doc-${doc.id}`,
        title: doc.name,
        subtitle: `${doc.specialty} • ${doc.hospitalAffiliation}`,
        category: 'doctors',
        categoryLabel: 'Doctor',
        categoryBadgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
        icon: Stethoscope,
        price: `₹${doc.consultationFee}`,
        rating: doc.rating,
        badge: doc.availability.nextSlot,
        searchTokens: [
          doc.name, 
          doc.specialty, 
          doc.subSpecialty || '', 
          doc.hospitalAffiliation, 
          doc.clinicAddress, 
          doc.qualification,
          ...(doc.languages || []),
          // Common symptom aliases for clinical mapping
          doc.specialty === 'Cardiology' ? 'heart chest pain blood pressure hypertension palpitations arrhythmia angina ecg cholesterol' : '',
          doc.specialty === 'Dermatology' ? 'skin acne pimples hair loss rash itch allergy eczema psoriasis trichology' : '',
          doc.specialty === 'Pediatrics' ? 'child baby infant pediatric newborn vaccination fever cold cough immunity' : '',
          doc.specialty === 'Orthopedics' ? 'bones joint pain knee fracture spine back arthritis ligament tear posture' : '',
          doc.specialty === 'Neurology' ? 'brain nerve headache migraine stroke numbness dizziness tremor' : '',
          doc.specialty === 'Gynecology' ? 'pregnancy women maternity pcod pcos fertility period female' : '',
          doc.specialty === 'General Physician' ? 'fever weakness fatigue infection viral cough throat flu consultation' : ''
        ],
        actionLabel: 'Book Appointment',
        onSelect: () => {
          setSelectedDoctorId(doc.id);
          setPatientScreen('doctor-detail');
          showToast('info', `Doctor Selected: ${doc.name}`, `Navigating to ${doc.name}'s profile and consultation slots.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 2. Diagnostic Labs & Radiology
    MOCK_LAB_TESTS.forEach(lab => {
      items.push({
        id: `lab-${lab.id}`,
        title: lab.title,
        subtitle: `${lab.category} • ${lab.labName}`,
        category: 'labs',
        categoryLabel: 'Lab Test',
        categoryBadgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
        icon: FlaskConical,
        price: `₹${lab.price}`,
        rating: lab.rating,
        badge: lab.homeCollectionAvailable ? 'Home Sample Available' : 'Center Visit',
        searchTokens: [
          lab.title,
          lab.category,
          lab.labName,
          lab.sampleType,
          lab.purpose || '',
          lab.description || '',
          ...(lab.examples || []),
          'diagnostic pathology scan radiology lab report blood test urine test fasting checkup'
        ],
        actionLabel: 'Book Lab Test',
        onSelect: () => {
          setPatientScreen('lab-radiology');
          showToast('info', `Diagnostic Test: ${lab.title}`, `Opened Diagnostic Lab & Radiology catalog.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 3. Medicines & Pharmacy Products
    MOCK_MEDICINES.forEach(med => {
      items.push({
        id: `med-${med.id}`,
        title: med.name,
        subtitle: `${med.dosage} • ${med.manufacturer}`,
        category: 'pharmacy',
        categoryLabel: 'Medicine',
        categoryBadgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        icon: Pill,
        price: `₹${med.price}`,
        badge: med.requiresPrescription ? 'Rx Required' : 'OTC Available',
        searchTokens: [
          med.name,
          med.category,
          med.dosage,
          med.manufacturer,
          med.packageSize,
          'pharmacy medicine tablet syrup drug capsules prescription health'
        ],
        actionLabel: 'Order in Pharmacy',
        onSelect: () => {
          setPatientScreen('pharmacy');
          showToast('info', `Medicine: ${med.name}`, `Opened Pharmacy catalog.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 4. Hospitals & Clinics
    INITIAL_HOSPITALS.forEach(hosp => {
      items.push({
        id: `hosp-${hosp.id}`,
        title: hosp.name,
        subtitle: `${hosp.location} • ${hosp.accreditation}`,
        category: 'hospitals',
        categoryLabel: 'Hospital',
        categoryBadgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        icon: Building2,
        rating: hosp.rating,
        badge: `${hosp.distanceKm} km • ${hosp.bedCount || '200+'} Beds`,
        searchTokens: [
          hosp.name,
          hosp.location,
          hosp.address,
          hosp.accreditation,
          ...(hosp.departments || []),
          'hospital clinic icu emergency admissions opd healthcare center'
        ],
        actionLabel: 'Explore Hospital',
        onSelect: () => {
          setSelectedHospitalId(hosp.id);
          setPatientScreen('clinics');
          showToast('info', `Hospital: ${hosp.name}`, `Viewing departments, doctors, and facilities.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 5. Emergency Ambulances & Blood Bank Services
    MOCK_AMBULANCES.forEach(amb => {
      items.push({
        id: `amb-${amb.id}`,
        title: amb.type,
        subtitle: `${amb.provider} • ETA ~${amb.etaMinutes} mins`,
        category: 'emergency',
        categoryLabel: 'Ambulance',
        categoryBadgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
        icon: Siren,
        badge: '24x7 SOS Dispatch',
        searchTokens: [
          amb.type,
          amb.provider,
          amb.vehicleNumber,
          ...(amb.equipment || []),
          'ambulance emergency sos 108 cpr ventilator oxygen accident trauma critical'
        ],
        actionLabel: 'Emergency Dispatch',
        onSelect: () => {
          setPatientScreen('emergency');
          showToast('warning', `Emergency SOS Fleet`, `Navigated to Emergency & Rapid Ambulance dispatch.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    MOCK_BLOOD_BANKS.forEach(bb => {
      items.push({
        id: `bb-${bb.id}`,
        title: bb.name,
        subtitle: `${bb.location} • All Blood Groups (O+, A+, B+, AB-)`,
        category: 'emergency',
        categoryLabel: 'Blood Bank',
        categoryBadgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
        icon: Droplet,
        badge: 'Govt Certified 24h',
        searchTokens: [
          bb.name,
          bb.location,
          bb.address,
          'blood bank donation donor o+ a+ b+ ab+ o- platelets plasma transfusion'
        ],
        actionLabel: 'Blood Availability',
        onSelect: () => {
          setPatientScreen('blood-bank');
          showToast('info', `Blood Bank Directory`, `Opened Live Blood Bank & Donor Network.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 6. Paramedical & Home Care Services
    PARAMEDICAL_ITEMS.forEach(pm => {
      items.push({
        id: `pm-${pm.id}`,
        title: pm.name,
        subtitle: pm.roleTitle,
        category: 'paramedical',
        categoryLabel: 'Home Care',
        categoryBadgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
        icon: Activity,
        price: `₹${pm.price} / shift`,
        badge: pm.badge,
        searchTokens: [
          pm.name,
          pm.roleTitle,
          ...pm.keywords,
          'home care paramedical nurse attendant physio physiotherapy injection wound caregiver'
        ],
        actionLabel: 'Book Home Care',
        onSelect: () => {
          setPatientScreen('paramedical');
          showToast('info', `Home Healthcare: ${pm.name}`, `Navigated to Paramedical & Home Nursing.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      });
    });

    // 7. Health Insurance & ABHA Records
    items.push(
      {
        id: 'ins-shield',
        title: 'Prancura Comprehensive Health Shield',
        subtitle: '₹10,00,000 Cashless Hospitalization Cover',
        category: 'insurance',
        categoryLabel: 'Insurance',
        categoryBadgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: ShieldCheck,
        badge: '100% Cashless Network',
        searchTokens: ['insurance policy cashless claim mediclaim tpa health card coverage family floater'],
        actionLabel: 'View Health Insurance',
        onSelect: () => {
          setPatientScreen('insurance');
          showToast('info', `Health Insurance`, `Opened Insurance Policy & Cashless Claims.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      },
      {
        id: 'records-abha',
        title: 'Digital Health Records & Prescriptions',
        subtitle: 'ABHA Health Locker • Lab reports, prescriptions & summaries',
        category: 'records',
        categoryLabel: 'Medical Records',
        categoryBadgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        icon: FileText,
        badge: 'ABHA EHR Verified',
        searchTokens: ['records ehr abha medical reports discharge summary history test results prescription'],
        actionLabel: 'Access Records',
        onSelect: () => {
          setPatientScreen('records');
          showToast('info', `Medical Records`, `Opened ABHA Digital Medical Records.`);
          setIsFocused(false);
          if (onClose) onClose();
        }
      }
    );

    return items;
  }, [doctors, setSelectedDoctorId, setSelectedHospitalId, setPatientScreen, setIsAiDrawerOpen, showToast, onClose]);

  // Filter items matching the query & category
  const filteredResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const searchTokens = trimmed.split(/\s+/).filter(Boolean);

    return allSearchItems.filter(item => {
      // Category filter check
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'emergency') {
          if (item.category !== 'emergency') return false;
        } else if (item.category !== selectedCategory) {
          return false;
        }
      }

      // Keyword & token match across title, subtitle, and search tokens
      const itemFullText = `${item.title} ${item.subtitle} ${item.searchTokens.join(' ')}`.toLowerCase();
      return searchTokens.every(token => itemFullText.includes(token));
    });
  }, [query, selectedCategory, allSearchItems]);

  // Counts by category for the filter tabs
  const categoryCounts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return {
        all: allSearchItems.length,
        sections: allSearchItems.filter(i => i.category === 'sections').length,
        doctors: allSearchItems.filter(i => i.category === 'doctors').length,
        labs: allSearchItems.filter(i => i.category === 'labs').length,
        pharmacy: allSearchItems.filter(i => i.category === 'pharmacy').length,
        hospitals: allSearchItems.filter(i => i.category === 'hospitals').length,
        emergency: allSearchItems.filter(i => i.category === 'emergency').length,
        paramedical: allSearchItems.filter(i => i.category === 'paramedical').length,
        records: allSearchItems.filter(i => i.category === 'records').length,
        insurance: allSearchItems.filter(i => i.category === 'insurance').length,
      };
    }

    const searchTokens = trimmed.split(/\s+/).filter(Boolean);
    const matches = allSearchItems.filter(item => {
      const itemFullText = `${item.title} ${item.subtitle} ${item.searchTokens.join(' ')}`.toLowerCase();
      return searchTokens.every(token => itemFullText.includes(token));
    });

    return {
      all: matches.length,
      sections: matches.filter(i => i.category === 'sections').length,
      doctors: matches.filter(i => i.category === 'doctors').length,
      labs: matches.filter(i => i.category === 'labs').length,
      pharmacy: matches.filter(i => i.category === 'pharmacy').length,
      hospitals: matches.filter(i => i.category === 'hospitals').length,
      emergency: matches.filter(i => i.category === 'emergency').length,
      paramedical: matches.filter(i => i.category === 'paramedical').length,
      records: matches.filter(i => i.category === 'records').length,
      insurance: matches.filter(i => i.category === 'insurance').length,
    };
  }, [query, allSearchItems]);

  const handleSelectTrending = (trendingQuery: string, cat?: SearchCategory) => {
    setQuery(trendingQuery);
    if (cat) setSelectedCategory(cat);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setQuery('');
    setSelectedCategory('all');
    inputRef.current?.focus();
  };

  const showDropdown = isFocused || (isModal && isOpen);

  // Render search box and results
  const searchContent = (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <Search className="w-4 h-4 text-sky-600 stroke-[2.5]" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (filteredResults.length > 0) {
                filteredResults[0].onSelect();
              }
            } else if (e.key === 'Escape') {
              setIsFocused(false);
              if (onClose) onClose();
            }
          }}
          placeholder={placeholder}
          className={`w-full pl-10 pr-24 py-3 rounded-2xl bg-white text-slate-800 placeholder-slate-400 text-xs shadow-md border border-slate-200/90 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all ${inputClassName}`}
        />

        {/* Clear & Search Actions inside input */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (query.trim() && filteredResults.length > 0) {
                filteredResults[0].onSelect();
              } else {
                setIsFocused(true);
                inputRef.current?.focus();
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Dropdown Results Box */}
      {showDropdown && (
        <div 
          className={`bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150 z-50 ${
            isModal 
              ? 'mt-3 max-h-[70vh] flex flex-col' 
              : 'absolute top-full left-0 right-0 mt-2 max-h-[480px] flex flex-col'
          }`}
        >
          {/* Category Filter Pills Bar */}
          <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-shrink-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1 pr-1 flex-shrink-0">
              Filter:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>All</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {categoryCounts.all}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('sections')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'sections'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Compass className="w-3 h-3" />
              <span>Sections</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'sections' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {categoryCounts.sections}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('doctors')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'doctors'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Stethoscope className="w-3 h-3" />
              <span>Doctors</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'doctors' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {categoryCounts.doctors}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('labs')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'labs'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <FlaskConical className="w-3 h-3" />
              <span>Lab Tests</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'labs' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {categoryCounts.labs}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('pharmacy')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'pharmacy'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Pill className="w-3 h-3" />
              <span>Medicines</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'pharmacy' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {categoryCounts.pharmacy}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('hospitals')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'hospitals'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Building2 className="w-3 h-3" />
              <span>Hospitals</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'hospitals' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {categoryCounts.hospitals}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('emergency')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'emergency'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-rose-600 border border-rose-200 hover:bg-rose-50'
              }`}
            >
              <Siren className="w-3 h-3" />
              <span>Emergency</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'emergency' ? 'bg-white/20 text-white' : 'bg-rose-100 text-rose-700'}`}>
                {categoryCounts.emergency}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('paramedical')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'paramedical'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-white text-purple-700 border border-purple-200 hover:bg-purple-50'
              }`}
            >
              <Activity className="w-3 h-3" />
              <span>Home Care</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'paramedical' ? 'bg-white/20 text-white' : 'bg-purple-100 text-purple-700'}`}>
                {categoryCounts.paramedical}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('records')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'records'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              <FileText className="w-3 h-3" />
              <span>Records</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'records' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                {categoryCounts.records}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('insurance')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 flex-shrink-0 cursor-pointer ${
                selectedCategory === 'insurance'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-white text-amber-700 border border-amber-200 hover:bg-amber-50'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Insurance</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${selectedCategory === 'insurance' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-700'}`}>
                {categoryCounts.insurance}
              </span>
            </button>
          </div>

          {/* Results List View or Empty/Trending Suggestions */}
          <div className="flex-1 overflow-y-auto p-3 divide-y divide-slate-100">
            {query.trim() === '' ? (
              /* When query is empty: show quick app sections & trending */
              <div className="p-3 space-y-3.5">
                {/* Application Sections Direct Shortcuts */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <Compass className="w-3.5 h-3.5 text-sky-600" />
                      <span>Browse Application Sections</span>
                    </span>
                    <span className="text-[10px] text-sky-600 font-semibold">1-Click Access</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {ECOSYSTEM_SECTIONS.map((sec) => {
                      const SecIcon = sec.icon;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => {
                            if (sec.isAiDrawer) {
                              setIsAiDrawerOpen(true);
                              showToast('info', 'Prancura AI Assistant', 'Opened AI Clinical Assistant.');
                            } else if (sec.screen) {
                              setPatientScreen(sec.screen);
                              showToast('info', sec.title, `Navigated to ${sec.title}.`);
                            }
                            setIsFocused(false);
                            if (onClose) onClose();
                          }}
                          className="flex items-center gap-2 p-2 rounded-xl bg-slate-50/80 hover:bg-sky-50 hover:border-sky-200 border border-slate-200/60 transition-all text-left group cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 shadow-2xs group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 flex items-center justify-center text-slate-600 transition-colors flex-shrink-0">
                            <SecIcon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-slate-800 group-hover:text-sky-700 line-clamp-1">
                              {sec.title}
                            </div>
                            <div className="text-[9px] text-slate-400 font-medium line-clamp-1">
                              {sec.categoryLabel}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Popular Trending Queries */}
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Popular Across Healthcare Ecosystem</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TRENDING_QUERIES.map((t, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelectTrending(t.query, t.category)}
                        className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 border border-slate-200/70 text-slate-700 text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Search className="w-3 h-3 text-slate-400" />
                        <span>{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    💡 <strong>Universal Search:</strong> Search for any doctor, medical specialty, symptom (e.g. <em>chest pain, migraine, rash</em>), medicine, blood test, hospital, emergency ambulance, or application section.
                  </p>
                </div>
              </div>
            ) : filteredResults.length > 0 ? (
              /* Results Found */
              <div className="space-y-1">
                <div className="px-2 py-1 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                  <span>Found {filteredResults.length} matching result{filteredResults.length > 1 ? 's' : ''} across Prancura</span>
                  <span className="text-[10px] text-sky-600 font-bold">Click any item to open</span>
                </div>

                {filteredResults.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      onClick={item.onSelect}
                      className="p-2.5 rounded-2xl hover:bg-sky-50/70 hover:border-sky-200 border border-transparent transition-all flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0 group-hover:bg-white group-hover:shadow-xs group-hover:text-sky-600 transition-all border border-slate-200/80">
                          <Icon className="w-5 h-5 stroke-[2]" />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-1">
                              {item.title}
                            </span>
                            <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded border ${item.categoryBadgeColor}`}>
                              {item.categoryLabel}
                            </span>
                            {item.rating && (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-600">
                                <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                                {item.rating}
                              </span>
                            )}
                          </div>

                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {item.subtitle}
                          </p>

                          {item.badge && (
                            <span className="inline-block text-[10px] font-medium text-slate-600 bg-slate-100 px-1.5 py-0.2 rounded mt-0.5">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {item.price && (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                            {item.price}
                          </span>
                        )}
                        <button
                          type="button"
                          className="px-2.5 py-1 rounded-xl bg-white text-sky-600 border border-sky-200 text-[11px] font-bold group-hover:bg-sky-600 group-hover:text-white transition-all flex items-center gap-1 shadow-2xs"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* No Results State */
              <div className="p-8 text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
                  <Search className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h4 className="text-xs font-bold text-slate-800">
                  No matching results for "{query}"
                </h4>
                <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                  Try searching with generic terms like <em>Cardiology, CBC, Paracetamol, Blood Bank, MRI, or Nursing</em>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setQuery('');
                  }}
                  className="text-xs font-bold text-sky-600 hover:underline pt-1 cursor-pointer"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>

          {/* Footer bar */}
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 flex-shrink-0">
            <span>🌐 Prancura Universal Healthcare Index</span>
            <button
              type="button"
              onClick={() => {
                setIsFocused(false);
                if (onClose) onClose();
              }}
              className="font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Done / Close
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // If in modal mode, wrap in backdrop overlay
  if (isModal) {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-20 animate-in fade-in duration-150">
        <div className="w-full max-w-xl">
          {searchContent}
        </div>
      </div>
    );
  }

  return searchContent;
};
