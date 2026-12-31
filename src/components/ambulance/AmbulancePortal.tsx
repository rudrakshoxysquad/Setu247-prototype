import React, { useState, useMemo } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Siren, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Navigation, 
  Truck, 
  User, 
  Building2, 
  Stethoscope, 
  Activity, 
  Check, 
  ChevronRight, 
  Search, 
  Filter, 
  Sparkles, 
  Volume2, 
  Send, 
  Layers, 
  Radio, 
  Flame, 
  LogIn, 
  LogOut, 
  Maximize2, 
  Minimize2, 
  Smartphone, 
  Monitor, 
  FileText, 
  HeartPulse, 
  Thermometer, 
  CheckSquare, 
  ArrowRight, 
  RefreshCw, 
  Compass, 
  MessageSquare, 
  PhoneCall, 
  Gauge, 
  Lock,
  Boxes,
  LifeBuoy
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import { 
  AmbulanceEmergencyRequest, 
  AmbulanceVehicleProfile, 
  AmbulanceRequestSource, 
  AmbulancePriority, 
  AmbulanceTripStatus,
  AmbulanceCategory
} from '../../types';

// ==========================================
// MOCK DATA: AMBULANCE VEHICLE & CREW
// ==========================================
const INITIAL_VEHICLE_PROFILE: AmbulanceVehicleProfile = {
  id: 'AMB-ALS-9912',
  registrationNumber: 'DL-01-AMB-9912',
  category: 'Advanced Life Support (ALS)',
  oxygenPsi: 1850,
  fuelLevel: 88,
  driverName: 'Mukesh Singh',
  driverPhone: '+91 98990 11200',
  paramedicName: 'Rajesh Kumar (EMT-Paramedic)',
  paramedicCert: 'AHA ACLS & ITLS Instructor Certified (#EMT-P-4402)',
  baseStation: 'Sector 29 Rapid Response Depot, Gurugram NCR',
  currentLocationName: 'Golf Course Road, DLF Phase V, Gurugram',
  serviceArea: 'Gurugram & South Delhi Emergency Corridor (Radius: 25 km)',
  dutyStatus: 'On Duty (Online)',
  equipmentChecklist: [
    { item: 'Zoll X Series Multi-Lead ECG & Defibrillator', status: 'Operational', details: '100% Battery • Self-test passed today 07:45 AM' },
    { item: 'Hamilton-T1 Advanced Transport Ventilator', status: 'Operational', details: 'Flow-sensor calibrated • Pediatric & Adult circuits ready' },
    { item: 'Dual Main Oxygen Cylinders (4000L Capacity)', status: 'Operational', details: '1850 PSI Tank-1 • 1700 PSI Tank-2' },
    { item: 'High-Vacuum Portable Suction Aspirator', status: 'Operational', details: 'Pressure: -600 mmHg certified' },
    { item: 'Spine Board, Scoop Stretcher & Cervical Collars', status: 'Checked', details: 'Adult & pediatric immobilizers sanitized' },
    { item: 'Emergency ALS Resuscitation & Drug Vault', status: 'Operational', details: 'Epinephrine, Amiodarone, Atropine, Dextrose 50% sealed' }
  ]
};

// ==========================================
// MOCK DATA: MULTI-SOURCE EMERGENCY REQUESTS
// ==========================================
const INITIAL_EMERGENCY_REQUESTS: AmbulanceEmergencyRequest[] = [
  {
    id: 'AMB-REQ-2026-101',
    source: 'Patient',
    priority: 'Critical',
    callerName: 'Sunil Verma (Spouse: Kavita Verma)',
    callerPhone: '+91 98111 20491',
    requesterTitle: 'Patient Bystander / Direct SOS Call',
    pickupAddress: 'Apartment 402, Tower B, Palm Springs, Golf Course Road, Gurugram',
    pickupLandmark: 'Opposite DLF Cyber City Metro Station Gate 3',
    pickupCoordinates: { x: 38, y: 42 },
    destinationFacility: 'Fortis Escorts Heart Institute',
    destinationWard: 'Emergency Cardiac Catheterization Lab (Cath Lab 1)',
    destinationAddress: 'Okhla Road, New Delhi',
    destinationCoordinates: { x: 65, y: 35 },
    emergencyType: 'Acute STEMI / Severe Crushing Retrosternal Chest Pain',
    symptomsDescription: 'Crushing chest pain radiating to left arm & jaw for 45 minutes, diaphoresis, dyspnea (SpO2: 88% on room air). History of hypertension.',
    patientCount: 1,
    patientRef: {
      name: 'Kavita Verma',
      ageGender: '54 Yrs • Female',
      maskedAbha: '91-4412-****-8819',
      knownAlerts: ['Hypertensive', 'Diabetic Type-2', 'Penicillin Hypersensitivity'],
      mobility: 'Stretcher Required'
    },
    requiredAmbulanceType: 'Advanced Life Support (ALS)',
    requiredEquipment: ['12-Lead ECG Monitor', 'Defibrillator Standby', 'High-Flow O2 Mask', 'Emergency IV Access'],
    distanceKm: 2.3,
    etaMinutes: 5,
    requestedAt: '12:35 PM',
    status: 'Pending',
    timeline: [
      { stage: 'Distress Call Triggered', timestamp: '12:35 PM', actor: 'Patient Mobile App (SOS Button)', note: 'High-priority distress packet received via Setu247 Emergency Gateway.' },
      { stage: 'Automated GPS Triangulation', timestamp: '12:36 PM', actor: 'Telematics Gateway', note: 'Closest ALS unit AMB-ALS-9912 flagged within 2.3 km radius.' }
    ],
    messages: [
      { id: 'm1', sender: 'Central Dispatcher', text: 'Unit 9912: Please confirm response to Golf Course Road. Possible acute myocardial infarction.', time: '12:36 PM' },
      { id: 'm2', sender: 'Caller (Sunil)', text: 'Please hurry, she is sweating heavily and struggling to breathe.', time: '12:37 PM' }
    ]
  },
  {
    id: 'AMB-REQ-2026-102',
    source: 'Hospital',
    priority: 'Critical',
    callerName: 'Dr. Neeraj Tyagi (Medical Superintendent)',
    callerPhone: '+91 11 2692 5858',
    requesterTitle: 'Chief ER Coordinator',
    institutionName: 'Apollo Multispecialty Hospital',
    pickupAddress: 'Emergency & Trauma Complex, Ground Floor, Sarita Vihar, New Delhi',
    pickupLandmark: 'Mathura Road Sarita Vihar Flyover Bay 2',
    pickupCoordinates: { x: 55, y: 60 },
    destinationFacility: 'AIIMS Apex Trauma Centre',
    destinationWard: 'Surgical ICU 2 (Level-1 Neuro Trauma)',
    destinationAddress: 'Ring Road, Ansari Nagar, New Delhi',
    destinationCoordinates: { x: 50, y: 30 },
    emergencyType: 'Critical Inter-Hospital Transfer (Severe Traumatic Brain Injury)',
    symptomsDescription: 'GCS: E1V1M2 (Score: 4). Expanding epidural hematoma with midline shift. Intubated on transport ventilator requiring continuous sedation and ICP monitoring.',
    patientCount: 1,
    patientRef: {
      name: 'Arjun Sharma',
      ageGender: '42 Yrs • Male',
      maskedAbha: '91-4829-****-4412',
      knownAlerts: ['Penicillin Allergy (Severe Anaphylaxis)', 'Uncrossmatched PRBC in Progress'],
      mobility: 'Stretcher Required'
    },
    requiredAmbulanceType: 'Advanced Life Support (ALS)',
    requiredEquipment: ['Mechanical Transport Ventilator', 'Arterial Line Monitor', 'Cervical Spine Board', 'Syringe Infusion Pumps (Noradrenaline)'],
    distanceKm: 8.6,
    etaMinutes: 14,
    requestedAt: '12:15 PM',
    status: 'Accepted',
    timeline: [
      { stage: 'Transfer Requisition Placed', timestamp: '12:15 PM', actor: 'Dr. Neeraj Tyagi (Apollo)', note: 'Formal transfer request authorized by Neurotrauma board.' },
      { stage: 'Accepted by Unit 9912', timestamp: '12:20 PM', actor: 'Paramedic Rajesh Kumar', note: 'ALS equipment verified for ventilator-dependent transport.' }
    ],
    messages: [
      { id: 'm1', sender: 'Apollo ER Triage', text: 'Patient is on Noradrenaline infusion 0.1mcg/kg/min. Target MAP > 80 mmHg during transit.', time: '12:21 PM' }
    ]
  },
  {
    id: 'AMB-REQ-2026-103',
    source: 'Doctor',
    priority: 'Urgent',
    callerName: 'Dr. Priya Sharma',
    callerPhone: '+91 98710 44321',
    requesterTitle: 'Senior Consultant Cardiac Surgeon',
    institutionName: 'Fortis Escorts Heart Institute',
    pickupAddress: 'Outpatient Cardiology Annex, DLF Phase IV Clinic, Sector 28, Gurugram',
    pickupLandmark: 'Opposite Galleria Market Tower',
    pickupCoordinates: { x: 30, y: 70 },
    destinationFacility: 'Fortis Escorts Heart Institute (Main Hospital)',
    destinationWard: 'Coronary Care Unit (CCU Bed 4)',
    destinationAddress: 'Okhla Road, New Delhi',
    destinationCoordinates: { x: 65, y: 35 },
    emergencyType: 'Unstable Angina with Dynamic ST Deviations',
    symptomsDescription: 'Recurrent angina at rest with troponin-I elevation (0.42 ng/mL). Patient received loading dose Aspirin 300mg + Ticagrelor 180mg.',
    patientCount: 1,
    patientRef: {
      name: 'Ramesh Gupta',
      ageGender: '61 Yrs • Male',
      maskedAbha: '91-5512-****-3301',
      knownAlerts: ['Sulfa Drugs Allergy'],
      mobility: 'Wheelchair'
    },
    requiredAmbulanceType: 'Advanced Life Support (ALS)',
    requiredEquipment: ['Continuous Cardiac Monitoring', 'Oxygen Inhalation', 'Sublingual Nitrate Kit'],
    distanceKm: 4.8,
    etaMinutes: 9,
    requestedAt: '11:45 AM',
    status: 'En Route to Pickup',
    timeline: [
      { stage: 'Doctor Requisition Logged', timestamp: '11:45 AM', actor: 'Dr. Priya Sharma (Reg: MCI-DL-2014-9921)', note: 'Direct clinician referral for urgent catheterization.' },
      { stage: 'Accepted & Dispatched', timestamp: '11:50 AM', actor: 'Ambulance Crew 9912', note: 'Proceeding towards DLF Phase IV clinic under sirens.' }
    ],
    messages: [
      { id: 'm1', sender: 'Dr. Priya Sharma', text: 'I am personally with the patient. Vitals BP 144/92, Pulse 98 regular. Please come to Basement 1 entrance.', time: '11:51 AM' }
    ]
  },
  {
    id: 'AMB-REQ-2026-104',
    source: 'Clinic',
    priority: 'Critical',
    callerName: 'Dr. Ananya Roy (Medical Director)',
    callerPhone: '+91 99100 22319',
    requesterTitle: 'Chief Obstetrician',
    institutionName: 'City Maternity & Surgical Care',
    pickupAddress: 'Sector 28 Commercial Hub, DLF Phase IV, Gurugram',
    pickupLandmark: 'Adjacent to City Care Diagnostic Lab',
    pickupCoordinates: { x: 32, y: 72 },
    destinationFacility: 'Apollo Multispecialty Hospital',
    destinationWard: 'Labor Ward & Level-3 Neonatal ICU',
    destinationAddress: 'Mathura Road, Sarita Vihar, New Delhi',
    destinationCoordinates: { x: 55, y: 60 },
    emergencyType: 'Severe Postpartum Hemorrhage & Uterine Atony (Maternal Emergency)',
    symptomsDescription: 'Post emergency delivery bleeding > 1500mL with hypovolemic tachycardia (HR: 132 bpm, BP: 82/50). Requires immediate surgical resuscitation and blood transfusion.',
    patientCount: 2,
    patientRef: {
      name: 'Pooja Sharma & Newborn Infant',
      ageGender: '34 Yrs (Mother) & Day 0 (Neonate)',
      maskedAbha: '91-3829-****-9102',
      knownAlerts: ['AB- Negative Blood Group (Transfusion in Progress)'],
      mobility: 'Stretcher Required'
    },
    requiredAmbulanceType: 'Advanced Life Support (ALS)',
    requiredEquipment: ['Transport Incubator Standby', 'Rapid Infuser Blood Line', 'OB-GYN Emergency Delivery Kit', 'Neonatal Resuscitation Bag'],
    distanceKm: 5.2,
    etaMinutes: 10,
    requestedAt: '12:00 PM',
    status: 'Pending',
    timeline: [
      { stage: 'Clinic SOS Dispatch', timestamp: '12:00 PM', actor: 'City Maternity Reception', note: 'Emergency call placed for obstetric resuscitation team.' }
    ],
    messages: [
      { id: 'm1', sender: 'Dr. Ananya Roy', text: 'Please ensure transport incubator is pre-warmed for 34-week preterm infant.', time: '12:02 PM' }
    ]
  },
  {
    id: 'AMB-REQ-2026-105',
    source: 'Patient',
    priority: 'Routine',
    callerName: 'Meena Gupta (Daughter: Sanya)',
    callerPhone: '+91 98103 99410',
    requesterTitle: 'Family Caregiver',
    pickupAddress: 'House 18, Block C, Sushant Lok Phase 1, Gurugram',
    pickupLandmark: 'Near Huda City Centre Metro Station',
    pickupCoordinates: { x: 25, y: 55 },
    destinationFacility: 'Max Super Speciality Saket',
    destinationWard: 'Orthopedic Outpatient & Day-Care Surgery',
    destinationAddress: 'Saket Institutional Area, New Delhi',
    destinationCoordinates: { x: 45, y: 40 },
    emergencyType: 'Suspected Right Ankle Fracture post Slip & Fall',
    symptomsDescription: 'Non-weight bearing deformity of right lateral malleolus with localized edema. Hemodynamically stable, no head injury.',
    patientCount: 1,
    patientRef: {
      name: 'Meena Gupta',
      ageGender: '68 Yrs • Female',
      maskedAbha: '91-1120-****-9011',
      knownAlerts: ['Osteoporotic', 'Aspirin Daily'],
      mobility: 'Wheelchair'
    },
    requiredAmbulanceType: 'Basic Life Support (BLS)',
    requiredEquipment: ['Pneumatic Leg Splint', 'Wheelchair Transfer', 'Basic Cold Pack'],
    distanceKm: 3.5,
    etaMinutes: 12,
    requestedAt: '11:15 AM',
    status: 'Handover Completed',
    timeline: [
      { stage: 'Non-Emergency Request Placed', timestamp: '11:15 AM', actor: 'Patient User App', note: 'Patient requested scheduled wheelchair ambulance.' },
      { stage: 'Arrived & Transported', timestamp: '11:35 AM', actor: 'Ambulance Crew 9912', note: 'Splint applied, transported safely.' },
      { stage: 'Handover Completed', timestamp: '12:15 PM', actor: 'Max Ortho Nurse S. Thomas', note: 'Patient admitted to room 204. Trip closed.' }
    ],
    messages: []
  }
];

export const AmbulancePortal: React.FC = () => {
  const { showToast } = usePlatform();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [serviceId, setServiceId] = useState('AMB-SVC-NCR-01');
  const [vehicleId, setVehicleId] = useState('AMB-ALS-9912');
  const [staffId, setStaffId] = useState('DRV-8821');
  const [password, setPassword] = useState('demo123');

  // View Layout Modes
  const [isMobileFrameView, setIsMobileFrameView] = useState<boolean>(true);
  const [portalMode, setPortalMode] = useState<'crew' | 'dispatcher'>('crew');

  // Mobile Bottom Navigation Tabs
  type MobileTab = 'home' | 'requests' | 'map' | 'notifications' | 'profile' | 'support';
  const [activeTab, setActiveTab] = useState<MobileTab>('home');

  // Data States
  const [vehicleProfile, setVehicleProfile] = useState<AmbulanceVehicleProfile>(INITIAL_VEHICLE_PROFILE);
  const [requests, setRequests] = useState<AmbulanceEmergencyRequest[]>(INITIAL_EMERGENCY_REQUESTS);
  
  // Active Selected Assignment (for map & trip workflow)
  const [activeRequestId, setActiveRequestId] = useState<string>('AMB-REQ-2026-101');
  const activeAssignment = useMemo(() => {
    return requests.find(r => r.id === activeRequestId) || requests[0];
  }, [requests, activeRequestId]);

  // Trip Workflow Status
  const [currentTripStatus, setCurrentTripStatus] = useState<AmbulanceTripStatus>('En Route to Pickup');

  // Modals & Dialogs
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState<boolean>(false);
  const [selectedModalRequest, setSelectedModalRequest] = useState<AmbulanceEmergencyRequest | null>(null);
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState<boolean>(false);
  const [declineReason, setDeclineReason] = useState<string>('');
  const [isCallModalOpen, setIsCallModalOpen] = useState<boolean>(false);
  const [activeCallTarget, setActiveCallTarget] = useState<{ name: string; number: string; role: string } | null>(null);
  const [chatInput, setChatInput] = useState<string>('');

  // Filters
  const [requestFilterSource, setRequestFilterSource] = useState<string>('all');
  const [requestFilterPriority, setRequestFilterPriority] = useState<string>('all');
  const [requestStatusTab, setRequestStatusTab] = useState<'incoming' | 'active' | 'completed' | 'all'>('incoming');

  // Computed Counts
  const pendingRequests = useMemo(() => requests.filter(r => r.status === 'Pending'), [requests]);
  const activeRequests = useMemo(() => requests.filter(r => r.status !== 'Pending' && r.status !== 'Handover Completed' && r.status !== 'Declined'), [requests]);
  const completedRequests = useMemo(() => requests.filter(r => r.status === 'Handover Completed'), [requests]);

  // -------------------------------------------------------------
  // WORKFLOW ACTION HANDLERS
  // -------------------------------------------------------------

  const handleToggleOnlineStatus = () => {
    const newStatus = vehicleProfile.dutyStatus === 'On Duty (Online)' ? 'Off Duty (Offline)' : 'On Duty (Online)';
    setVehicleProfile(prev => ({ ...prev, dutyStatus: newStatus }));
    showToast(
      newStatus === 'On Duty (Online)' ? 'success' : 'info',
      newStatus === 'On Duty (Online)' ? 'Ambulance is Now Online & Available' : 'Ambulance Switched to Offline',
      newStatus === 'On Duty (Online)' ? 'Ready to receive emergency dispatch notifications.' : 'Will not receive new dispatch requests.'
    );
  };

  const handleAcceptRequest = (req: AmbulanceEmergencyRequest) => {
    const newEvent = {
      stage: 'Accepted by Ambulance Crew',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: `${vehicleProfile.paramedicName} (${vehicleProfile.id})`,
      note: 'Crew accepted requisition. Immediate sirens response initiated.'
    };

    setRequests(prev => prev.map(r => {
      if (r.id === req.id) {
        return {
          ...r,
          status: 'Accepted',
          assignedAmbulanceId: vehicleProfile.id,
          timeline: [...r.timeline, newEvent]
        };
      }
      return r;
    }));

    setActiveRequestId(req.id);
    setCurrentTripStatus('En Route to Pickup');
    setIsDetailsModalOpen(false);

    showToast(
      'success',
      'Emergency Call Accepted!',
      `Assigned to ${req.callerName}. Route plotted with ~${req.etaMinutes} mins ETA.`
    );
  };

  const handleDeclineRequest = () => {
    if (!selectedModalRequest || !declineReason.trim()) return;

    const newEvent = {
      stage: 'Declined by Crew - Reassigned to Central Queue',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: `${vehicleProfile.paramedicName}`,
      note: `Decline reason: ${declineReason}`
    };

    setRequests(prev => prev.map(r => {
      if (r.id === selectedModalRequest.id) {
        return {
          ...r,
          status: 'Declined',
          declineReason,
          timeline: [...r.timeline, newEvent]
        };
      }
      return r;
    }));

    setIsDeclineModalOpen(false);
    setIsDetailsModalOpen(false);
    setDeclineReason('');

    showToast(
      'warning',
      'Request Declined',
      `Requisition ${selectedModalRequest.id} released back to central dispatcher.`
    );
  };

  // Step through 7-stage trip status
  const handleAdvanceTripStatus = () => {
    const statusProgression: AmbulanceTripStatus[] = [
      'Available',
      'Assigned',
      'En Route to Pickup',
      'Arrived at Scene',
      'Patient Onboard',
      'En Route to Hospital',
      'Handover Completed',
      'Assignment Closed'
    ];

    const currentIndex = statusProgression.indexOf(currentTripStatus);
    if (currentIndex < statusProgression.length - 1) {
      const nextStatus = statusProgression[currentIndex + 1];
      setCurrentTripStatus(nextStatus);

      // Append to active request timeline
      const newEvent = {
        stage: nextStatus,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actor: vehicleProfile.paramedicName,
        note: `Ambulance telemetry confirmed status transition to ${nextStatus}.`
      };

      setRequests(prev => prev.map(r => {
        if (r.id === activeAssignment.id) {
          const reqStatus = nextStatus === 'Handover Completed' || nextStatus === 'Assignment Closed' 
            ? 'Handover Completed' 
            : nextStatus as any;
          return {
            ...r,
            status: reqStatus,
            timeline: [...r.timeline, newEvent]
          };
        }
        return r;
      }));

      showToast(
        'info',
        `Status Updated: ${nextStatus}`,
        `Transmitted to hospital emergency department and dispatch telemetry.`
      );
    }
  };

  const handleSendCrewMessage = () => {
    if (!chatInput.trim() || !activeAssignment) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: `Crew ${vehicleProfile.id} (${vehicleProfile.paramedicName.split(' ')[0]})`,
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isCrew: true
    };

    setRequests(prev => prev.map(r => {
      if (r.id === activeAssignment.id) {
        return {
          ...r,
          messages: [...r.messages, newMsg]
        };
      }
      return r;
    }));

    setChatInput('');
    showToast('success', 'Message Transmitted', 'Sent via encrypted emergency data channel.');
  };

  const handleStartSimulatedCall = (name: string, number: string, role: string) => {
    setActiveCallTarget({ name, number, role });
    setIsCallModalOpen(true);
  };

  // Helper for source badge
  const renderSourceBadge = (source: AmbulanceRequestSource) => {
    switch (source) {
      case 'Patient':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
            <User className="w-3 h-3 text-blue-600" />
            <span>PATIENT SOS</span>
          </span>
        );
      case 'Hospital':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800 border border-teal-200">
            <Building2 className="w-3 h-3 text-teal-600" />
            <span>HOSPITAL TRANSFER</span>
          </span>
        );
      case 'Doctor':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-800 border border-purple-200">
            <Stethoscope className="w-3 h-3 text-purple-600" />
            <span>DOCTOR ORDER</span>
          </span>
        );
      case 'Clinic':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200">
            <Activity className="w-3 h-3 text-amber-600" />
            <span>CLINIC TRANSFER</span>
          </span>
        );
    }
  };

  // Helper for priority badge
  const renderPriorityBadge = (priority: AmbulancePriority) => {
    switch (priority) {
      case 'Critical':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white animate-pulse shadow-xs">
            <Flame className="w-3 h-3" />
            <span>CODE RED • STAT</span>
          </span>
        );
      case 'Urgent':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500 text-white">
            <AlertTriangle className="w-3 h-3" />
            <span>CODE YELLOW • URGENT</span>
          </span>
        );
      case 'Routine':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">
            <Clock className="w-3 h-3 text-slate-500" />
            <span>CODE GREEN • ROUTINE</span>
          </span>
        );
    }
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-64px)] bg-slate-100 text-slate-800 flex flex-col font-sans select-none">
      
      {/* ======================================================== */}
      {/* 1. PERSISTENT PROTOTYPE DISCLAIMER BANNER (STICKY) */}
      {/* ======================================================== */}
      <div className="sticky top-0 z-50 bg-amber-500 text-slate-950 px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-extrabold flex items-center justify-between shadow-xs select-none">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <span className="flex items-center gap-1.5 uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5 text-slate-950 flex-shrink-0" />
            <span className="truncate">DEMO MODE — NOT CONNECTED TO REAL EMERGENCY SERVICES</span>
          </span>
          <span className="hidden sm:inline-block font-medium text-slate-900 text-[10px]">
            Simulated GPS & Vehicle Telematics • Educational Healthcare Prototype
          </span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. SUB-HEADER: VIEW MODE TOGGLE & VEHICLE TELEMETRY BAR */}
      {/* ======================================================== */}
      <div className="bg-white border-b border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3 text-xs shadow-xs text-slate-800 flex-wrap">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-sky-500/20 flex-shrink-0">
              <Siren className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-xs sm:text-sm text-slate-900 tracking-tight flex items-center gap-1.5">
                Unit {vehicleProfile.id}
                <span className={`w-2 h-2 rounded-full ${vehicleProfile.dutyStatus === 'On Duty (Online)' ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`} />
              </span>
              <p className="text-[9px] sm:text-[10px] text-slate-500 font-mono truncate max-w-[120px] sm:max-w-none">
                {vehicleProfile.registrationNumber} • {vehicleProfile.category}
              </p>
            </div>
          </div>
        </div>

        {/* View Mode & Persona Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Dispatcher Console vs Crew Phone Toggle */}
          <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex items-center text-[10px] sm:text-[11px] font-bold">
            <button
              onClick={() => setPortalMode('crew')}
              className={`px-2 sm:px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                portalMode === 'crew' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>Crew</span>
            </button>
            <button
              onClick={() => setPortalMode('dispatcher')}
              className={`px-2 sm:px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                portalMode === 'dispatcher' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Dispatch</span>
            </button>
          </div>

          {/* Support Helpdesk Button */}
          <button
            onClick={() => setActiveTab('support')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'support'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border-sky-200'
            }`}
            title="Emergency Support & Helpdesk"
          >
            <LifeBuoy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Help Desk</span>
          </button>

          {/* Handheld Device Frame Toggle */}
          {portalMode === 'crew' && (
            <button
              onClick={() => setIsMobileFrameView(!isMobileFrameView)}
              className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold border border-slate-200 cursor-pointer hidden md:flex items-center gap-1"
              title="Toggle Smartphone Frame View"
            >
              {isMobileFrameView ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
              <span>{isMobileFrameView ? 'Desktop View' : 'Phone Frame'}</span>
            </button>
          )}

          {/* Quick Duty Toggle */}
          <button
            onClick={handleToggleOnlineStatus}
            className={`px-2 sm:px-3 py-1 rounded-lg text-[10px] sm:text-xs font-bold transition-all cursor-pointer flex items-center gap-1 sm:gap-1.5 shadow-xs ${
              vehicleProfile.dutyStatus === 'On Duty (Online)'
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${vehicleProfile.dutyStatus === 'On Duty (Online)' ? 'bg-emerald-300' : 'bg-rose-500'}`} />
            <span>{vehicleProfile.dutyStatus === 'On Duty (Online)' ? 'ONLINE' : 'OFFLINE'}</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. DEDICATED LOGIN SCREEN (IF LOGGED OUT) */}
      {/* ======================================================== */}
      {!isAuthenticated ? (
        <div className="flex-1 flex items-center justify-center p-4 bg-slate-100">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-8 border border-slate-200 shadow-xl space-y-5 relative overflow-hidden text-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
                <Siren className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight">Setu247 RapidEMS</h1>
                <p className="text-xs text-slate-500">Mobile Ambulance Crew Terminal</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-800 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authorized Mobile Responder Access</p>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Restricted to certified ambulance drivers, EMTs, and rapid trauma response personnel.
                </p>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Ambulance Service ID
                </label>
                <input
                  type="text"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Ambulance Vehicle ID
                </label>
                <input
                  type="text"
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Staff / Driver ID
                </label>
                <input
                  type="text"
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-sm shadow-md shadow-sky-600/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Mobile Crew Terminal</span>
              </button>
            </form>

            <button
              onClick={() => setIsAuthenticated(true)}
              className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>1-Click Demo Login (Unit AMB-ALS-9912)</span>
            </button>

            {/* Pre-Login Need Help & Support Section */}
            <PreLoginHelpSupport
              portalRole="ambulance"
              portalName="108 Emergency Ambulance Network"
            />
          </div>
        </div>
      ) : portalMode === 'dispatcher' ? (
        activeTab === 'support' ? (
          <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card">
              <UserSupportCenter userRole="ambulance" />
            </div>
          </div>
        ) : (
        /* ======================================================== */
        /* 4. DISPATCHER CONSOLE VIEW (HQ DESK) */
        /* ======================================================== */
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4 text-slate-800">
            <div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-sky-50 text-sky-700 border border-sky-200 uppercase tracking-wider">
                CENTRAL EMERGENCY DISPATCH COMMAND (108 / SETU247 EMS)
              </span>
              <h2 className="text-xl font-black text-slate-900 mt-1">Multi-Agency Fleet & Incident Controller</h2>
              <p className="text-xs text-slate-500">
                Coordinating emergency requests across Patients, Hospitals, Doctors, and Clinics in the National Capital Region
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <span className="block text-slate-500 text-[10px]">Active Incidents</span>
                <span className="text-lg font-black text-sky-700">{requests.length}</span>
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <span className="block text-slate-500 text-[10px]">Fleet Available</span>
                <span className="text-lg font-black text-emerald-600">4 / 6 Units</span>
              </div>
            </div>
          </div>

          {/* Dispatcher Requisition Queue */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-500 animate-pulse" />
                <span>Live Emergency Call Inflow (Patients, Hospitals, Doctors, Clinics)</span>
              </h3>
            </div>

            <div className="divide-y divide-slate-100">
              {requests.map(req => (
                <div key={req.id} className="p-4 hover:bg-slate-50 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-slate-800">
                  <div className="space-y-1.5 flex-1 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                        {req.id}
                      </span>
                      {renderSourceBadge(req.source)}
                      {renderPriorityBadge(req.priority)}
                      <span className="text-slate-500 font-mono">Logged at {req.requestedAt}</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <h4 className="font-black text-sm text-slate-900">{req.emergencyType}</h4>
                      <span className="text-slate-500">• Caller: <strong className="text-slate-800">{req.callerName}</strong></span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 text-[11px]">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-slate-800">Pickup: </span>
                          <span>{req.pickupAddress}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-slate-800">Destination: </span>
                          <span>{req.destinationFacility} ({req.destinationWard})</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => {
                        setSelectedModalRequest(req);
                        setIsDetailsModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Inspect Requisition
                    </button>
                    {req.status === 'Pending' && (
                      <button
                        onClick={() => handleAcceptRequest(req)}
                        className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                      >
                        Assign Unit 9912
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        )
      ) : (
        /* ======================================================== */
        /* 5. MOBILE-FIRST AMBULANCE RESPONDER WORKSPACE */
        /* ======================================================== */
        <div className={`flex-1 flex flex-col mx-auto w-full transition-all duration-300 ${
          isMobileFrameView && activeTab !== 'support'
            ? 'w-full sm:max-w-md p-0 sm:px-2 sm:my-2 justify-center items-center' 
            : 'max-w-4xl px-3 sm:px-4 py-3 sm:py-4'
        }`}>
          
          {/* Smartphone Container Shell - Seamless edge-to-edge on mobile, framed on desktop */}
          <div className={`bg-white text-slate-800 flex flex-col overflow-hidden relative transition-all duration-300 ${
            isMobileFrameView && activeTab !== 'support'
              ? 'w-full h-[calc(100dvh-142px)] sm:h-[760px] sm:max-h-[86vh] sm:rounded-[38px] sm:border-4 sm:border-slate-300 sm:shadow-2xl rounded-none border-0 shadow-none'
              : 'w-full flex-1 rounded-3xl border border-slate-200 shadow-xl min-h-[750px]'
          }`}>
            
            {/* Handheld Notch / Dynamic Island (Only visible in desktop simulator mode) */}
            {isMobileFrameView && (
              <div className="hidden sm:flex pt-2 pb-1 justify-center bg-white border-b border-slate-100 flex-shrink-0">
                <div className="w-24 h-4 bg-slate-100 rounded-full flex items-center justify-center gap-1.5 border border-slate-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                </div>
              </div>
            )}

            {/* Scrollable Mobile Body */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4 pb-20 bg-slate-50/70 overscroll-contain">

              {/* ---------------------------------------------------- */}
              {/* TAB 1: HOME DASHBOARD */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'home' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  
                  {/* Emergency Availability Card */}
                  <div className={`p-4 rounded-3xl border transition-all ${
                    vehicleProfile.dutyStatus === 'On Duty (Online)' 
                      ? 'bg-white border-emerald-300 shadow-xs' 
                      : 'bg-white border-slate-200 shadow-xs'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${vehicleProfile.dutyStatus === 'On Duty (Online)' ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`} />
                        <span className="font-extrabold text-sm text-slate-900">
                          {vehicleProfile.dutyStatus === 'On Duty (Online)' ? 'READY FOR DISPATCH' : 'UNIT OFF DUTY'}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                        {currentTripStatus}
                      </span>
                    </div>

                    <div className="mt-3 p-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Navigation className="w-3.5 h-3.5 text-sky-600" />
                        <span className="truncate max-w-[190px]">{vehicleProfile.currentLocationName}</span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-600 font-bold">GPS Locked</span>
                    </div>
                  </div>

                  {/* ACTIVE ASSIGNMENT STATUS PROGRESSION CONTROLLER */}
                  {activeAssignment && (
                    <div className="bg-white rounded-3xl p-4 border border-rose-200 shadow-card space-y-3 text-slate-800">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 flex items-center gap-1">
                          <Activity className="w-3.5 h-3.5 animate-pulse" />
                          <span>ACTIVE EMERGENCY ASSIGNMENT</span>
                        </span>
                        {renderPriorityBadge(activeAssignment.priority)}
                      </div>

                      <div>
                        <h3 className="text-base font-black text-slate-900">{activeAssignment.emergencyType}</h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Patient: <strong className="text-slate-900">{activeAssignment.callerName}</strong>
                        </p>
                      </div>

                      {/* Rapid Communications Buttons */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <button
                          onClick={() => handleStartSimulatedCall(activeAssignment.callerName, activeAssignment.callerPhone, 'Patient / Caller')}
                          className="py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold flex items-center justify-center gap-1.5 border border-slate-200 cursor-pointer shadow-2xs"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Call Caller</span>
                        </button>

                        <button
                          onClick={() => {
                            setActiveTab('map');
                          }}
                          className="py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>View GPS Route</span>
                        </button>
                      </div>

                      {/* TACTILE BIG WORKFLOW ADVANCEMENT BUTTON */}
                      <button
                        onClick={handleAdvanceTripStatus}
                        className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-black text-sm shadow-md shadow-sky-600/20 cursor-pointer flex items-center justify-center gap-2 transform active:scale-98 transition-all"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span>NEXT STEP: {currentTripStatus === 'En Route to Pickup' ? 'Arrived at Scene' : currentTripStatus === 'Arrived at Scene' ? 'Patient Onboard' : currentTripStatus === 'Patient Onboard' ? 'En Route to Hospital' : currentTripStatus === 'En Route to Hospital' ? 'Confirm Handover' : 'Close Assignment'}</span>
                      </button>
                    </div>
                  )}

                  {/* INCOMING EMERGENCY REQUISITIONS FEED */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                        Incoming Requests ({pendingRequests.length})
                      </h4>
                      <button
                        onClick={() => setActiveTab('requests')}
                        className="text-[11px] font-bold text-sky-600 hover:underline cursor-pointer"
                      >
                        View All
                      </button>
                    </div>

                    {pendingRequests.map(req => (
                      <div
                        key={req.id}
                        className="bg-white rounded-2xl p-3.5 border border-slate-200 hover:border-sky-300 shadow-xs space-y-2.5 transition-all text-slate-800"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            {renderSourceBadge(req.source)}
                            {renderPriorityBadge(req.priority)}
                          </div>
                          <span className="font-mono text-[11px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                            ~{req.etaMinutes}m ETA ({req.distanceKm} km)
                          </span>
                        </div>

                        <div>
                          <h5 className="font-bold text-xs text-slate-900">{req.emergencyType}</h5>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                            Pickup: {req.pickupAddress}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                          <button
                            onClick={() => {
                              setSelectedModalRequest(req);
                              setIsDetailsModalOpen(true);
                            }}
                            className="flex-1 py-1.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-[11px] hover:bg-slate-50 cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => handleAcceptRequest(req)}
                            className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-[11px] cursor-pointer shadow-xs"
                          >
                            Accept Call
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 2: ALL REQUESTS (INCOMING, ACTIVE, COMPLETED) */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'requests' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900">Emergency Request Queue</h3>
                    <span className="text-[10px] text-slate-500">{requests.length} Total Calls</span>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] font-bold">
                    <button
                      onClick={() => setRequestFilterSource('all')}
                      className={`px-3 py-1 rounded-xl cursor-pointer transition-colors ${
                        requestFilterSource === 'all' ? 'bg-sky-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      All Sources
                    </button>
                    <button
                      onClick={() => setRequestFilterSource('Patient')}
                      className={`px-3 py-1 rounded-xl cursor-pointer transition-colors ${
                        requestFilterSource === 'Patient' ? 'bg-sky-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Patients
                    </button>
                    <button
                      onClick={() => setRequestFilterSource('Hospital')}
                      className={`px-3 py-1 rounded-xl cursor-pointer transition-colors ${
                        requestFilterSource === 'Hospital' ? 'bg-teal-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Hospitals
                    </button>
                    <button
                      onClick={() => setRequestFilterSource('Doctor')}
                      className={`px-3 py-1 rounded-xl cursor-pointer transition-colors ${
                        requestFilterSource === 'Doctor' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Doctors
                    </button>
                  </div>

                  <div className="space-y-3">
                    {requests
                      .filter(r => requestFilterSource === 'all' || r.source === requestFilterSource)
                      .map(req => (
                        <div
                          key={req.id}
                          className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2.5 text-slate-800"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {renderSourceBadge(req.source)}
                              {renderPriorityBadge(req.priority)}
                            </div>
                            <span className="font-mono text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{req.id}</span>
                          </div>

                          <div>
                            <h4 className="font-black text-xs text-slate-900">{req.emergencyType}</h4>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Caller / Origin: <strong className="text-slate-800">{req.callerName}</strong>
                            </p>
                          </div>

                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
                            <div className="text-slate-700">
                              <span className="text-slate-500 font-bold">From: </span>{req.pickupAddress}
                            </div>
                            <div className="text-slate-700">
                              <span className="text-slate-500 font-bold">To: </span>{req.destinationFacility}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-1 border-t border-slate-100 text-xs">
                            <button
                              onClick={() => {
                                setSelectedModalRequest(req);
                                setIsDetailsModalOpen(true);
                              }}
                              className="flex-1 py-1.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-[11px] hover:bg-slate-50 cursor-pointer"
                            >
                              View Requisition
                            </button>
                            {req.status === 'Pending' && (
                              <button
                                onClick={() => handleAcceptRequest(req)}
                                className="flex-1 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] cursor-pointer shadow-xs"
                              >
                                Accept Call
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 3: LIVE TACTICAL GPS MAP */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'map' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-sky-600 animate-spin" />
                        <span>Live GPS Route & Navigation</span>
                      </h3>
                      <p className="text-[10px] text-slate-500">Simulated Telemetry for Assignment {activeAssignment.id}</p>
                    </div>

                    <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ETA: {activeAssignment.etaMinutes} mins
                    </span>
                  </div>

                  {/* Simulated Clean Light Canvas Map */}
                  <div className="bg-slate-100 rounded-3xl p-4 relative h-72 border border-slate-200 shadow-inner overflow-hidden flex items-center justify-center">
                    {/* Map Grid Texture */}
                    <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

                    {/* Concentric GPS Range Lines */}
                    <div className="absolute w-56 h-56 rounded-full border border-slate-300/60 pointer-events-none" />
                    <div className="absolute w-32 h-32 rounded-full border border-sky-500/20 pointer-events-none animate-ping" />

                    {/* Ambulance Current Position Marker */}
                    <div className="absolute z-20 flex flex-col items-center" style={{ left: '30%', top: '60%' }}>
                      <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-black shadow-md shadow-amber-500/40 ring-4 ring-amber-300/40">
                        <Siren className="w-5 h-5 animate-bounce" />
                      </div>
                      <span className="mt-1 px-1.5 py-0.2 rounded bg-slate-900 text-white font-mono text-[9px] font-bold">
                        AMB-9912 (You)
                      </span>
                    </div>

                    {/* Patient Pickup Pin */}
                    <div className="absolute z-20 flex flex-col items-center" style={{ left: `${activeAssignment.pickupCoordinates.x}%`, top: `${activeAssignment.pickupCoordinates.y}%` }}>
                      <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md ring-4 ring-rose-400/30 animate-pulse">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span className="mt-1 px-1.5 py-0.2 rounded bg-rose-50 text-rose-800 border border-rose-200 font-mono text-[9px] font-bold">
                        Pickup: {activeAssignment.callerName.split(' ')[0]}
                      </span>
                    </div>

                    {/* Destination Hospital Pin */}
                    <div className="absolute z-20 flex flex-col items-center" style={{ left: `${activeAssignment.destinationCoordinates.x}%`, top: `${activeAssignment.destinationCoordinates.y}%` }}>
                      <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-md ring-4 ring-teal-400/30">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="mt-1 px-1.5 py-0.2 rounded bg-teal-50 text-teal-800 border border-teal-200 font-mono text-[9px] font-bold">
                        Hospital ER
                      </span>
                    </div>

                    {/* Route Info Badge */}
                    <div className="absolute bottom-2 left-2 bg-white/95 p-2 rounded-xl border border-slate-200 text-[10px] space-y-0.5 shadow-xs">
                      <p className="font-bold text-slate-900">Route Distance: {activeAssignment.distanceKm} km</p>
                      <p className="text-slate-500">Via Golf Course Rd • Green Signal Corridor Active</p>
                    </div>
                  </div>

                  {/* Navigation Actions */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => {
                        showToast('info', 'Navigation Started to Pickup', `Navigating towards ${activeAssignment.pickupAddress}. Distance: ${activeAssignment.distanceKm} km.`);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Navigate to Pickup</span>
                    </button>

                    <button
                      onClick={() => {
                        showToast('info', 'Navigation Started to Hospital ER', `Navigating to ${activeAssignment.destinationFacility}. Traffic priority alert active.`);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-500 hover:to-teal-500 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Building2 className="w-4 h-4" />
                      <span>Navigate to Hospital</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 4: NOTIFICATIONS & COMMS */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'notifications' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900">Multi-Source Alert Center</h3>
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">All Channels Synced</span>
                  </div>

                  <div className="space-y-2">
                    {activeAssignment.messages.map(msg => (
                      <div
                        key={msg.id}
                        className={`p-3 rounded-2xl border text-xs shadow-2xs ${
                          msg.isCrew 
                            ? 'bg-sky-50/70 border-sky-200 ml-4 text-slate-800' 
                            : 'bg-white border-slate-200 mr-4 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-800">{msg.sender}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{msg.time}</span>
                        </div>
                        <p className="text-slate-700">{msg.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Send Quick Radio / Chat Message */}
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Send message to hospital / dispatcher..."
                      className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:ring-1 focus:ring-sky-500"
                    />
                    <button
                      onClick={handleSendCrewMessage}
                      className="p-2 rounded-xl bg-sky-600 text-white font-bold hover:bg-sky-700 cursor-pointer shadow-xs"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 5: CREW & VEHICLE PROFILE */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'profile' && (
                <div className="space-y-4 animate-in fade-in duration-200 text-xs text-slate-800">
                  <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-sky-500/20">
                        ALS
                      </div>
                      <div>
                        <h4 className="font-black text-sm text-slate-900">Force Traveller Mobile ICU</h4>
                        <p className="text-slate-500 font-mono text-[11px]">{vehicleProfile.registrationNumber}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-slate-500 block">Oxygen Main Tank</span>
                        <span className="font-mono font-bold text-sky-700">{vehicleProfile.oxygenPsi} PSI (Full)</span>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-slate-500 block">Diesel Fuel Level</span>
                        <span className="font-mono font-bold text-emerald-700">{vehicleProfile.fuelLevel}% Tank</span>
                      </div>
                    </div>
                  </div>

                  {/* Crew Details */}
                  <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                      Duty Crew Onboard
                    </span>
                    <div className="space-y-2 text-[11px]">
                      <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-200">
                        <div>
                          <span className="font-bold text-slate-900 block">{vehicleProfile.paramedicName}</span>
                          <span className="text-slate-500">{vehicleProfile.paramedicCert}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">EMT-P</span>
                      </div>

                      <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-200">
                        <div>
                          <span className="font-bold text-slate-900 block">{vehicleProfile.driverName}</span>
                          <span className="text-slate-500">Emergency Vehicle Operations Certified</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-sky-50 text-sky-700 border border-sky-200">Driver</span>
                      </div>
                    </div>
                  </div>

                  {/* Equipment Checklist */}
                  <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                      Life Support Equipment Audit
                    </span>
                    <div className="space-y-1.5 text-[11px]">
                      {vehicleProfile.equipmentChecklist.map((eq, i) => (
                        <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200">
                          <div>
                            <span className="font-bold text-slate-800 block">{eq.item}</span>
                            <span className="text-[10px] text-slate-500">{eq.details}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {eq.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setIsAuthenticated(false)}
                    className="w-full py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out of Ambulance Terminal</span>
                  </button>
                </div>
              )}

              {/* Support & Helpdesk Screen */}
              {activeTab === 'support' && (
                <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xs animate-in fade-in duration-200">
                  <UserSupportCenter userRole="ambulance" />
                </div>
              )}

            </div>

            {/* ---------------------------------------------------- */}
            {/* 6. MOBILE BOTTOM NAVIGATION BAR (STICKY) */}
            {/* ---------------------------------------------------- */}
            <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 sm:px-3 py-1.5 sm:py-2 flex items-center justify-around z-30 text-slate-500">
              <button
                onClick={() => setActiveTab('home')}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1 transition-all cursor-pointer ${
                  activeTab === 'home' ? 'text-sky-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Activity className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                <span className="text-[9px] sm:text-[10px] truncate">Home</span>
              </button>

              <button
                onClick={() => setActiveTab('requests')}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1 relative transition-all cursor-pointer ${
                  activeTab === 'requests' ? 'text-sky-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  <FileText className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                  {pendingRequests.length > 0 && (
                    <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  )}
                </div>
                <span className="text-[9px] sm:text-[10px] truncate">Requests</span>
              </button>

              <button
                onClick={() => setActiveTab('map')}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1 transition-all cursor-pointer ${
                  activeTab === 'map' ? 'text-sky-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Compass className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                <span className="text-[9px] sm:text-[10px] truncate">Live Map</span>
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1 transition-all cursor-pointer ${
                  activeTab === 'notifications' ? 'text-sky-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <MessageSquare className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                <span className="text-[9px] sm:text-[10px] truncate">Alerts</span>
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1 transition-all cursor-pointer ${
                  activeTab === 'profile' ? 'text-sky-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Gauge className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                <span className="text-[9px] sm:text-[10px] truncate">Unit ALS</span>
              </button>

              <button
                onClick={() => setActiveTab('support')}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1 transition-all cursor-pointer ${
                  activeTab === 'support' ? 'text-sky-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LifeBuoy className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                <span className="text-[9px] sm:text-[10px] truncate">Support</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 1: EMERGENCY REQUISITION FULL DETAILS */}
      {/* ======================================================== */}
      {isDetailsModalOpen && selectedModalRequest && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 text-xs">
            
            <div className="flex items-start justify-between pb-3 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-slate-500">{selectedModalRequest.id}</span>
                  {renderSourceBadge(selectedModalRequest.source)}
                  {renderPriorityBadge(selectedModalRequest.priority)}
                </div>
                <h3 className="text-base font-black text-slate-900 mt-1">{selectedModalRequest.emergencyType}</h3>
              </div>
              <button
                onClick={() => setIsDetailsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Caller & Incident Info */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Caller / Submitting Party</span>
              <div className="flex justify-between">
                <span className="text-slate-500">Name:</span>
                <span className="font-bold text-slate-900">{selectedModalRequest.callerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Callback Phone:</span>
                <span className="font-mono text-emerald-700 font-bold">{selectedModalRequest.callerPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Role / Designation:</span>
                <span className="font-medium text-slate-700">{selectedModalRequest.requesterTitle}</span>
              </div>
            </div>

            {/* Pickup & Destination Locations */}
            <div className="space-y-2">
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200">
                <span className="text-[10px] font-bold text-rose-700 uppercase block">Pickup Location</span>
                <p className="font-bold text-slate-900 mt-0.5">{selectedModalRequest.pickupAddress}</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Landmark: {selectedModalRequest.pickupLandmark}</p>
              </div>

              <div className="p-3 rounded-2xl bg-teal-50 border border-teal-200">
                <span className="text-[10px] font-bold text-teal-700 uppercase block">Receiving Destination Facility</span>
                <p className="font-bold text-slate-900 mt-0.5">{selectedModalRequest.destinationFacility}</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Ward: {selectedModalRequest.destinationWard}</p>
              </div>
            </div>

            {/* Clinical Symptoms */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Reported Symptoms & Clinical Need</span>
              <p className="text-slate-700 leading-relaxed italic">&ldquo;{selectedModalRequest.symptomsDescription}&rdquo;</p>
            </div>

            {/* Actions */}
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  setIsDetailsModalOpen(false);
                  setIsDeclineModalOpen(true);
                }}
                className="py-2.5 px-4 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs cursor-pointer border border-transparent hover:border-rose-200"
              >
                Decline Call
              </button>

              <button
                onClick={() => handleAcceptRequest(selectedModalRequest)}
                className="py-2.5 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                Accept Emergency Call
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: DECLINE REQUEST MODAL */}
      {/* ======================================================== */}
      {isDeclineModalOpen && selectedModalRequest && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center gap-2.5 text-rose-600">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-black text-sm text-slate-900">Decline Emergency Requisition</h3>
            </div>

            <p className="text-slate-600">
              Document reason for non-response. Requisition will be instantly reassigned to next nearest ambulance unit.
            </p>

            <textarea
              rows={3}
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              placeholder="e.g. Traffic gridlock on expressway, mechanical telemetry alert, medical equipment depleted."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
            />

            <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={() => setIsDeclineModalOpen(false)}
                className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeclineRequest}
                className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer shadow-xs"
              >
                Confirm Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: SIMULATED PHONE CALL DIALOG */}
      {/* ======================================================== */}
      {isCallModalOpen && activeCallTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xs w-full p-6 border border-slate-200 shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto ring-4 ring-emerald-200 animate-pulse">
              <PhoneCall className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Simulated Encrypted VoIP</span>
              <h4 className="text-base font-black text-slate-900 mt-0.5">{activeCallTarget.name}</h4>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{activeCallTarget.number}</p>
              <span className="text-[10px] text-slate-400">{activeCallTarget.role}</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 text-slate-600 text-[11px] font-mono border border-slate-100">
              Call connected • 00:14
            </div>

            <button
              onClick={() => setIsCallModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Phone className="w-4 h-4 rotate-[135deg]" />
              <span>End Call</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
