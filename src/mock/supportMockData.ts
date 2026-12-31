import { SupportTicket, HelpArticle, SLAConfigItem, DemoSupportAgent } from '../types/support';

export const DEMO_SUPPORT_AGENTS: DemoSupportAgent[] = [
  {
    id: 'agent-1',
    name: 'Vikash Sen',
    role: 'Financial Operations & Billing Specialist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    activeTicketsCount: 3
  },
  {
    id: 'agent-2',
    name: 'Ananya Deshmukh',
    role: 'Clinical Verification & Provider Relations',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    activeTicketsCount: 2
  },
  {
    id: 'agent-3',
    name: 'Sameer Qureshi',
    role: 'DevOps & HL7/FHIR Integration Lead',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    activeTicketsCount: 4
  },
  {
    id: 'agent-4',
    name: 'Pooja Iyer',
    role: 'Patient Care & ABHA Consent Helpdesk',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120',
    activeTicketsCount: 2
  }
];

export const DEFAULT_SLA_CONFIGS: SLAConfigItem[] = [
  {
    priority: 'Urgent',
    targetMinutes: 60,
    label: '1 Hour Critical SLA',
    description: 'Double charges, payment gateway timeouts, acute clinical disputes, system outages.'
  },
  {
    priority: 'High',
    targetMinutes: 240,
    label: '4 Hours Priority SLA',
    description: 'Medical registration updates, e-Prescription sync delays, clinic branch operational issues.'
  },
  {
    priority: 'Medium',
    targetMinutes: 720,
    label: '12 Hours Standard SLA',
    description: 'Lab test catalog updates, invoice re-generation, profile badge updates.'
  },
  {
    priority: 'Low',
    targetMinutes: 1440,
    label: '24 Hours Routine SLA',
    description: 'General platform feedback, non-blocking feature requests, documentation clarifications.'
  }
];

export const INITIAL_HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'faq-1',
    title: 'How do automated refunds work for cancelled appointments?',
    category: 'Billing',
    targetRoles: ['patient', 'clinic'],
    summary: 'Instant reverse credit through UPI/Card gateway within 15-45 minutes of doctor cancellation.',
    content: 'When an appointment is cancelled by either the patient before 2 hours of the slot or by the doctor at any time, our payment gateway automatically flags the transaction. 100% of the consultation fee is routed directly back to the original source method (UPI, NetBanking, or Credit/Debit Card). A confirmation SMS and GST-compliant credit note is published to your Payments tab.',
    readTime: '2 min read',
    helpfulCount: 142
  },
  {
    id: 'faq-2',
    title: 'Linking your Ayushman Bharat Health Account (ABHA ID)',
    category: 'ABHA & Privacy',
    targetRoles: ['patient', 'doctor', 'clinic'],
    summary: 'Seamless digital consent, 14-digit ABHA validation, and ABDM locker synchronization.',
    content: 'Setu247 integrates natively with the National Health Authority ABDM gateway. You can generate a new 14-digit ABHA Number using Aadhaar OTP verification or link your existing ABHA address (e.g. arjun@abdm). Once linked, all digitally signed prescriptions and lab reports are automatically mirrored to your government health locker.',
    readTime: '3 min read',
    helpfulCount: 289
  },
  {
    id: 'faq-3',
    title: 'State Medical Council License Verification & Renewals',
    category: 'Clinic Operations',
    targetRoles: ['doctor', 'clinic'],
    summary: 'Submitting updated registration certificates, council endorsements, and specialty credentials.',
    content: 'Doctors and multi-specialty clinics can submit newly renewed registration certificates via the Credentials tab. Our Super Admin compliance team verifies the uploaded certificate against the National Medical Commission (NMC) public registry within 24 business hours. Verified badges are updated immediately across all search discovery filters.',
    readTime: '4 min read',
    helpfulCount: 96
  },
  {
    id: 'faq-4',
    title: 'Managing multi-branch clinic doctor schedules and consultation fees',
    category: 'Clinic Operations',
    targetRoles: ['clinic'],
    summary: 'Assign doctors across branches, set distinct working hours, and customize OPD fee tariffs.',
    content: 'Clinic administrators can assign doctors to one or multiple physical branch locations. In the Doctors directory, select "Assign Branches" to choose operating days and timing blocks per branch. You can also specify unique consultation fee tariffs for in-clinic OPD visits versus video teleconsultations.',
    readTime: '3 min read',
    helpfulCount: 118
  },
  {
    id: 'faq-5',
    title: 'Downloading digitally signed e-Prescriptions and Lab DICOM reports',
    category: 'Prescriptions',
    targetRoles: ['patient', 'doctor'],
    summary: 'Access tamper-proof PDF records with digital clinician signatures and QR code verification.',
    content: 'Every prescription generated during video consultations or clinic visits includes an embedded SHA-256 digital signature and QR verification code. Patients can view and download high-resolution PDF prescriptions directly from the Medical Records screen or forward them to partner pharmacies for doorstep delivery.',
    readTime: '2 min read',
    helpfulCount: 204
  },
  {
    id: 'faq-6',
    title: 'Resolving HL7 / FHIR webhook sync delays for Diagnostic Labs',
    category: 'Technical',
    targetRoles: ['clinic', 'doctor'],
    summary: 'Troubleshooting automated batch PDF upload timeouts and API endpoint retry policies.',
    content: 'If your automated laboratory LIS or imaging PACS connector encounters temporary network latency, the Setu247 integration broker triggers exponential backoff retries at 1, 5, and 15 minutes. Ensure port 443 allows egress to api.setu247.health and that HMAC payload signatures match your secret key.',
    readTime: '5 min read',
    helpfulCount: 64
  },
  {
    id: 'faq-7',
    title: 'Emergency CAD GPS Transponder & Green Corridor Pre-emption Protocol',
    category: 'Technical',
    targetRoles: ['ambulance', 'paramedic', 'patient'],
    summary: 'Troubleshooting vehicle telemetry packet loss, traffic signal prioritization, and hospital triage sync.',
    content: 'When an Advanced Life Support (ALS) or Basic Life Support (BLS) unit initiates code-red transit, onboard GPS telemetry packets stream at 5-second intervals via encrypted cellular broker. In case of junction packet drops, the local terminal falls back to dead-reckoning INS navigation and triggers local acoustic siren alerts while transmitting the final ETA directly to the designated trauma receiving team.',
    readTime: '3 min read',
    helpfulCount: 88
  },
  {
    id: 'faq-8',
    title: 'Central Blood Depot e-RaktKosh Sync & Cold-Chain IoT Thresholds',
    category: 'Clinic Operations',
    targetRoles: ['bloodbank', 'hospital', 'doctor', 'patient'],
    summary: 'Automated serological test verification, CDSCO Form 28C compliance, and cryogenic alert routing.',
    content: 'All blood components (PRBC, Platelets, FFP, and Cryoprecipitate) maintain real-time inventory synchronization with the National Blood Grid (e-RaktKosh). Wireless IoT temperature probes trigger multi-channel escalation (SMS + Automated IVR call) if flatbed platelet agitators deviate beyond 20°C-24°C or deep cryo-freezers exceed -18°C for more than 4 minutes.',
    readTime: '4 min read',
    helpfulCount: 112
  }
];

export const INITIAL_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: 'tick-301',
    ticketNumber: 'SETU-TK-8821',
    userName: 'Kavita Sundaram',
    userRole: 'patient',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    userEmail: 'kavita.s@example.com',
    userPhone: '+91 98450 11920',
    category: 'Billing & Refund',
    subject: 'Double charge on appointment reschedule (Apt #apt-101)',
    priority: 'Urgent',
    status: 'In Progress',
    assignedTo: 'Vikash Sen',
    assignedAgent: DEMO_SUPPORT_AGENTS[0],
    createdAt: '2026-10-25 09:20 AM',
    updatedAt: '2026-10-25 10:15 AM',
    slaRemainingMinutes: 25,
    slaTargetMinutes: 60,
    slaStatus: 'Approaching Breach',
    description: 'Rescheduled video consultation with Dr. Priya Sharma and my UPI account was debited twice (₹850 x 2) due to gateway network timeout.',
    linkedRecord: {
      type: 'Appointment',
      id: 'apt-101',
      summary: 'Dr. Priya Sharma • Video Telehealth Consultation • ₹850'
    },
    messages: [
      {
        id: 'msg-1',
        senderName: 'Kavita Sundaram',
        senderRole: 'patient',
        senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
        message: 'Hello, I was rescheduling my appointment #apt-101 this morning. The first transaction showed "Processing" and then failed, so I retried. Now both deductions of ₹850 appear in my HDFC bank statement. Please issue a refund for the duplicate transaction.',
        timestamp: '2026-10-25 09:20 AM'
      },
      {
        id: 'msg-2',
        senderName: 'Vikash Sen',
        senderRole: 'admin',
        senderAvatar: DEMO_SUPPORT_AGENTS[0].avatar,
        message: 'Hello Kavita, we apologize for the inconvenience. I have pulled the gateway logs for transaction ref #TXN-SETU-884920 and can confirm the duplicate authorization. Initiating reverse credit directly to your UPI ID.',
        timestamp: '2026-10-25 09:45 AM'
      },
      {
        id: 'msg-3',
        senderName: 'Vikash Sen (Super Admin Staff)',
        senderRole: 'admin',
        message: 'Gateway batch reconciliation verified. PayU RRN: 62991048201. Refund authorization code approved. Waiting for bank settlement confirmation within 4 hours.',
        timestamp: '2026-10-25 10:15 AM',
        isInternalNote: true
      }
    ],
    timeline: [
      {
        id: 'tl-1',
        action: 'Ticket Created',
        actor: 'Kavita Sundaram',
        timestamp: '2026-10-25 09:20 AM',
        details: 'Submitted under Billing & Refund via Patient App'
      },
      {
        id: 'tl-2',
        action: 'Assigned to Agent',
        actor: 'Super Admin Routing Engine',
        timestamp: '2026-10-25 09:22 AM',
        details: 'Assigned to Vikash Sen (FinOps Lead)'
      },
      {
        id: 'tl-3',
        action: 'Internal Audit Note Added',
        actor: 'Vikash Sen',
        timestamp: '2026-10-25 10:15 AM',
        details: 'Payment gateway RRN logged'
      }
    ]
  },
  {
    id: 'tick-302',
    ticketNumber: 'SETU-TK-8819',
    userName: 'Dr. Vikramaditya Rao',
    userRole: 'doctor',
    userAvatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=120',
    userEmail: 'dr.rao@apollo.org',
    userPhone: '+91 99160 44210',
    category: 'Provider Dispute',
    subject: 'Verification status update request for State Council Registration',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Ananya Deshmukh',
    assignedAgent: DEMO_SUPPORT_AGENTS[1],
    createdAt: '2026-10-25 11:15 AM',
    updatedAt: '2026-10-25 11:30 AM',
    slaRemainingMinutes: 190,
    slaTargetMinutes: 240,
    slaStatus: 'Within SLA',
    description: 'Submitted revised certificate from Karnataka Medical Council for license renewal endorsement. Profile badge is still showing Pending Verification.',
    linkedRecord: {
      type: 'Referral',
      id: 'DOC-KMC-9921',
      summary: 'KMC Reg #48291 • Senior Interventional Cardiologist'
    },
    messages: [
      {
        id: 'msg-201',
        senderName: 'Dr. Vikramaditya Rao',
        senderRole: 'doctor',
        senderAvatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=120',
        message: 'Dear Support Team, I uploaded my updated State Medical Council 5-year renewal certificate three days ago. Kindly expedite verification so my teleconsultation booking slots are visible to patients.',
        timestamp: '2026-10-25 11:15 AM'
      },
      {
        id: 'msg-202',
        senderName: 'Ananya Deshmukh (Compliance Officer)',
        senderRole: 'admin',
        message: 'KMC public ledger checked. Certificate serial #KMC-2026-8849 matches physician registration. Ready to endorse once secondary signature is confirmed with Dean office.',
        timestamp: '2026-10-25 11:30 AM',
        isInternalNote: true
      }
    ],
    timeline: [
      {
        id: 'tl-201',
        action: 'Ticket Created',
        actor: 'Dr. Vikramaditya Rao',
        timestamp: '2026-10-25 11:15 AM',
        details: 'Submitted via Doctor Portal'
      },
      {
        id: 'tl-202',
        action: 'Internal Audit Note Added',
        actor: 'Ananya Deshmukh',
        timestamp: '2026-10-25 11:30 AM',
        details: 'State council registry matched'
      }
    ]
  },
  {
    id: 'tick-303',
    ticketNumber: 'SETU-TK-8810',
    userName: 'Apollo Medical Center (Indiranagar Hub)',
    userRole: 'clinic',
    userAvatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120',
    userEmail: 'ops@apolloclinics.com',
    userPhone: '+91 80 2520 8800',
    clinicBranch: 'Indiranagar Main Branch',
    category: 'Technical',
    subject: 'Automated digital report sync webhook delay on high load',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Sameer Qureshi',
    assignedAgent: DEMO_SUPPORT_AGENTS[2],
    createdAt: '2026-10-25 08:30 AM',
    updatedAt: '2026-10-25 10:40 AM',
    slaRemainingMinutes: 480,
    slaTargetMinutes: 720,
    slaStatus: 'Within SLA',
    description: 'HL7 / FHIR connector reports intermittent 504 timeouts when uploading batch PDF lab results during peak morning hours (8 AM - 10 AM).',
    linkedRecord: {
      type: 'Invoice',
      id: 'INV-2026-8810',
      summary: 'Batch Diagnostic Integration • 140 Patient Reports'
    },
    messages: [
      {
        id: 'msg-301',
        senderName: 'Apollo Medical Center Admin',
        senderRole: 'clinic',
        senderAvatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120',
        message: 'Our LIS server experienced 12 dropped payloads today between 8:30 AM and 9:15 AM while streaming routine lipid profile and CBC results. Requesting review of the rate-limiting configuration.',
        timestamp: '2026-10-25 08:30 AM'
      },
      {
        id: 'msg-302',
        senderName: 'Sameer Qureshi',
        senderRole: 'admin',
        senderAvatar: DEMO_SUPPORT_AGENTS[2].avatar,
        message: 'Hi Apollo Ops Team, we reviewed the API traffic. The rate-limiting ceiling on your dedicated enterprise webhook pool was temporarily capped at 40 req/min. We have scaled your concurrency buffer to 120 req/min.',
        timestamp: '2026-10-25 10:20 AM'
      },
      {
        id: 'msg-303',
        senderName: 'Sameer Qureshi (DevOps Lead)',
        senderRole: 'admin',
        message: 'Node concurrency upgraded on Kubernetes cluster pod-fhir-gateway-03. Load test synthetic ping sent; latency decreased from 1.4s to 180ms.',
        timestamp: '2026-10-25 10:40 AM',
        isInternalNote: true
      }
    ],
    timeline: [
      {
        id: 'tl-301',
        action: 'Ticket Created',
        actor: 'Apollo Medical Center',
        timestamp: '2026-10-25 08:30 AM',
        details: 'Submitted via Clinic Management Portal'
      },
      {
        id: 'tl-302',
        action: 'Public Reply Sent',
        actor: 'Sameer Qureshi',
        timestamp: '2026-10-25 10:20 AM',
        details: 'Concurrency limit adjusted'
      }
    ]
  },
  {
    id: 'tick-304',
    ticketNumber: 'SETU-TK-8804',
    userName: 'Arjun Sharma',
    userRole: 'patient',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120',
    userEmail: 'arjun.sharma@example.com',
    userPhone: '+91 98765 43210',
    category: 'Prescription Issue',
    subject: 'e-Prescription missing digital signature stamp from Dr. Priya',
    priority: 'Normal' as any,
    status: 'Waiting for User',
    assignedTo: 'Pooja Iyer',
    assignedAgent: DEMO_SUPPORT_AGENTS[3],
    createdAt: '2026-10-24 03:00 PM',
    updatedAt: '2026-10-24 05:20 PM',
    slaRemainingMinutes: 620,
    slaTargetMinutes: 720,
    slaStatus: 'Within SLA',
    description: 'Pharmacy local counter in Indiranagar requested verification stamp on PDF prescription #RX-4482 for schedule-H medication.',
    linkedRecord: {
      type: 'Prescription',
      id: 'RX-4482',
      summary: 'Atorvastatin & Metformin • Dr. Priya Sharma'
    },
    messages: [
      {
        id: 'msg-401',
        senderName: 'Arjun Sharma',
        senderRole: 'patient',
        senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120',
        message: 'Hi, the local chemist in Indiranagar asked for a stamped verification QR code to dispense the Schedule-H medication from my teleconsultation yesterday.',
        timestamp: '2026-10-24 03:00 PM'
      },
      {
        id: 'msg-402',
        senderName: 'Pooja Iyer',
        senderRole: 'admin',
        senderAvatar: DEMO_SUPPORT_AGENTS[3].avatar,
        message: 'Hello Arjun, we have re-generated the prescription with the verified ABDM digital seal and cryptographic QR code. Could you please check your Medical Records tab to confirm it displays correctly on your phone?',
        timestamp: '2026-10-24 05:20 PM'
      }
    ],
    timeline: [
      {
        id: 'tl-401',
        action: 'Ticket Created',
        actor: 'Arjun Sharma',
        timestamp: '2026-10-24 03:00 PM',
        details: 'Submitted via Patient App'
      },
      {
        id: 'tl-402',
        action: 'Status Changed to Waiting for User',
        actor: 'Pooja Iyer',
        timestamp: '2026-10-24 05:20 PM',
        details: 'Awaiting patient confirmation of re-issued prescription'
      }
    ]
  },
  {
    id: 'tick-305',
    ticketNumber: 'SETU-TK-8790',
    userName: 'Fortis Heart & Vascular Institute',
    userRole: 'clinic',
    userAvatar: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=120',
    userEmail: 'admin@fortisheart.com',
    userPhone: '+91 11 4713 5000',
    clinicBranch: 'South Delhi Cardiac Wing',
    category: 'Billing & Refund',
    subject: 'Monthly TPA & Insurance claim reconciliation settlement report',
    priority: 'Low',
    status: 'Resolved',
    assignedTo: 'Vikash Sen',
    assignedAgent: DEMO_SUPPORT_AGENTS[0],
    createdAt: '2026-10-23 10:00 AM',
    updatedAt: '2026-10-24 02:30 PM',
    resolvedAt: '2026-10-24 02:30 PM',
    resolutionNote: 'Exported combined GST settlement report for September 2026 and reconciled ₹4,82,000 in TPA cashless claims.',
    slaRemainingMinutes: 0,
    slaTargetMinutes: 1440,
    slaStatus: 'Within SLA',
    description: 'Requesting verified consolidated statement for 18 cashless cardiovascular admissions settled through Star Health & HDFC ERGO.',
    messages: [
      {
        id: 'msg-501',
        senderName: 'Fortis Billing Desk',
        senderRole: 'clinic',
        senderAvatar: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=120',
        message: 'Please provide certified breakdown of platform TDS deductions and net payouts for September claims.',
        timestamp: '2026-10-23 10:00 AM'
      },
      {
        id: 'msg-502',
        senderName: 'Vikash Sen',
        senderRole: 'admin',
        senderAvatar: DEMO_SUPPORT_AGENTS[0].avatar,
        message: 'The certified reconciliation ledger and Form 16A summary has been generated and dispatched to your billing email.',
        timestamp: '2026-10-24 02:30 PM'
      }
    ],
    timeline: [
      {
        id: 'tl-501',
        action: 'Ticket Created',
        actor: 'Fortis Billing Desk',
        timestamp: '2026-10-23 10:00 AM',
        details: 'Submitted via Clinic Portal'
      },
      {
        id: 'tl-502',
        action: 'Ticket Resolved',
        actor: 'Vikash Sen',
        timestamp: '2026-10-24 02:30 PM',
        details: 'Resolution note recorded and closed'
      }
    ]
  },
  {
    id: 'tick-306',
    ticketNumber: 'SETU-TK-8785',
    userName: 'Apollo Multispecialty Hospital',
    userRole: 'hospital',
    userAvatar: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=120',
    userEmail: 'duty.officer@apollohospitals.org',
    userPhone: '+91 11 2692 5858',
    category: 'Technical',
    subject: 'ABDM Health Information Provider (HIP) consent webhook delay',
    priority: 'Urgent',
    status: 'In Progress',
    assignedTo: 'Sameer Qureshi',
    assignedAgent: DEMO_SUPPORT_AGENTS[2],
    createdAt: '2026-10-26 08:30 AM',
    updatedAt: '2026-10-26 09:15 AM',
    slaRemainingMinutes: 25,
    slaTargetMinutes: 60,
    slaStatus: 'Approaching Breach',
    description: 'Patient consent OTP verification taking over 12 seconds during morning emergency triage intake.',
    linkedRecord: {
      type: 'Referral',
      id: 'HOSP-DEL-101',
      summary: 'Emergency Room Triage • ABDM Gateway'
    },
    messages: [
      {
        id: 'msg-601',
        senderName: 'Apollo Duty Officer',
        senderRole: 'hospital',
        senderAvatar: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=120',
        message: 'High latency observed when requesting OTP for patient EHR unlocks under emergency triage. Need urgent broker routing check.',
        timestamp: '2026-10-26 08:30 AM'
      },
      {
        id: 'msg-602',
        senderName: 'Sameer Qureshi (DevOps Lead)',
        senderRole: 'admin',
        message: 'Investigating ABDM Sandbox / Production gateway route. Shifting traffic to secondary backup connector.',
        timestamp: '2026-10-26 09:15 AM',
        isInternalNote: true
      }
    ],
    timeline: [
      {
        id: 'tl-601',
        action: 'Ticket Created',
        actor: 'Apollo Duty Officer',
        timestamp: '2026-10-26 08:30 AM',
        details: 'Submitted via Hospital EHR Portal'
      }
    ]
  },
  {
    id: 'tick-307',
    ticketNumber: 'SETU-TK-8774',
    userName: 'MedPlus Express Pharmacy',
    userRole: 'pharmacy',
    userAvatar: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=120',
    userEmail: 'orders@medplus.in',
    userPhone: '+91 80 4123 9900',
    category: 'Prescription Issue',
    subject: 'Encrypted e-Prescription QR code scanner handshake failure',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Vikash Sen',
    assignedAgent: DEMO_SUPPORT_AGENTS[0],
    createdAt: '2026-10-26 10:00 AM',
    updatedAt: '2026-10-26 10:05 AM',
    slaRemainingMinutes: 195,
    slaTargetMinutes: 240,
    slaStatus: 'Within SLA',
    description: 'Prescription barcode reader throwing checksum validation mismatch on Schedule-H medicine dispense.',
    linkedRecord: {
      type: 'Prescription',
      id: 'RX-9921-MED',
      summary: 'Schedule-H Antibiotics & Cardiac Drugs'
    },
    messages: [
      {
        id: 'msg-701',
        senderName: 'MedPlus Dispensing Chemist',
        senderRole: 'pharmacy',
        senderAvatar: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=120',
        message: 'The POS barcode scanner fails to decode the cryptographic SHA-256 stamp for Rx-9921. Customer is waiting at checkout counter.',
        timestamp: '2026-10-26 10:00 AM'
      }
    ],
    timeline: [
      {
        id: 'tl-701',
        action: 'Ticket Created',
        actor: 'MedPlus Chemist',
        timestamp: '2026-10-26 10:00 AM',
        details: 'Submitted via Pharmacy Portal'
      }
    ]
  },
  {
    id: 'tick-308',
    ticketNumber: 'SETU-TK-8762',
    userName: 'Dr. Lal PathLabs Diagnostic Center',
    userRole: 'laboratory',
    userAvatar: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=120',
    userEmail: 'ops@lalpathlabs.com',
    userPhone: '+91 11 3988 5050',
    category: 'Booking & Schedule',
    subject: 'Phlebotomist home collection slot auto-routing radius issue',
    priority: 'Medium',
    status: 'Open',
    assignedTo: 'Pooja Iyer',
    assignedAgent: DEMO_SUPPORT_AGENTS[3],
    createdAt: '2026-10-26 09:40 AM',
    updatedAt: '2026-10-26 09:40 AM',
    slaRemainingMinutes: 680,
    slaTargetMinutes: 720,
    slaStatus: 'Within SLA',
    description: 'Home sample collection bookings for Sector 57 assigned to phlebotomist beyond certified operating radius.',
    linkedRecord: {
      type: 'Appointment',
      id: 'LAB-SCH-4029',
      summary: 'Comprehensive Lipid & HbA1c Panel Home Visit'
    },
    messages: [
      {
        id: 'msg-801',
        senderName: 'Lal PathLabs Operations',
        senderRole: 'laboratory',
        senderAvatar: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=120',
        message: 'Please reconfigure the dispatch geofence for Gurgaon East Hub so visits outside 10 km are flagged for regional centers.',
        timestamp: '2026-10-26 09:40 AM'
      }
    ],
    timeline: [
      {
        id: 'tl-801',
        action: 'Ticket Created',
        actor: 'Lal PathLabs Ops',
        timestamp: '2026-10-26 09:40 AM',
        details: 'Submitted via Laboratory Portal'
      }
    ]
  },
  {
    id: 'tick-309',
    ticketNumber: 'SETU-TK-8750',
    userName: 'Mahajan Imaging & Diagnostic Center',
    userRole: 'radiology',
    userAvatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120',
    userEmail: 'support@mahajanimaging.com',
    userPhone: '+91 11 4312 0000',
    category: 'Technical',
    subject: 'PACS cloud archive upload latency on multi-slice MRI DICOM series',
    priority: 'High',
    status: 'In Progress',
    assignedTo: 'Sameer Qureshi',
    assignedAgent: DEMO_SUPPORT_AGENTS[2],
    createdAt: '2026-10-26 07:15 AM',
    updatedAt: '2026-10-26 08:30 AM',
    slaRemainingMinutes: 110,
    slaTargetMinutes: 240,
    slaStatus: 'Within SLA',
    description: 'High-resolution DICOM archive upload taking 8+ minutes for 1.4 GB neuroimaging studies.',
    linkedRecord: {
      type: 'Referral',
      id: 'RAD-MRI-8841',
      summary: '3T Brain MRI Multi-Sequence DICOM'
    },
    messages: [
      {
        id: 'msg-901',
        senderName: 'Mahajan Imaging IT Lead',
        senderRole: 'radiology',
        senderAvatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120',
        message: 'DICOM transfer speed to cloud PACS has dropped below 15 Mbps during morning scan slots. Radiologists waiting on images.',
        timestamp: '2026-10-26 07:15 AM'
      }
    ],
    timeline: [
      {
        id: 'tl-901',
        action: 'Ticket Created',
        actor: 'Mahajan IT Lead',
        timestamp: '2026-10-26 07:15 AM',
        details: 'Submitted via Radiology Portal'
      }
    ]
  },
  {
    id: 'tick-310',
    ticketNumber: 'SETU-TK-8741',
    userName: 'City Emergency Ambulance Dispatch',
    userRole: 'ambulance',
    userAvatar: 'https://images.unsplash.com/photo-1587740896339-96a76170508d?auto=format&fit=crop&q=80&w=120',
    userEmail: 'dispatch@delhiems.org',
    userPhone: '+91 11 2338 1022',
    category: 'Technical',
    subject: 'Emergency CAD GPS transponder latency near AIIMS Flyover corridor',
    priority: 'Urgent',
    status: 'In Progress',
    assignedTo: 'Sameer Qureshi',
    assignedAgent: DEMO_SUPPORT_AGENTS[2],
    createdAt: '2026-10-26 11:20 AM',
    updatedAt: '2026-10-26 11:35 AM',
    slaRemainingMinutes: 15,
    slaTargetMinutes: 60,
    slaStatus: 'Approaching Breach',
    description: 'Real-time vehicle GPS ping delay causing traffic pre-emption signal lag on critical cardiac transit.',
    linkedRecord: {
      type: 'Appointment',
      id: 'AMB-CAD-4091',
      summary: 'ALS Vehicle #DL-1RX-4091 • Acute STEMI Transport'
    },
    messages: [
      {
        id: 'msg-1001',
        senderName: 'EMS Dispatch Controller',
        senderRole: 'ambulance',
        senderAvatar: 'https://images.unsplash.com/photo-1587740896339-96a76170508d?auto=format&fit=crop&q=80&w=120',
        message: 'Telemetry coordinates are skipping packets every 30 seconds. Traffic green corridor sync failing at AIIMS junction.',
        timestamp: '2026-10-26 11:20 AM'
      }
    ],
    timeline: [
      {
        id: 'tl-1001',
        action: 'Ticket Created',
        actor: 'EMS Dispatch Controller',
        timestamp: '2026-10-26 11:20 AM',
        details: 'Submitted via Ambulance Dispatcher Portal'
      }
    ]
  },
  {
    id: 'tick-311',
    ticketNumber: 'SETU-TK-8733',
    userName: 'Paramedic Tech Unit (ALS-04)',
    userRole: 'paramedic',
    userAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120',
    userEmail: 'paramedic.als04@delhiems.org',
    userPhone: '+91 99100 23411',
    category: 'Technical',
    subject: 'SBAR digital handover PDF synchronization to hospital receiving terminal',
    priority: 'High',
    status: 'Waiting for User',
    assignedTo: 'Ananya Deshmukh',
    assignedAgent: DEMO_SUPPORT_AGENTS[1],
    createdAt: '2026-10-26 10:15 AM',
    updatedAt: '2026-10-26 10:45 AM',
    slaRemainingMinutes: 210,
    slaTargetMinutes: 240,
    slaStatus: 'Within SLA',
    description: 'Mobile tablet ePCR sign-off screen requires supervisor OTP bypass when hospital underground bay lacks signal.',
    linkedRecord: {
      type: 'Referral',
      id: 'EPCR-CASE-8820',
      summary: 'Pre-Hospital Triage Record • En-Route Apollo Hospital'
    },
    messages: [
      {
        id: 'msg-1101',
        senderName: 'Ravi Kumar (Paramedic Lead)',
        senderRole: 'paramedic',
        senderAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120',
        message: 'Can we enable offline local caching for the final nurse signature in the ER bay? Sync can occur once connected to ER Wi-Fi.',
        timestamp: '2026-10-26 10:15 AM'
      }
    ],
    timeline: [
      {
        id: 'tl-1101',
        action: 'Ticket Created',
        actor: 'Ravi Kumar',
        timestamp: '2026-10-26 10:15 AM',
        details: 'Submitted via Paramedic Mobile Interface'
      }
    ]
  },
  {
    id: 'tick-312',
    ticketNumber: 'SETU-TK-8720',
    userName: 'Red Cross Regional Blood Transfusion Center',
    userRole: 'bloodbank',
    userAvatar: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=120',
    userEmail: 'bloodbank.delhi@redcross.org',
    userPhone: '+91 11 2371 6441',
    category: 'General Inquiry',
    subject: 'Cold-chain IoT refrigeration threshold alert policy calibration',
    priority: 'Medium',
    status: 'Resolved',
    assignedTo: 'Sameer Qureshi',
    assignedAgent: DEMO_SUPPORT_AGENTS[2],
    createdAt: '2026-10-25 02:00 PM',
    updatedAt: '2026-10-25 04:00 PM',
    resolvedAt: '2026-10-25 04:00 PM',
    resolutionNote: 'Telemetry hysteresis adjusted from ±0.5°C to ±0.2°C with automated SMS dispatch on deviation.',
    slaRemainingMinutes: 0,
    slaTargetMinutes: 720,
    slaStatus: 'Within SLA',
    description: 'Calibrated cryo-precipitate temperature sensors to trigger early warning SMS at 3.8°C.',
    linkedRecord: {
      type: 'Invoice',
      id: 'BB-REFRIG-09',
      summary: 'Cold Storage Unit #4 • 140 Units O-Negative'
    },
    messages: [
      {
        id: 'msg-1201',
        senderName: 'Red Cross Blood Bank In-Charge',
        senderRole: 'bloodbank',
        senderAvatar: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=120',
        message: 'Requesting threshold adjustment on IoT sensor unit 4 to avoid false alarms during routine restocking doors-open periods.',
        timestamp: '2026-10-25 02:00 PM'
      }
    ],
    timeline: [
      {
        id: 'tl-1201',
        action: 'Ticket Created',
        actor: 'Red Cross In-Charge',
        timestamp: '2026-10-25 02:00 PM',
        details: 'Submitted via Blood Bank Portal'
      },
      {
        id: 'tl-1202',
        action: 'Ticket Resolved',
        actor: 'Sameer Qureshi',
        timestamp: '2026-10-25 04:00 PM',
        details: 'Hysteresis policy updated and verified'
      }
    ]
  },
  {
    id: 'tick-313',
    ticketNumber: 'SETU-TK-8711',
    userName: 'Biomedical Equipment & Leasing Hub',
    userRole: 'equipment',
    userAvatar: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=120',
    userEmail: 'support@biomedequipment.in',
    userPhone: '+91 80 4912 3344',
    category: 'Provider Dispute',
    subject: 'ICU Ventilator Lease downtime credit reconciliation for Fortis Ward',
    priority: 'Low',
    status: 'Open',
    assignedTo: 'Vikash Sen',
    assignedAgent: DEMO_SUPPORT_AGENTS[0],
    createdAt: '2026-10-26 09:10 AM',
    updatedAt: '2026-10-26 09:10 AM',
    slaRemainingMinutes: 1390,
    slaTargetMinutes: 1440,
    slaStatus: 'Within SLA',
    description: 'Reviewing 6-hour scheduled calibration downtime credit adjustment on monthly equipment lease invoice.',
    linkedRecord: {
      type: 'Invoice',
      id: 'EQ-LEASE-2026-88',
      summary: '4x Hamilton C6 Ventilators • Fortis ICU'
    },
    messages: [
      {
        id: 'msg-1301',
        senderName: 'Biomedical Fleet Manager',
        senderRole: 'equipment',
        senderAvatar: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=120',
        message: 'Please apply the 6-hour preventative maintenance rebate credit to Fortis hospital billing summary.',
        timestamp: '2026-10-26 09:10 AM'
      }
    ],
    timeline: [
      {
        id: 'tl-1301',
        action: 'Ticket Created',
        actor: 'Biomedical Fleet Manager',
        timestamp: '2026-10-26 09:10 AM',
        details: 'Submitted via Equipment Hub Portal'
      }
    ]
  }
];

export const MOCK_SUPPORT_TICKETS: SupportTicket[] = INITIAL_SUPPORT_TICKETS;
