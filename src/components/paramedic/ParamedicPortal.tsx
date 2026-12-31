import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  HeartPulse, 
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
  Radio, 
  LogIn, 
  LogOut, 
  Smartphone, 
  Monitor, 
  FileText, 
  Thermometer, 
  ArrowRight, 
  RefreshCw, 
  Compass, 
  MessageSquare, 
  PhoneCall, 
  Lock,
  Unlock,
  Plus,
  Eye,
  Bandage,
  Pill,
  Droplet,
  Zap,
  Wifi,
  Battery,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  Printer,
  LifeBuoy
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import { 
  ParamedicProfile, 
  ParamedicAssignment, 
  ParamedicNotification, 
  ParamedicTab, 
  ParamedicWorkflowStage,
  VitalSignReading,
  CareIntervention,
  EmergencyPriority
} from '../../types';
import { 
  DEFAULT_PARAMEDIC_PROFILE, 
  INITIAL_PARAMEDIC_ASSIGNMENTS, 
  INITIAL_PARAMEDIC_NOTIFICATIONS 
} from '../../mock/paramedicMockData';

export const ParamedicPortal: React.FC = () => {
  const { showToast } = usePlatform();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [loginParamedicId, setLoginParamedicId] = useState('PRM-DEL-809');
  const [loginStaffId, setLoginStaffId] = useState('STF-EMS-4402');
  const [loginPassword, setLoginPassword] = useState('demo123');
  const [loginAffiliation, setLoginAffiliation] = useState('Delhi Trauma & Emergency Medical Services (EMS-NCR)');
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);

  // Profile & Duty Status
  const [profile, setProfile] = useState<ParamedicProfile>(DEFAULT_PARAMEDIC_PROFILE);

  // Active View Mode: 'mobile-frame' (simulated smartphone bezel) vs 'responsive' (full-width mobile)
  const [viewMode, setViewMode] = useState<'mobile-frame' | 'responsive'>('mobile-frame');

  // Navigation Tab
  const [activeTab, setActiveTab] = useState<ParamedicTab>('home');

  // Assignments State
  const [assignments, setAssignments] = useState<ParamedicAssignment[]>(INITIAL_PARAMEDIC_ASSIGNMENTS);
  const [activeAssignmentId, setActiveAssignmentId] = useState<string>('INC-2026-881');
  const [assignmentFilter, setAssignmentFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Notifications State
  const [notifications, setNotifications] = useState<ParamedicNotification[]>(INITIAL_PARAMEDIC_NOTIFICATIONS);
  const [notificationFilter, setNotificationFilter] = useState<string>('all');

  // Active Assignment Object
  const currentAssignment = assignments.find(a => a.id === activeAssignmentId) || assignments[0];

  // Modals
  const [isVitalsModalOpen, setIsVitalsModalOpen] = useState(false);
  const [isCareModalOpen, setIsCareModalOpen] = useState(false);
  const [isHandoverModalOpen, setIsHandoverModalOpen] = useState(false);
  const [isRadioModalOpen, setIsRadioModalOpen] = useState(false);
  const [isNavModalOpen, setIsNavModalOpen] = useState(false);
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [selectedNotifForDecline, setSelectedNotifForDecline] = useState<ParamedicNotification | null>(null);
  const [declineReason, setDeclineReason] = useState('Committed to active Level-1 resuscitation');

  // Interactive Form State: New Vital Sign
  const [newVital, setNewVital] = useState<Partial<VitalSignReading>>({
    stageLabel: 'During Transport',
    gcsTotal: 15,
    gcsEye: 4,
    gcsVerbal: 5,
    gcsMotor: 6,
    avpu: 'Alert',
    heartRate: 90,
    systolicBp: 130,
    diastolicBp: 82,
    respiratoryRate: 18,
    spo2: 99,
    fio2Type: 'Non-Rebreather 12-15L',
    temperature: 36.8,
    bloodGlucose: 135,
    painScore: 4,
    pupils: 'PEARL (Normal)',
    notes: 'Patient responding well to supplemental O2.'
  });

  // Interactive Form State: New Care Intervention
  const [newCareCategory, setNewCareCategory] = useState<CareIntervention['category']>('Medication');
  const [newCareTitle, setNewCareTitle] = useState('Sublingual Nitroglycerin Repeat');
  const [newCareDetails, setNewCareDetails] = useState('Second dose of 0.4mg SL given after 5 minutes interval with BP stable.');
  const [newCareDosage, setNewCareDosage] = useState('0.4 mg SL');
  const [newCareProtocol, setNewCareProtocol] = useState('ACLS-ACS-02');
  const [newCareResponse, setNewCareResponse] = useState('Pain reduced further to 3/10. No hypotension or headache.');

  // Interactive Form State: Hospital Handover
  const [handoverPin, setHandoverPin] = useState('4402');
  const [handoverDoctor, setHandoverDoctor] = useState('Dr. Sameer Sen (Lead Cardiologist)');
  const [handoverCondition, setHandoverCondition] = useState<ParamedicAssignment['handoverRecord']['conditionChange']>('Stable');
  const [handoverNotes, setHandoverNotes] = useState('Direct handover to Cath Lab 1 team. STEMI packet delivered with original 12-lead ECG printouts.');
  const [isHandoverConfirmed, setIsHandoverConfirmed] = useState(false);

  // Radio Comms Simulator State
  const [radioMessages, setRadioMessages] = useState<Array<{ sender: string; text: string; time: string; isParamedic?: boolean }>>([
    { sender: 'Central Dispatcher', text: 'Unit 9912, green corridor active via Cyber City underpass.', time: '12:44 PM' },
    { sender: 'Senior Paramedic Priya', text: 'Copy Central. Patient stable on 12L O2 NRB, Aspirin and Nitro given. ETA Fortis 4 minutes.', time: '12:45 PM', isParamedic: true },
    { sender: 'Fortis Cath Lab 1', text: 'Unit 9912, Dr. Sameer Sen ready in Bay 1. Direct transfer approved.', time: '12:46 PM' }
  ]);
  const [newRadioText, setNewRadioText] = useState('');

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVitalsModalOpen(false);
        setIsCareModalOpen(false);
        setIsHandoverModalOpen(false);
        setIsRadioModalOpen(false);
        setIsNavModalOpen(false);
        setIsDeclineModalOpen(false);
        setShowForgotPasswordModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers
  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!loginStaffId || !loginPassword) {
      showToast('error', 'Login Failed', 'Please provide valid Paramedic ID and Password.');
      return;
    }
    setIsAuthenticated(true);
    showToast('success', 'Paramedic Terminal Online', `Welcome, ${profile.name}. Unit ${profile.ambulanceRegistration} active.`);
  };

  const handle1ClickLogin = () => {
    setLoginParamedicId('PRM-DEL-809');
    setLoginStaffId('STF-EMS-4402');
    setLoginPassword('demo123');
    setIsAuthenticated(true);
    showToast('success', '1-Click Field Login', 'Authenticated as Senior Paramedic Priya Verma (NREMT-P).');
  };

  const handleToggleDutyStatus = () => {
    const nextStatus = profile.dutyStatus === 'On Duty' ? 'Off Duty' : 'On Duty';
    setProfile(prev => ({ ...prev, dutyStatus: nextStatus }));
    showToast(
      nextStatus === 'On Duty' ? 'success' : 'info',
      `Duty Status: ${nextStatus}`,
      nextStatus === 'On Duty' ? 'Unit online for emergency dispatch alerts.' : 'Unit offline. Dispatch paused.'
    );
  };

  const handleWorkflowStepAdvance = (targetStage?: ParamedicWorkflowStage) => {
    if (!currentAssignment) return;

    const stages: ParamedicWorkflowStage[] = [
      'Assignment Received',
      'Assignment Accepted',
      'Arrived at Scene',
      'Patient Assessed',
      'Patient Onboard',
      'En Route to Hospital',
      'Handover Completed'
    ];

    let nextStage: ParamedicWorkflowStage;
    if (targetStage) {
      nextStage = targetStage;
    } else {
      const currentIndex = stages.indexOf(currentAssignment.status);
      if (currentIndex >= 0 && currentIndex < stages.length - 1) {
        nextStage = stages[currentIndex + 1];
      } else {
        return;
      }
    }

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setAssignments(prev => prev.map(a => {
      if (a.id === currentAssignment.id) {
        return {
          ...a,
          status: nextStage,
          timeline: [
            ...a.timeline,
            {
              stage: nextStage,
              timestamp: now,
              actor: `${profile.name} (${profile.paramedicId})`,
              note: `Status updated to ${nextStage} via Mobile Paramedic Terminal.`
            }
          ]
        };
      }
      return a;
    }));

    showToast('success', `Status: ${nextStage}`, `Incident ${currentAssignment.id} updated at ${now}.`);
  };

  const handleAcknowledgeNotif = (notifId: string) => {
    setNotifications(prev => prev.map(n => {
      if (n.id === notifId) {
        return { ...n, isAcknowledged: true, isRead: true };
      }
      return n;
    }));
    showToast('info', 'Notification Acknowledged', 'Logged to dispatch audit trail. (Does not accept assignment automatically).');
  };

  const handleAcceptAssignmentFromNotif = (notif: ParamedicNotification) => {
    // Check if assignment exists or create one
    let target = assignments.find(a => a.id === notif.incidentId);
    if (!target) {
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      target = {
        id: notif.incidentId,
        incidentId: notif.incidentId,
        priority: notif.priority,
        status: 'Assignment Accepted',
        emergencyType: notif.emergencyType,
        reportedDescription: notif.message,
        requestingOrg: notif.requestingOrg,
        callerContact: 'Police Dispatch • +91 98711 00332',
        assignedAmbulanceId: profile.assignedAmbulanceId,
        assignedAmbulanceReg: profile.ambulanceRegistration,
        pickupLocation: {
          address: notif.location,
          landmark: 'Main Highway Marker',
          coordinates: { x: 50, y: 50 }
        },
        destinationHospital: {
          name: 'AIIMS Apex Trauma Centre',
          department: 'Red Zone Trauma Resuscitation',
          address: 'Ansari Nagar, New Delhi',
          coordinates: { x: 55, y: 35 }
        },
        etaMinutes: 8,
        distanceKm: 5.4,
        assignedAt: now,
        patientAssessment: {
          caseId: `EMG-${notif.incidentId.replace('INC-', '')}`,
          patientName: 'Unidentified Emergency Patient',
          isIdentityKnown: false,
          age: 30,
          gender: 'Male',
          presentingComplaint: notif.emergencyType,
          historyOfPresentIllness: notif.message,
          allergies: ['Unknown at Scene'],
          chronicConditions: ['Unknown at Scene'],
          airwayStatus: 'Patent',
          breathingObservations: 'Tachypneic, breath sounds present',
          circulationObservations: 'Rapid pulses, under evaluation',
          assessmentNotes: 'Initial dispatch accepted.',
          assessedAt: now,
          vitalsLog: [],
          careInterventions: []
        },
        handoverRecord: {
          id: `HND-${notif.incidentId}`,
          incidentId: notif.incidentId,
          caseId: `EMG-${notif.incidentId}`,
          patientName: 'Unidentified Patient',
          departureTime: '--:--',
          arrivalTime: '--:--',
          receivingHospital: 'AIIMS Apex Trauma Centre',
          receivingDepartment: 'Trauma Bay',
          receivingProfessionalName: 'Dr. Vikram Malhotra',
          receivingProfessionalRole: 'Attending Trauma Surgeon',
          receivingPin: '9901',
          sbarSituation: notif.emergencyType,
          sbarBackground: notif.message,
          sbarAssessment: 'Under ongoing pre-hospital resuscitation',
          sbarRecommendation: 'Immediate trauma bay reception',
          conditionChange: 'Critical / Unchanged',
          status: 'Draft',
          notes: 'Pre-alert dispatched.'
        },
        timeline: [
          { stage: 'Assignment Accepted', timestamp: now, note: 'Accepted by crew via mobile alert.', actor: profile.name }
        ],
        notes: notif.message
      };

      setAssignments(prev => [target!, ...prev]);
    } else {
      handleWorkflowStepAdvance('Assignment Accepted');
    }

    setActiveAssignmentId(notif.incidentId);
    setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, isRead: true, isAcknowledged: true } : n));
    setActiveTab('assignments');
    showToast('success', 'Assignment Accepted', `Dispatched to incident ${notif.incidentId}. Navigation active.`);
  };

  const handleDeclineConfirm = () => {
    if (!selectedNotifForDecline) return;
    const notifId = selectedNotifForDecline.id;
    setNotifications(prev => prev.filter(n => n.id !== notifId));
    setIsDeclineModalOpen(false);
    setSelectedNotifForDecline(null);
    showToast('warning', 'Assignment Declined', `Declined ${selectedNotifForDecline.incidentId}. Reason: "${declineReason}" transmitted to Central Dispatch.`);
  };

  const handleAddVitalReading = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAssignment) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const reading: VitalSignReading = {
      id: `v-${Date.now()}`,
      timestamp: now,
      stageLabel: newVital.stageLabel || 'Ad-hoc Assessment',
      gcsTotal: Number(newVital.gcsTotal) || 15,
      gcsEye: Number(newVital.gcsEye) || 4,
      gcsVerbal: Number(newVital.gcsVerbal) || 5,
      gcsMotor: Number(newVital.gcsMotor) || 6,
      avpu: newVital.avpu || 'Alert',
      heartRate: Number(newVital.heartRate) || 80,
      systolicBp: Number(newVital.systolicBp) || 120,
      diastolicBp: Number(newVital.diastolicBp) || 80,
      respiratoryRate: Number(newVital.respiratoryRate) || 16,
      spo2: Number(newVital.spo2) || 98,
      fio2Type: newVital.fio2Type || 'Room Air',
      temperature: Number(newVital.temperature) || 37.0,
      bloodGlucose: newVital.bloodGlucose ? Number(newVital.bloodGlucose) : undefined,
      painScore: Number(newVital.painScore) || 0,
      pupils: newVital.pupils || 'PEARL (Normal)',
      notes: newVital.notes || 'Routine check',
      recordedBy: profile.name,
      isSimulatedDemo: true
    };

    setAssignments(prev => prev.map(a => {
      if (a.id === currentAssignment.id) {
        return {
          ...a,
          patientAssessment: {
            ...a.patientAssessment,
            vitalsLog: [...a.patientAssessment.vitalsLog, reading]
          }
        };
      }
      return a;
    }));

    setIsVitalsModalOpen(false);
    showToast('success', 'Vital Signs Logged', `BP: ${reading.systolicBp}/${reading.diastolicBp} • HR: ${reading.heartRate} bpm • SpO2: ${reading.spo2}%.`);
  };

  const handleAddCareIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAssignment) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const intervention: CareIntervention = {
      id: `c-${Date.now()}`,
      timestamp: now,
      category: newCareCategory,
      title: newCareTitle,
      details: newCareDetails,
      dosageOrFlow: newCareDosage,
      protocolCode: newCareProtocol,
      patientResponse: newCareResponse,
      staffName: profile.name
    };

    setAssignments(prev => prev.map(a => {
      if (a.id === currentAssignment.id) {
        return {
          ...a,
          patientAssessment: {
            ...a.patientAssessment,
            careInterventions: [...a.patientAssessment.careInterventions, intervention]
          }
        };
      }
      return a;
    }));

    setIsCareModalOpen(false);
    showToast('success', 'Care Intervention Recorded', `${intervention.title} (${intervention.category}) logged to ePCR.`);
  };

  const handleCompleteHandover = () => {
    if (!currentAssignment) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setAssignments(prev => prev.map(a => {
      if (a.id === currentAssignment.id) {
        return {
          ...a,
          status: 'Handover Completed',
          handoverRecord: {
            ...a.handoverRecord,
            handoverCompletedAt: now,
            status: 'Completed',
            receivingProfessionalName: handoverDoctor,
            receivingPin: handoverPin,
            conditionChange: handoverCondition,
            notes: handoverNotes
          },
          timeline: [
            ...a.timeline,
            {
              stage: 'Handover Completed',
              timestamp: now,
              actor: `${handoverDoctor} & ${profile.name}`,
              note: `Formal clinical custody transferred with signed digital ePCR token.`
            }
          ]
        };
      }
      return a;
    }));

    setIsHandoverConfirmed(true);
    setTimeout(() => {
      setIsHandoverModalOpen(false);
      setIsHandoverConfirmed(false);
      showToast('success', 'Handover Completed', `Patient custody transferred to ${currentAssignment.destinationHospital.name}. Hospital EHR notified.`);
    }, 1200);
  };

  const handleSendRadioMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRadioText.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setRadioMessages(prev => [
      ...prev,
      { sender: profile.name, text: newRadioText.trim(), time: now, isParamedic: true }
    ]);
    setNewRadioText('');

    // Simulated quick dispatcher reply after 1.5s
    setTimeout(() => {
      setRadioMessages(prev => [
        ...prev,
        { sender: 'Central Dispatcher', text: 'Roger that Unit 9912. Message acknowledged by hospital triage desk.', time: now }
      ]);
    }, 1500);
  };

  const handleNotifyHospitalApproaching = () => {
    showToast('info', 'Approaching Pre-Alert Sent', `Alert sent to ${currentAssignment.destinationHospital.name} (Bay Ready Standby).`);
    setRadioMessages(prev => [
      ...prev,
      {
        sender: 'Automated GPS Gateway',
        text: `CRITICAL INCOMING ALERT: Unit 9912 approaching ${currentAssignment.destinationHospital.name} with ${currentAssignment.patientAssessment.patientName}. ETA ~3 mins.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Unread notifications count
  const unreadNotifCount = notifications.filter(n => !n.isRead).length;

  // Filtered notifications
  const filteredNotifications = notifications.filter(n => {
    if (notificationFilter === 'all') return true;
    if (notificationFilter === 'unread') return !n.isRead;
    return n.category.toLowerCase().includes(notificationFilter.toLowerCase());
  });

  // Filtered assignments
  const filteredAssignments = assignments.filter(a => {
    if (assignmentFilter === 'all') return true;
    if (assignmentFilter === 'active') return a.status !== 'Handover Completed' && a.status !== 'Cancelled';
    if (assignmentFilter === 'completed') return a.status === 'Handover Completed';
    return true;
  });

  // ==========================================
  // VIEW: LOGIN SCREEN (IF LOGGED OUT)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-slate-100 text-slate-800 flex flex-col items-center justify-center p-3 sm:p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-card space-y-5 sm:space-y-6">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 mb-1">
              <HeartPulse className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider bg-rose-50 text-rose-700 border border-rose-200 uppercase">
                DEMO MODE — NOT FOR REAL MEDICAL USE
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900">Paramedical Field Terminal</h1>
            <p className="text-xs text-slate-500">
              Mobile-first emergency medical triage & pre-hospital care interface
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Paramedic Registration ID
              </label>
              <input
                type="text"
                value={loginParamedicId}
                onChange={(e) => setLoginParamedicId(e.target.value)}
                placeholder="e.g. PRM-DEL-809"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Staff ID
              </label>
              <input
                type="text"
                value={loginStaffId}
                onChange={(e) => setLoginStaffId(e.target.value)}
                placeholder="e.g. STF-EMS-4402"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                EMS & Hospital Affiliation
              </label>
              <select
                value={loginAffiliation}
                onChange={(e) => setLoginAffiliation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              >
                <option value="Delhi Trauma & Emergency Medical Services (EMS-NCR)">Delhi Trauma & EMS (Apollo & AIIMS Apex Network)</option>
                <option value="NCR Rapid Response Ambulance Fleet Alpha">NCR Rapid Response Fleet (Gurugram Corridor)</option>
                <option value="Fortis Escorts Cardiac EMS Critical Division">Fortis Escorts Cardiac Care Fleet</option>
              </select>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-xs cursor-pointer flex items-center justify-center gap-2 transition-all"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Mobile Terminal</span>
              </button>

              <button
                type="button"
                onClick={handle1ClickLogin}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer border border-slate-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>1-Click Demo Field Login</span>
              </button>
            </div>
          </form>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <button
              onClick={() => setShowForgotPasswordModal(true)}
              className="text-sky-600 hover:underline cursor-pointer font-medium"
            >
              Forgot Password Protocol?
            </button>
            <span className="font-mono text-[11px] text-slate-400">Unit: DL-01-AMB-9912</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-slate-800">Demo Credentials:</p>
            <p>Paramedic ID: <code className="text-sky-700 font-mono font-bold">PRM-DEL-809</code> | Staff ID: <code className="text-sky-700 font-mono font-bold">STF-EMS-4402</code></p>
            <p>Password: <code className="text-sky-700 font-mono font-bold">demo123</code></p>
          </div>

          {/* Pre-Login Need Help & Support Section */}
          <PreLoginHelpSupport
            portalRole="paramedic"
            portalName="Paramedical & Emergency Field Triage"
          />
        </div>

        {/* Forgot Password Modal */}
        {showForgotPasswordModal && (
          <div 
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
            onClick={() => setShowForgotPasswordModal(false)}
          >
            <div 
              className="bg-white border border-slate-200 rounded-3xl p-6 max-w-sm w-full space-y-4 text-slate-800 shadow-2xl animate-in zoom-in-95"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-600">
                  <Lock className="w-5 h-5" />
                  <h3 className="font-black text-sm text-slate-900">Emergency Terminal Reset</h3>
                </div>
                <button onClick={() => setShowForgotPasswordModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                In this prototype demonstration, use the pre-configured field credentials:
              </p>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs font-mono space-y-1 text-slate-700">
                <p>Paramedic: <span className="text-sky-700 font-bold">PRM-DEL-809</span></p>
                <p>Staff ID: <span className="text-sky-700 font-bold">STF-EMS-4402</span></p>
                <p>Password: <span className="text-sky-700 font-bold">demo123</span></p>
              </div>
              <button
                onClick={() => {
                  handle1ClickLogin();
                  setShowForgotPasswordModal(false);
                }}
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                Apply Demo Credentials & Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // MAIN PARAMEDICAL TERMINAL LAYOUT
  // ==========================================
  return (
    <div className="flex-1 min-h-[calc(100vh-64px)] w-full bg-slate-100 text-slate-800 flex flex-col items-center">
      
      {/* Top Prototype Controls Bar (Mode switch & persistent demo banner) */}
      <div className="w-full bg-white border-b border-slate-200 px-3 sm:px-4 py-2 flex items-center justify-between flex-wrap gap-2 text-xs text-slate-700 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-600 animate-ping flex-shrink-0" />
          <span className="font-bold text-sky-700 uppercase tracking-wider text-[10px] sm:text-[11px]">
            Paramedic Field Terminal
          </span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="hidden sm:inline text-slate-500 font-mono">
            {profile.assignedAmbulanceId} ({profile.ambulanceRegistration})
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="bg-amber-50 text-amber-800 border border-amber-200 px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold hidden xs:inline-block">
            DEMO MODE — NOT FOR REAL USE
          </div>

          <div className="flex items-center bg-slate-100 rounded-xl p-0.5 border border-slate-200 text-[10px] sm:text-[11px]">
            <button
              onClick={() => setViewMode('mobile-frame')}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                viewMode === 'mobile-frame' ? 'bg-sky-600 text-white font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="View in Realistic Smartphone Frame"
            >
              <Smartphone className="w-3 h-3" />
              <span className="hidden md:inline">Mobile Frame</span>
            </button>
            <button
              onClick={() => setViewMode('responsive')}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                viewMode === 'responsive' ? 'bg-sky-600 text-white font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="View in Responsive Edge-to-Edge Layout"
            >
              <Monitor className="w-3 h-3" />
              <span className="hidden md:inline">Full Width</span>
            </button>
          </div>
        </div>
      </div>

      {/* Container Wrapping the Phone Shell or Full Layout */}
      <div className={`w-full flex-1 flex flex-col items-center justify-start ${
        viewMode === 'mobile-frame' ? 'p-0 sm:py-4 sm:px-2' : 'max-w-3xl px-0 sm:px-4 py-0 sm:py-4'
      }`}>
        
        {/* Smartphone Shell Frame */}
        <div 
          className={`bg-white text-slate-800 flex flex-col overflow-hidden transition-all duration-300 ${
            viewMode === 'mobile-frame' 
              ? 'w-full h-[calc(100vh-105px)] sm:h-[780px] sm:max-h-[88vh] sm:max-w-[420px] rounded-none sm:rounded-[42px] border-0 sm:border-4 sm:border-slate-300 shadow-none sm:shadow-2xl' 
              : 'w-full flex-1 min-h-[calc(100vh-105px)] sm:min-h-[82vh] rounded-none sm:rounded-3xl border-0 sm:border sm:border-slate-200 shadow-none sm:shadow-xl'
          }`}
        >
          
          {/* Simulated Smartphone Status Bar (Only in desktop mobile-frame mode) */}
          {viewMode === 'mobile-frame' && (
            <div className="hidden sm:flex bg-white text-slate-600 px-6 pt-3 pb-1 items-center justify-between text-[11px] font-mono flex-shrink-0 select-none border-b border-slate-100">
              <span>12:48</span>
              <div className="w-20 h-4 bg-slate-200 rounded-full mx-auto" />
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="text-[10px] font-bold text-sky-600">5G</span>
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5" />
              </div>
            </div>
          )}

          {/* Paramedic Mobile Top App Header */}
          <header className="bg-white text-slate-900 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-600 text-white font-black flex items-center justify-center text-xs border-2 border-sky-400 shadow-xs overflow-hidden">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="w-full h-full object-cover"
                  />
                  <span className="font-bold">PV</span>
                </div>
                <span 
                  className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                    profile.dutyStatus === 'On Duty' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                  }`} 
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="font-extrabold text-xs sm:text-sm text-slate-900 tracking-tight truncate">
                    {profile.name}
                  </h2>
                  <span className="text-[9px] sm:text-[10px] font-mono bg-sky-50 text-sky-700 px-1.5 py-0.2 rounded border border-sky-200 font-bold flex-shrink-0">
                    CCP-C
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-500 truncate max-w-[130px] sm:max-w-[200px]">
                  {profile.organization}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              {/* Duty Toggle Pill */}
              <button
                onClick={handleToggleDutyStatus}
                className={`px-2 sm:px-2.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1 border ${
                  profile.dutyStatus === 'On Duty'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${profile.dutyStatus === 'On Duty' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                <span>{profile.dutyStatus}</span>
              </button>

              {/* Radio Quick Modal Trigger */}
              <button
                onClick={() => setIsRadioModalOpen(true)}
                className="p-1.5 sm:p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 cursor-pointer border border-slate-200 relative"
                title="Two-Way Dispatcher Comms"
              >
                <Radio className="w-4 h-4 text-sky-600" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </button>
            </div>
          </header>

          {/* Dynamic Scrollable Body Area */}
          <main className="flex-1 bg-slate-100 overflow-y-auto p-4 space-y-4 overscroll-contain text-slate-900">
            
            {/* TAB 1: HOME DASHBOARD */}
            {activeTab === 'home' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                
                {/* Current Active Incident Hero Card */}
                {currentAssignment && currentAssignment.status !== 'Handover Completed' ? (
                  <div className="bg-white text-slate-900 rounded-3xl p-4.5 shadow-card border border-slate-200 space-y-3.5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-black uppercase bg-rose-600 text-white flex items-center gap-1 shadow-xs animate-pulse">
                          <Siren className="w-3 h-3" />
                          <span>STAT {currentAssignment.priority}</span>
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 font-bold">
                          {currentAssignment.id}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                        ETA ~{currentAssignment.etaMinutes} mins
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-slate-900 leading-tight">
                        {currentAssignment.emergencyType}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {currentAssignment.reportedDescription}
                      </p>
                    </div>

                    {/* Pickup & Destination Routing info */}
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-[10px] text-slate-400 block font-bold uppercase">Pickup Scene</span>
                          <span className="font-semibold text-slate-900">{currentAssignment.pickupLocation.address}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 pt-1 border-t border-slate-200">
                        <Building2 className="w-3.5 h-3.5 text-sky-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-[10px] text-slate-400 block font-bold uppercase">Target Facility</span>
                          <span className="font-bold text-sky-700">{currentAssignment.destinationHospital.name}</span>
                          <span className="text-[11px] text-slate-500 block">{currentAssignment.destinationHospital.department}</span>
                        </div>
                      </div>
                    </div>

                    {/* Current Workflow Stage Badge & Action Stepper */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">Current Mission Stage:</span>
                        <span className="font-black text-sky-700 font-mono">{currentAssignment.status}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setActiveTab('assignments');
                          }}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-all"
                        >
                          <Activity className="w-3.5 h-3.5" />
                          <span>Advance Workflow</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setIsNavModalOpen(true)}
                          className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200"
                          title="View Live GPS Route"
                        >
                          <Navigation className="w-3.5 h-3.5 text-sky-600" />
                          <span>GPS</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="p-4 rounded-3xl bg-white border border-slate-200 text-center space-y-2 shadow-xs">
                    <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">No Active Emergency In-Transit</h3>
                    <p className="text-xs text-slate-500">Unit {profile.assignedAmbulanceId} is currently available for incoming triage assignments.</p>
                  </div>
                )}

                {/* 4 Quick Counters */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div 
                    onClick={() => { setActiveTab('notifications'); setNotificationFilter('unread'); }}
                    className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs cursor-pointer hover:border-teal-400 transition-colors"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Incoming Alerts</span>
                    <span className="text-xl font-black text-rose-600 font-mono mt-0.5 block">{unreadNotifCount}</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Siren className="w-3 h-3 text-rose-500" />
                      <span>Action needed</span>
                    </span>
                  </div>

                  <div 
                    onClick={() => { setActiveTab('assignments'); setAssignmentFilter('active'); }}
                    className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs cursor-pointer hover:border-teal-400 transition-colors"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Assigned Cases</span>
                    <span className="text-xl font-black text-slate-900 font-mono mt-0.5 block">
                      {assignments.filter(a => a.status !== 'Handover Completed').length}
                    </span>
                    <span className="text-[10px] text-slate-500">Active missions</span>
                  </div>

                  <div 
                    onClick={() => { setActiveTab('patients'); }}
                    className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs cursor-pointer hover:border-teal-400 transition-colors"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pending Handovers</span>
                    <span className="text-xl font-black text-amber-600 font-mono mt-0.5 block">
                      {assignments.filter(a => a.status === 'En Route to Hospital' || a.status === 'Patient Onboard').length}
                    </span>
                    <span className="text-[10px] text-slate-500">ER Bay Transfer</span>
                  </div>

                  <div 
                    onClick={() => { setActiveTab('assignments'); setAssignmentFilter('completed'); }}
                    className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs cursor-pointer hover:border-teal-400 transition-colors"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Completed</span>
                    <span className="text-xl font-black text-emerald-600 font-mono mt-0.5 block">
                      {assignments.filter(a => a.status === 'Handover Completed').length}
                    </span>
                    <span className="text-[10px] text-slate-500">Today shift</span>
                  </div>
                </div>

                {/* Quick Action Touch Targets */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block px-1">
                    Emergency Quick Actions
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setActiveTab('patients');
                        setIsVitalsModalOpen(true);
                      }}
                      className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs text-left cursor-pointer transition-all flex items-center gap-2.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
                        <HeartPulse className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs text-slate-900 block">Record Vitals</span>
                        <span className="text-[10px] text-slate-500">BP, HR, SpO2, GCS</span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('patients');
                        setIsCareModalOpen(true);
                      }}
                      className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs text-left cursor-pointer transition-all flex items-center gap-2.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                        <Bandage className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs text-slate-900 block">Document Care</span>
                        <span className="text-[10px] text-slate-500">First aid, Meds, O2</span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setIsHandoverModalOpen(true);
                      }}
                      className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs text-left cursor-pointer transition-all flex items-center gap-2.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs text-slate-900 block">Hospital Handover</span>
                        <span className="text-[10px] text-slate-500">ePCR SBAR Transfer</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setIsRadioModalOpen(true)}
                      className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs text-left cursor-pointer transition-all flex items-center gap-2.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                        <Radio className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs text-slate-900 block">Dispatch Comms</span>
                        <span className="text-[10px] text-slate-500">Two-way live radio</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Priority Incoming Alerts Stream */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Incoming Emergency Broadcasts
                    </span>
                    <button
                      onClick={() => setActiveTab('notifications')}
                      className="text-xs font-bold text-teal-600 hover:underline cursor-pointer"
                    >
                      View All ({notifications.length})
                    </button>
                  </div>

                  <div className="space-y-2">
                    {notifications.slice(0, 2).map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3.5 rounded-2xl bg-white border shadow-xs space-y-2 ${
                          !notif.isRead ? 'border-rose-300 ring-1 ring-rose-200/50' : 'border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between flex-wrap gap-1">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${notif.priority === 'Critical' ? 'bg-rose-500 animate-ping' : 'bg-amber-500'}`} />
                            <span className="font-bold text-xs text-slate-900">{notif.category}</span>
                            <span className="font-mono text-[10px] text-slate-400">({notif.incidentId})</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500">{notif.timeAgo}</span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {notif.message}
                        </p>

                        <div className="flex items-center justify-between pt-1 text-[11px]">
                          <span className="text-slate-500 font-medium truncate max-w-[180px]">
                            📍 {notif.location}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {!notif.isAcknowledged ? (
                              <button
                                onClick={() => handleAcknowledgeNotif(notif.id)}
                                className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-[11px] cursor-pointer"
                              >
                                Acknowledge
                              </button>
                            ) : (
                              <span className="text-emerald-700 font-bold text-[10px] flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                <span>Acknowledged</span>
                              </span>
                            )}

                            <button
                              onClick={() => handleAcceptAssignmentFromNotif(notif)}
                              className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] cursor-pointer"
                            >
                              Respond
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ambulance Unit Status Preview */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 space-y-2 text-xs shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Assigned ALS Vehicle Status
                    </span>
                    <span className="font-mono text-teal-700 font-bold">{profile.ambulanceRegistration}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-100 text-center">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Main O2 Tank</span>
                      <span className="font-bold text-teal-700 font-mono">1850 PSI</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Zoll Defib</span>
                      <span className="font-bold text-emerald-700">Ready</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Ventilator</span>
                      <span className="font-bold text-emerald-700">Calibrated</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: ASSIGNMENTS WORKFLOW */}
            {activeTab === 'assignments' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                
                {/* Header & Filter Pills */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">Emergency Assignments</h3>
                    <p className="text-xs text-slate-500">7-Stage Pre-Hospital Care & Triage Pipeline</p>
                  </div>
                  <div className="flex items-center bg-slate-200/80 p-0.5 rounded-xl text-xs font-semibold">
                    <button
                      onClick={() => setAssignmentFilter('all')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${assignmentFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setAssignmentFilter('active')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${assignmentFilter === 'active' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                    >
                      Active
                    </button>
                    <button
                      onClick={() => setAssignmentFilter('completed')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${assignmentFilter === 'completed' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                    >
                      Done
                    </button>
                  </div>
                </div>

                {/* Assignments List */}
                <div className="space-y-4">
                  {filteredAssignments.map((assignment) => {
                    const isSelected = assignment.id === activeAssignmentId;
                    const workflowStages: ParamedicWorkflowStage[] = [
                      'Assignment Received',
                      'Assignment Accepted',
                      'Arrived at Scene',
                      'Patient Assessed',
                      'Patient Onboard',
                      'En Route to Hospital',
                      'Handover Completed'
                    ];
                    const currentStageIdx = workflowStages.indexOf(assignment.status);

                    return (
                      <div
                        key={assignment.id}
                        className={`rounded-3xl bg-white border p-4 space-y-3.5 shadow-xs transition-all ${
                          isSelected ? 'border-teal-500 ring-2 ring-teal-500/20' : 'border-slate-200'
                        }`}
                      >
                        {/* Card Top Meta */}
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                                {assignment.id}
                              </span>
                              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                                assignment.priority === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                {assignment.priority}
                              </span>
                              <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                                {assignment.status}
                              </span>
                            </div>
                            <h4 className="font-extrabold text-sm text-slate-900 mt-1">
                              {assignment.emergencyType}
                            </h4>
                          </div>

                          <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-200">
                            ~{assignment.etaMinutes}m ETA
                          </span>
                        </div>

                        {/* Patient & Location Quick Info */}
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Patient:</span>
                            <span className="font-bold text-slate-900">
                              {assignment.patientAssessment.patientName} ({assignment.patientAssessment.age} Yrs • {assignment.patientAssessment.gender})
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Pickup Scene:</span>
                            <span className="font-medium text-slate-700 truncate max-w-[200px]">{assignment.pickupLocation.address}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Destination:</span>
                            <span className="font-bold text-teal-700">{assignment.destinationHospital.name}</span>
                          </div>
                        </div>

                        {/* 7-Step Workflow Stepper Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            <span>Stage {currentStageIdx + 1} of 7</span>
                            <span>{assignment.status}</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden flex">
                            {workflowStages.map((stg, sIdx) => (
                              <div
                                key={stg}
                                className={`flex-1 h-full border-r border-white/40 transition-colors ${
                                  sIdx <= currentStageIdx ? 'bg-teal-500' : 'bg-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Interactive Workflow Buttons */}
                        {assignment.status !== 'Handover Completed' && assignment.status !== 'Cancelled' && (
                          <div className="space-y-2 pt-1 border-t border-slate-100">
                            
                            <div className="flex items-center gap-2">
                              {currentStageIdx < workflowStages.length - 1 && (
                                <button
                                  onClick={() => {
                                    setActiveAssignmentId(assignment.id);
                                    handleWorkflowStepAdvance(workflowStages[currentStageIdx + 1]);
                                  }}
                                  className="flex-1 py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 shadow-sm transition-all"
                                >
                                  <Check className="w-4 h-4" />
                                  <span>Mark: {workflowStages[currentStageIdx + 1]}</span>
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  setActiveAssignmentId(assignment.id);
                                  setIsHandoverModalOpen(true);
                                }}
                                className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                                title="Initiate Hospital Handover ePCR"
                              >
                                <Building2 className="w-4 h-4" />
                                <span>Handover</span>
                              </button>
                            </div>

                            {/* Secondary Actions (Refusal, Hospital Approaching Notice, Assessment Jump) */}
                            <div className="flex items-center justify-between text-[11px] gap-2 pt-1">
                              <button
                                onClick={() => {
                                  setActiveAssignmentId(assignment.id);
                                  setActiveTab('patients');
                                }}
                                className="text-teal-600 hover:underline font-bold cursor-pointer"
                              >
                                View Assessment & Meds &rarr;
                              </button>

                              <button
                                onClick={handleNotifyHospitalApproaching}
                                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium cursor-pointer"
                              >
                                🔔 Pre-Alert Bay (ETA 4m)
                              </button>

                              {/* Exceptional Actions */}
                              <button
                                onClick={() => handleWorkflowStepAdvance('Refused Transport')}
                                className="text-rose-600 hover:underline text-[10px] cursor-pointer"
                                title="Document Patient Refusal Against Medical Advice (AMA)"
                              >
                                Patient Refused (AMA)
                              </button>
                            </div>

                          </div>
                        )}

                        {/* Handover Completed Receipt Pill */}
                        {assignment.status === 'Handover Completed' && (
                          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
                            <span className="font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>Handover Signed by {assignment.handoverRecord.receivingProfessionalName}</span>
                            </span>
                            <span className="font-mono text-[11px] text-emerald-700">
                              {assignment.handoverRecord.handoverCompletedAt}
                            </span>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* TAB 3: PATIENT EMERGENCY ASSESSMENT & CARE */}
            {activeTab === 'patients' && currentAssignment && (
              <div className="space-y-4 animate-in fade-in duration-200">
                
                {/* Active Patient Hero Card */}
                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {currentAssignment.patientAssessment.caseId}
                        </span>
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                          ABDM Linked Triage
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-slate-900 mt-1">
                        {currentAssignment.patientAssessment.patientName}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {currentAssignment.patientAssessment.age} Yrs • {currentAssignment.patientAssessment.gender} • Assessed: {currentAssignment.patientAssessment.assessedAt}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Airway</span>
                      <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {currentAssignment.patientAssessment.airwayStatus}
                      </span>
                    </div>
                  </div>

                  {/* Complaint & History */}
                  <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs space-y-1">
                    <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">
                      Chief Complaint & Symptoms
                    </span>
                    <p className="text-slate-800 font-semibold leading-relaxed">
                      &ldquo;{currentAssignment.patientAssessment.presentingComplaint}&rdquo;
                    </p>
                    <p className="text-[11px] text-slate-600 italic pt-1 border-t border-rose-200/60">
                      {currentAssignment.patientAssessment.historyOfPresentIllness}
                    </p>
                  </div>

                  {/* Allergies & Conditions Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-3 rounded-2xl bg-amber-50/60 border border-amber-200">
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                        Known Critical Allergies
                      </span>
                      <ul className="mt-1 space-y-0.5 text-amber-950 font-bold text-[11px]">
                        {currentAssignment.patientAssessment.allergies.map((alg, i) => (
                          <li key={i}>⚠️ {alg}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Chronic Medical Conditions
                      </span>
                      <ul className="mt-1 space-y-0.5 text-slate-800 font-medium text-[11px]">
                        {currentAssignment.patientAssessment.chronicConditions.map((cond, i) => (
                          <li key={i}>• {cond}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>

                {/* Vital Signs Timeline Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Objective Vital Signs Logs
                    </span>
                    <button
                      onClick={() => setIsVitalsModalOpen(true)}
                      className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Record New Vitals</span>
                    </button>
                  </div>

                  {/* Vital Signs Cards */}
                  <div className="space-y-2">
                    {currentAssignment.patientAssessment.vitalsLog.map((vital) => (
                      <div key={vital.id} className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                            {vital.stageLabel}
                          </span>
                          <span className="font-mono text-xs text-slate-500">{vital.timestamp}</span>
                        </div>

                        {/* Vital Grid */}
                        <div className="grid grid-cols-4 gap-2 text-center">
                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] text-slate-400 block font-bold">HR</span>
                            <span className="font-black text-slate-900 text-sm font-mono">{vital.heartRate}</span>
                            <span className="text-[9px] text-slate-400 block">bpm</span>
                          </div>

                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] text-slate-400 block font-bold">BP</span>
                            <span className="font-black text-rose-600 text-sm font-mono">{vital.systolicBp}/{vital.diastolicBp}</span>
                            <span className="text-[9px] text-slate-400 block">mmHg</span>
                          </div>

                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] text-slate-400 block font-bold">SpO2</span>
                            <span className={`font-black text-sm font-mono ${vital.spo2 < 90 ? 'text-rose-600' : 'text-emerald-600'}`}>
                              {vital.spo2}%
                            </span>
                            <span className="text-[9px] text-slate-400 block">{vital.fio2Type.split(' ')[0]}</span>
                          </div>

                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] text-slate-400 block font-bold">GCS / AVPU</span>
                            <span className="font-black text-slate-900 text-sm font-mono">{vital.gcsTotal}/15</span>
                            <span className="text-[9px] text-slate-400 block">{vital.avpu}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-100">
                          <span>Temp: <strong>{vital.temperature}°C</strong> • RR: <strong>{vital.respiratoryRate}/m</strong> • Pain: <strong className="text-rose-600">{vital.painScore}/10</strong></span>
                          <span className="text-[10px] font-mono text-slate-400">By {vital.recordedBy.split(' ')[0]}</span>
                        </div>

                        {vital.notes && (
                          <p className="text-[11px] text-slate-500 italic bg-slate-50/80 p-2 rounded-xl">
                            &ldquo;{vital.notes}&rdquo;
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pre-Hospital Care & Interventions Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      First Aid & Medication Logs
                    </span>
                    <button
                      onClick={() => setIsCareModalOpen(true)}
                      className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Log Intervention</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {currentAssignment.patientAssessment.careInterventions.map((care) => (
                      <div key={care.id} className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-500" />
                            <span>{care.title}</span>
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">{care.timestamp}</span>
                        </div>

                        <p className="text-slate-600 leading-relaxed text-[11px]">
                          {care.details}
                        </p>

                        <div className="flex items-center justify-between flex-wrap gap-1 pt-1 border-t border-slate-100 text-[11px]">
                          <span className="font-mono font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                            {care.dosageOrFlow || care.category} ({care.protocolCode})
                          </span>
                          <span className="text-slate-500 italic truncate max-w-[220px]">
                            Resp: {care.patientResponse}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Restricted Medical History Viewer (ABDM Scope) */}
                {currentAssignment.restrictedHistory && (
                  <div className="p-4 rounded-3xl bg-white border border-slate-200 text-slate-800 space-y-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-teal-600" />
                        <h4 className="font-bold text-xs uppercase tracking-wider text-teal-800">
                          Restricted Patient Health Record
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">Section 33 Triage Access</span>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Authorized emergency scope viewing active medications, allergies, and prior hospital encounters for {currentAssignment.restrictedHistory.name}.
                    </p>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Current Medications</span>
                        <div className="space-y-0.5 text-[11px]">
                          {currentAssignment.restrictedHistory.currentMedications.map((m, i) => (
                            <p key={i} className="text-slate-800 font-medium">💊 <strong>{m.name}</strong> {m.dosage} ({m.frequency})</p>
                          ))}
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Recent Hospital Admissions</span>
                        {currentAssignment.restrictedHistory.previousAdmissions.map((adm, i) => (
                          <div key={i} className="text-[11px] text-slate-700">
                            <span className="font-bold text-slate-900">{adm.hospital} ({adm.date}): </span>
                            <span>{adm.dischargeSummary}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-teal-50 border border-teal-200 text-xs">
                        <span className="text-slate-600">Emergency Contact:</span>
                        <a 
                          href={`tel:${currentAssignment.restrictedHistory.emergencyContact.phone}`}
                          className="font-bold text-teal-700 hover:underline flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3 text-teal-600" />
                          <span>{currentAssignment.restrictedHistory.emergencyContact.name} ({currentAssignment.restrictedHistory.emergencyContact.relation})</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 4: NOTIFICATIONS CENTER */}
            {activeTab === 'notifications' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">Notification Center</h3>
                    <p className="text-xs text-slate-500">Live dispatch, hospital updates, and triage alerts</p>
                  </div>
                  <button
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
                      showToast('info', 'All Read', 'Marked all notifications as read.');
                    }}
                    className="text-xs text-teal-600 font-bold hover:underline cursor-pointer"
                  >
                    Mark All Read
                  </button>
                </div>

                {/* Category Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                  {['all', 'unread', 'New Assignment', 'Emergency Update', 'Dispatcher Message'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setNotificationFilter(cat)}
                      className={`px-3 py-1 rounded-xl whitespace-nowrap cursor-pointer transition-colors ${
                        notificationFilter === cat
                          ? 'bg-sky-600 text-white font-bold shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Notifications List */}
                <div className="space-y-2.5">
                  {filteredNotifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 rounded-3xl bg-white border shadow-xs space-y-2.5 transition-all ${
                        !notif.isRead ? 'border-rose-400 ring-1 ring-rose-200/40' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            notif.priority === 'Critical' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                          }`}>
                            <Siren className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="font-extrabold text-xs text-slate-900 block">{notif.category}</span>
                            <span className="text-[10px] text-slate-500">{notif.requestingOrg}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            notif.priority === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {notif.priority}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-mono mt-0.5">{notif.timeAgo}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">
                        {notif.message}
                      </p>

                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] space-y-1">
                        <p className="text-slate-600 font-medium">📍 Location: <strong>{notif.location}</strong></p>
                        <p className="text-slate-600 font-medium">⏱️ Target Response: <strong className="text-rose-600">{notif.requiredResponseTime}</strong></p>
                      </div>

                      {/* Notification Actions */}
                      <div className="flex items-center justify-between pt-1">
                        <button
                          onClick={() => {
                            setSelectedNotifForDecline(notif);
                            setIsDeclineModalOpen(true);
                          }}
                          className="text-rose-600 hover:underline text-xs font-bold cursor-pointer"
                        >
                          Decline Assignment
                        </button>

                        <div className="flex items-center gap-2">
                          {!notif.isAcknowledged && (
                            <button
                              onClick={() => handleAcknowledgeNotif(notif.id)}
                              className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs cursor-pointer"
                            >
                              Acknowledge
                            </button>
                          )}
                          <button
                            onClick={() => handleAcceptAssignmentFromNotif(notif)}
                            className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs cursor-pointer shadow-xs"
                          >
                            Accept & View Case
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: PROFILE & STAFF CREDENTIALS */}
            {activeTab === 'profile' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                
                <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs text-center space-y-3">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-teal-700 to-emerald-600 text-white font-black flex items-center justify-center text-lg mx-auto border-4 border-teal-500 shadow-md overflow-hidden">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      className="w-full h-full object-cover"
                    />
                    <span>PV</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{profile.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">{profile.certification}</p>
                    <p className="text-xs text-teal-700 font-bold font-mono mt-0.5">License: {profile.licenseNumber}</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-left space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Staff ID:</span>
                      <span className="font-mono font-bold text-slate-800">{profile.staffId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Depot Base:</span>
                      <span className="font-semibold text-slate-800">{profile.stationBase}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Assigned Vehicle:</span>
                      <span className="font-mono font-bold text-teal-700">{profile.ambulanceRegistration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Shift Schedule:</span>
                      <span className="font-semibold text-slate-800">{profile.shiftHours}</span>
                    </div>
                  </div>
                </div>

                {/* Duty Toggle Card */}
                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">Duty Readiness Toggle</span>
                    <span className="text-[11px] text-slate-500">Control active dispatch availability</span>
                  </div>
                  <button
                    onClick={handleToggleDutyStatus}
                    className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      profile.dutyStatus === 'On Duty'
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {profile.dutyStatus}
                  </button>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    showToast('info', 'Logged Out', 'Paramedic mobile session terminated.');
                  }}
                  className="w-full py-3 rounded-2xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out of Field Terminal</span>
                </button>

              </div>
            )}

            {activeTab === 'support' && (
              <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs animate-in fade-in duration-200">
                <UserSupportCenter userRole="paramedic" />
              </div>
            )}

          </main>

          {/* FIXED BOTTOM NAVIGATION BAR (5 TABS) */}
          <nav className="bg-white border-t border-slate-200 px-1 sm:px-3 py-1.5 sm:py-2 flex items-center justify-around flex-shrink-0 shadow-lg z-20">
            
            <button
              id="paramedic-nav-home"
              onClick={() => setActiveTab('home')}
              className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer transition-all ${
                activeTab === 'home' ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <HeartPulse className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <span className="text-[9px] sm:text-[10px] truncate">Home</span>
            </button>

            <button
              id="paramedic-nav-assignments"
              onClick={() => setActiveTab('assignments')}
              className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer transition-all ${
                activeTab === 'assignments' ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Activity className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <span className="text-[9px] sm:text-[10px] truncate">Tasks</span>
            </button>

            <button
              id="paramedic-nav-patients"
              onClick={() => setActiveTab('patients')}
              className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer transition-all ${
                activeTab === 'patients' ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <FileText className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <span className="text-[9px] sm:text-[10px] truncate">Patients</span>
            </button>

            <button
              id="paramedic-nav-notifications"
              onClick={() => setActiveTab('notifications')}
              className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer transition-all relative ${
                activeTab === 'notifications' ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <Siren className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-2 px-1 py-0.2 rounded-full bg-rose-600 text-white font-bold text-[8px] sm:text-[9px] min-w-[13px] text-center">
                    {unreadNotifCount}
                  </span>
                )}
              </div>
              <span className="text-[9px] sm:text-[10px] truncate">Alerts</span>
            </button>

            <button
              id="paramedic-nav-profile"
              onClick={() => setActiveTab('profile')}
              className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer transition-all ${
                activeTab === 'profile' ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <span className="text-[9px] sm:text-[10px] truncate">Profile</span>
            </button>

            <button
              id="paramedic-nav-support"
              onClick={() => setActiveTab('support')}
              className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer transition-all ${
                activeTab === 'support' ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <LifeBuoy className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <span className="text-[9px] sm:text-[10px] truncate">Support</span>
            </button>

          </nav>

        </div>
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: RECORD NEW VITAL SIGNS */}
      {/* ======================================================== */}
      {isVitalsModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsVitalsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Record Vital Signs</h3>
                  <p className="text-xs text-slate-500 font-mono">Case: {currentAssignment.patientAssessment.caseId}</p>
                </div>
              </div>
              <button
                onClick={() => setIsVitalsModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVitalReading} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Evaluation Stage
                </label>
                <select
                  value={newVital.stageLabel}
                  onChange={(e) => setNewVital({ ...newVital, stageLabel: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                >
                  <option value="Initial at Scene">Initial at Scene</option>
                  <option value="During Transport">During Transport</option>
                  <option value="Pre-Handover">Pre-Handover</option>
                  <option value="Ad-hoc Assessment">Ad-hoc Assessment</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Systolic BP (mmHg)
                  </label>
                  <input
                    type="number"
                    value={newVital.systolicBp}
                    onChange={(e) => setNewVital({ ...newVital, systolicBp: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Diastolic BP (mmHg)
                  </label>
                  <input
                    type="number"
                    value={newVital.diastolicBp}
                    onChange={(e) => setNewVital({ ...newVital, diastolicBp: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Heart Rate (BPM)
                  </label>
                  <input
                    type="number"
                    value={newVital.heartRate}
                    onChange={(e) => setNewVital({ ...newVital, heartRate: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Respiratory Rate (/min)
                  </label>
                  <input
                    type="number"
                    value={newVital.respiratoryRate}
                    onChange={(e) => setNewVital({ ...newVital, respiratoryRate: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Oxygen Saturation SpO2 (%)
                  </label>
                  <input
                    type="number"
                    value={newVital.spo2}
                    onChange={(e) => setNewVital({ ...newVital, spo2: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-teal-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    FiO2 Delivery Device
                  </label>
                  <select
                    value={newVital.fio2Type}
                    onChange={(e) => setNewVital({ ...newVital, fio2Type: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-medium"
                  >
                    <option value="Room Air">Room Air</option>
                    <option value="Nasal Cannula 4L">Nasal Cannula (2-4 L/min)</option>
                    <option value="Non-Rebreather 12-15L">Non-Rebreather Mask (12-15 L/min)</option>
                    <option value="BVM / Ventilator">Bag-Valve-Mask / Ventilator</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    GCS (3-15)
                  </label>
                  <input
                    type="number"
                    min="3"
                    max="15"
                    value={newVital.gcsTotal}
                    onChange={(e) => setNewVital({ ...newVital, gcsTotal: parseInt(e.target.value) || 15 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Pain (0-10)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={newVital.painScore}
                    onChange={(e) => setNewVital({ ...newVital, painScore: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-rose-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Temp (°C)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={newVital.temperature}
                    onChange={(e) => setNewVital({ ...newVital, temperature: parseFloat(e.target.value) || 37.0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Clinical Assessment Notes
                </label>
                <textarea
                  rows={2}
                  value={newVital.notes}
                  onChange={(e) => setNewVital({ ...newVital, notes: e.target.value })}
                  placeholder="Patient posture, skin color, ECG rhythm or response to treatment..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsVitalsModalOpen(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs cursor-pointer shadow-sm"
                >
                  Save & Append Vital
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: LOG CARE INTERVENTION */}
      {/* ======================================================== */}
      {isCareModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsCareModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Bandage className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Pre-Hospital Care & Meds</h3>
                  <p className="text-xs text-slate-500">Document first aid and medication given en-route</p>
                </div>
              </div>
              <button
                onClick={() => setIsCareModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCareIntervention} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Intervention Category
                </label>
                <select
                  value={newCareCategory}
                  onChange={(e) => setNewCareCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                >
                  <option value="First Aid">First Aid & Immobilization</option>
                  <option value="Oxygen Therapy">Oxygen & Airway Therapy</option>
                  <option value="Wound Care">Wound Care & Hemorrhage Control</option>
                  <option value="Medication">Medication Administration</option>
                  <option value="CPR & Resuscitation">CPR & Defibrillation</option>
                  <option value="Monitoring">Diagnostic Monitoring / 12-Lead</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Procedure / Drug Title
                </label>
                <input
                  type="text"
                  value={newCareTitle}
                  onChange={(e) => setNewCareTitle(e.target.value)}
                  placeholder="e.g. Sublingual Nitroglycerin 0.4mg"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Dosage / Flow Rate
                  </label>
                  <input
                    type="text"
                    value={newCareDosage}
                    onChange={(e) => setNewCareDosage(e.target.value)}
                    placeholder="e.g. 0.4 mg SL or 12 L/min"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Protocol Code
                  </label>
                  <input
                    type="text"
                    value={newCareProtocol}
                    onChange={(e) => setNewCareProtocol(e.target.value)}
                    placeholder="e.g. ACLS-ACS-02"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Clinical Action Details
                </label>
                <textarea
                  rows={2}
                  value={newCareDetails}
                  onChange={(e) => setNewCareDetails(e.target.value)}
                  placeholder="Details of procedure, anatomical site, equipment used..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Patient Response to Intervention
                </label>
                <textarea
                  rows={2}
                  value={newCareResponse}
                  onChange={(e) => setNewCareResponse(e.target.value)}
                  placeholder="Immediate clinical response, pain scale reduction, side effects..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-teal-700 font-medium"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 italic">
                Notice: All emergency medication protocols must comply with authorized paramedic clinical scope and direct medical control.
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsCareModalOpen(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-sm"
                >
                  Record to ePCR
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: HOSPITAL HANDOVER (ePCR DIGITAL TRANSFER) */}
      {/* ======================================================== */}
      {isHandoverModalOpen && currentAssignment && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsHandoverModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Hospital Patient Handover</h3>
                  <p className="text-xs text-slate-500 font-mono">{currentAssignment.id} &bull; SBAR Digital Transfer</p>
                </div>
              </div>
              <button
                onClick={() => setIsHandoverModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable SBAR Summary Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              
              {/* Receiving Hospital Target */}
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                  Receiving Facility & Ward
                </span>
                <p className="text-sm font-black text-slate-900">{currentAssignment.destinationHospital.name}</p>
                <p className="text-slate-600 font-medium">{currentAssignment.destinationHospital.department}</p>
                <p className="text-[11px] text-slate-500">{currentAssignment.destinationHospital.address}</p>
              </div>

              {/* SBAR Grid */}
              <div className="space-y-2.5">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider">Situation</span>
                  <p className="text-slate-800 font-medium">{currentAssignment.handoverRecord.sbarSituation}</p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider">Background</span>
                  <p className="text-slate-800 font-medium">{currentAssignment.handoverRecord.sbarBackground}</p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider">Assessment & Vitals</span>
                  <p className="text-slate-800 font-medium">{currentAssignment.handoverRecord.sbarAssessment}</p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider">Recommendation</span>
                  <p className="text-slate-800 font-medium">{currentAssignment.handoverRecord.sbarRecommendation}</p>
                </div>
              </div>

              {/* Condition Change & Receiving Professional Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Overall Condition Change
                  </label>
                  <select
                    value={handoverCondition}
                    onChange={(e) => setHandoverCondition(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                  >
                    <option value="Significantly Improved">Significantly Improved</option>
                    <option value="Stable">Stable</option>
                    <option value="Critical / Unchanged">Critical / Unchanged</option>
                    <option value="Deteriorated">Deteriorated</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Receiving Doctor / Nurse PIN
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={handoverPin}
                    onChange={(e) => setHandoverPin(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-center tracking-widest text-sm"
                    placeholder="4402"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Receiving Clinician Name
                </label>
                <input
                  type="text"
                  value={handoverDoctor}
                  onChange={(e) => setHandoverDoctor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Final Handover Notes
                </label>
                <textarea
                  rows={2}
                  value={handoverNotes}
                  onChange={(e) => setHandoverNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

            </div>

            {/* Pinned Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsHandoverModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCompleteHandover}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm & Sign-Off Transfer</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: DISPATCHER COMMS / TWO-WAY RADIO SIMULATOR */}
      {/* ======================================================== */}
      {isRadioModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsRadioModalOpen(false)}
        >
          <div 
            className="bg-white border border-slate-200 rounded-3xl max-w-md w-full shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-slate-800 animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <h3 className="font-black text-sm text-slate-900">Two-Way Dispatcher Comms</h3>
                <span className="text-[10px] font-mono text-sky-700 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded font-bold">
                  Ch 4 (Trauma Hub)
                </span>
              </div>
              <button
                onClick={() => setIsRadioModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs overscroll-contain bg-slate-50">
              {radioMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.isParamedic ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] text-slate-400 font-mono mb-0.5">
                    {msg.sender} &bull; {msg.time}
                  </span>
                  <div
                    className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                      msg.isParamedic
                        ? 'bg-sky-600 text-white rounded-tr-none shadow-xs'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Radio Input */}
            <form onSubmit={handleSendRadioMessage} className="p-3 border-t border-slate-200 flex items-center gap-2 bg-white flex-shrink-0">
              <input
                type="text"
                value={newRadioText}
                onChange={(e) => setNewRadioText(e.target.value)}
                placeholder="Type dispatch transmission or radio message..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 5: SIMULATED GPS & ROUTE NAVIGATION */}
      {/* ======================================================== */}
      {isNavModalOpen && currentAssignment && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsNavModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-white flex-shrink-0">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-sky-600" />
                <h3 className="font-extrabold text-sm text-slate-900">Live GPS Corridor Navigation</h3>
              </div>
              <button onClick={() => setIsNavModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Map Canvas */}
            <div className="relative h-64 bg-slate-100 border-y border-slate-200 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#16A2AF_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Pickup Marker */}
              <div className="absolute left-1/4 top-1/3 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-rose-500 ring-4 ring-rose-500/30 animate-pulse" />
                <span className="text-[10px] font-bold text-slate-800 bg-white shadow-xs border border-slate-200 px-1.5 py-0.5 rounded mt-1">
                  Pickup Scene
                </span>
              </div>

              {/* Destination Marker */}
              <div className="absolute right-1/4 bottom-1/3 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-sky-600 ring-4 ring-sky-500/30" />
                <span className="text-[10px] font-bold text-slate-800 bg-white shadow-xs border border-slate-200 px-1.5 py-0.5 rounded mt-1 truncate max-w-[120px]">
                  {currentAssignment.destinationHospital.name}
                </span>
              </div>

              {/* Connecting Simulated Route line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="25%" y1="35%" x2="75%" y2="65%" stroke="#16A2AF" strokeWidth="3" strokeDasharray="6" className="animate-pulse" />
              </svg>

              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs p-3 rounded-2xl border border-slate-200 text-slate-800 text-xs flex justify-between items-center shadow-md">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Distance Remaining</span>
                  <span className="font-mono font-bold text-sky-700">{currentAssignment.distanceKm} km &bull; ~{currentAssignment.etaMinutes} mins</span>
                </div>
                <button
                  onClick={handleNotifyHospitalApproaching}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs"
                >
                  Send ETA Pre-Alert
                </button>
              </div>
            </div>

            <div className="p-4 space-y-2 text-xs">
              <p className="font-bold text-slate-900">Traffic Pre-emption Notice:</p>
              <p className="text-slate-600 leading-relaxed">
                Emergency Priority 1 transponder signal active. Traffic light priority granted at Sector 29 and Cyber City junction.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 6: DECLINE ASSIGNMENT REASON */}
      {/* ======================================================== */}
      {isDeclineModalOpen && selectedNotifForDecline && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsDeclineModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-sm w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm">Decline Assignment</h3>
                <p className="text-xs text-slate-500 font-mono">{selectedNotifForDecline.incidentId}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Decline Justification
              </label>
              <select
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              >
                <option value="Committed to active Level-1 resuscitation">Committed to active Level-1 resuscitation</option>
                <option value="Patient already onboard en-route to emergency hospital">Patient already onboard en-route to hospital</option>
                <option value="Critical equipment / oxygen replenishment required">Critical equipment / O2 replenishment required</option>
                <option value="Vehicle mechanical issue flagged">Vehicle mechanical issue flagged</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsDeclineModalOpen(false)}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-200 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeclineConfirm}
                className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
              >
                Confirm Decline
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
