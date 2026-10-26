import React, { useState, useMemo } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  LifeBuoy,
  Headphones,
  User,
  Stethoscope,
  Building,
  Building2,
  Pill,
  FlaskConical,
  Scan,
  Siren,
  HeartPulse,
  Droplet,
  HeartHandshake,
  ShieldAlert,
  Search,
  Filter,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Send,
  Lock,
  Plus,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  FileText,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
  Layers,
  ShieldCheck,
  Eye,
  BookOpen,
  ThumbsUp,
  MessageSquare,
  HelpCircle,
  Download,
  Calendar,
  DollarSign,
  Activity,
  UserCheck
} from 'lucide-react';
import {
  SupportTicket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  RequesterRole,
  DemoSupportAgent,
  HelpArticle
} from '../../types/support';
import { UserRole } from '../../types';
import {
  DEMO_SUPPORT_AGENTS,
  DEFAULT_SLA_CONFIGS,
  INITIAL_HELP_ARTICLES
} from '../../mock/supportMockData';

// Interface Section Keys
type SupportSectionId =
  | 'all'
  | 'patient'
  | 'doctor'
  | 'clinic'
  | 'hospital'
  | 'pharmacy'
  | 'laboratory'
  | 'radiology'
  | 'ambulance'
  | 'paramedic'
  | 'bloodbank'
  | 'equipment'
  | 'admin'
  | 'sla-policy'
  | 'knowledge-base';

interface InterfaceSectionConfig {
  id: SupportSectionId;
  name: string;
  shortLabel: string;
  icon: React.ElementType;
  description: string;
  scopeSummary: string;
  defaultRole?: RequesterRole;
  badgeCountRole?: RequesterRole;
}

const INTERFACE_SECTIONS: InterfaceSectionConfig[] = [
  {
    id: 'all',
    name: 'All Unified Tickets',
    shortLabel: 'All Tickets',
    icon: Layers,
    description: 'Omnichannel cross-ecosystem helpdesk queue with live SLA monitoring',
    scopeSummary: 'Unified view across all 11 healthcare portals and administrative hubs.'
  },
  {
    id: 'patient',
    name: 'Patient & Citizen App',
    shortLabel: 'Citizen App',
    icon: User,
    description: 'ABHA accounts, telehealth bookings, medicines, diagnostic appointments & refunds',
    scopeSummary: 'End-user patient care requests, consultation slot rescheduling, e-Rx delivery issues.',
    defaultRole: 'patient',
    badgeCountRole: 'patient'
  },
  {
    id: 'doctor',
    name: 'Doctor Telehealth Portal',
    shortLabel: 'Doctor Portal',
    icon: Stethoscope,
    description: 'Teleconsultation video/audio, digital Rx signing, consultation payouts & NMC license audit',
    scopeSummary: 'Physician credential verification, wallet earnings reconciliation, teleconsultation audio/video support.',
    defaultRole: 'doctor',
    badgeCountRole: 'doctor'
  },
  {
    id: 'clinic',
    name: 'Multi-Branch Clinic Portal',
    shortLabel: 'Clinic Portal',
    icon: Building,
    description: 'Branch coordination, doctor slot management, clinic billing & partner referrals',
    scopeSummary: 'Multi-center roster assignments, clinic OPD tariff configuration, institutional billing.',
    defaultRole: 'clinic',
    badgeCountRole: 'clinic'
  },
  {
    id: 'hospital',
    name: 'Hospital EHR & ABDM Gateway',
    shortLabel: 'Hospital EHR',
    icon: Building2,
    description: 'ABDM HIP/HIU consent verify, OTP dispatch, inpatient admissions & HL7/FHIR sync',
    scopeSummary: 'Hospital ward EHR unlocks, emergency triage consent bypass, NABH audit logs.',
    defaultRole: 'hospital',
    badgeCountRole: 'hospital'
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy & Drug Dispensing',
    shortLabel: 'Pharmacy',
    icon: Pill,
    description: 'e-Prescription barcode scanning, inventory sync, rider delivery tracking & Schedule-H/X audits',
    scopeSummary: 'Prescription cryptographic verification, pharmaceutical stock sync, door-step delivery routing.',
    defaultRole: 'pharmacy',
    badgeCountRole: 'pharmacy'
  },
  {
    id: 'laboratory',
    name: 'Clinical Pathology Laboratory',
    shortLabel: 'Laboratory',
    icon: FlaskConical,
    description: 'Phlebotomist doorstep sample collection, test panel catalog & NABL report uploads',
    scopeSummary: 'Home sample collection logistics, automated LIS webhook payload validation, report dispatch.',
    defaultRole: 'laboratory',
    badgeCountRole: 'laboratory'
  },
  {
    id: 'radiology',
    name: 'Radiology & Diagnostic Imaging',
    shortLabel: 'Diagnostic/Imaging',
    icon: Scan,
    description: 'Cloud PACS archive uploads, multi-slice DICOM studies & scan appointment slots',
    scopeSummary: 'Large volume DICOM imaging study sync, radiologist reporting queue latency, scan scheduling.',
    defaultRole: 'radiology',
    badgeCountRole: 'radiology'
  },
  {
    id: 'ambulance',
    name: 'Emergency Ambulance CAD',
    shortLabel: 'Ambulance CAD',
    icon: Siren,
    description: 'Live SOS dispatch, GPS transponder corridors, traffic pre-emption & dispatch audio',
    scopeSummary: 'Computer-Aided Dispatch telemetry, real-time GPS tracking, emergency vehicle requisition.',
    defaultRole: 'ambulance',
    badgeCountRole: 'ambulance'
  },
  {
    id: 'paramedic',
    name: 'Paramedic Mobile ALS Tablet',
    shortLabel: 'Paramedic ALS',
    icon: HeartPulse,
    description: 'ePCR digital transfer, Section 33 triage access, SBAR handover & pre-hospital care logs',
    scopeSummary: 'En-route vital sign telemetry sync, emergency SBAR digital transfer to receiving ER.',
    defaultRole: 'paramedic',
    badgeCountRole: 'paramedic'
  },
  {
    id: 'bloodbank',
    name: 'Blood Bank Transfusion Center',
    shortLabel: 'Blood Bank',
    icon: Droplet,
    description: 'Cold-chain IoT refrigeration threshold alerts, donor registry & emergency cross-match units',
    scopeSummary: 'Blood component unit availability, IoT temperature sensor alerts, cross-matching emergency courier.',
    defaultRole: 'bloodbank',
    badgeCountRole: 'bloodbank'
  },
  {
    id: 'equipment',
    name: 'Medical Equipment & Device Hub',
    shortLabel: 'Equipment Hub',
    icon: HeartHandshake,
    description: 'Biomedical device leasing, IoT sensor calibration, ICU ventilator maintenance & downtime credits',
    scopeSummary: 'Hospital equipment uptime guarantees, preventative maintenance logs, lease tariff billing.',
    defaultRole: 'equipment',
    badgeCountRole: 'equipment'
  },
  {
    id: 'admin',
    name: 'Super Admin & Governance Operations',
    shortLabel: 'Super Admin',
    icon: ShieldAlert,
    description: 'Payment gateway reconciliation, 15% platform commission audits, doctor licensing & system logs',
    scopeSummary: 'Ecosystem governance disputes, automated payout webhooks, platform configuration audit trail.',
    defaultRole: 'admin',
    badgeCountRole: 'admin'
  },
  {
    id: 'sla-policy',
    name: 'SLA Policy & Escalation Matrix',
    shortLabel: 'SLA Policies',
    icon: Clock,
    description: 'Target response minute targets, automated escalation rules & breach alerts',
    scopeSummary: 'Configurable operational SLA policy targets for Urgent, High, Medium, and Low tiers.'
  },
  {
    id: 'knowledge-base',
    name: 'Ecosystem Knowledge Base & FAQs',
    shortLabel: 'Knowledge Base',
    icon: BookOpen,
    description: 'Operational guides, ABDM consent standards, API webhooks & billing FAQs',
    scopeSummary: 'Public and partner documentation articles across every healthcare portal.'
  }
];

export const DedicatedSupportPortal: React.FC = () => {
  const {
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
    showToast,
    setRole
  } = usePlatform();

  // Active Section State (matches Doctor Portal navigation)
  const [activeSection, setActiveSection] = useState<SupportSectionId>('all');

  // Multi-Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedAgent, setSelectedAgent] = useState<string>('All');

  // Modals & Drawers
  const [selectedTicketForDrawer, setSelectedTicketForDrawer] = useState<SupportTicket | null>(null);
  const [isNewTicketModalOpen, setIsNewTicketModalOpen] = useState(false);
  const [isSlaConfigModalOpen, setIsSlaConfigModalOpen] = useState(false);

  // New Ticket Form State
  const [newTicketRole, setNewTicketRole] = useState<RequesterRole>('patient');
  const [newTicketName, setNewTicketName] = useState('');
  const [newTicketEmail, setNewTicketEmail] = useState('');
  const [newTicketPhone, setNewTicketPhone] = useState('');
  const [newTicketCategory, setNewTicketCategory] = useState<TicketCategory>('Technical');
  const [newTicketPriority, setNewTicketPriority] = useState<TicketPriority>('Medium');
  const [newTicketSubject, setNewTicketSubject] = useState('');
  const [newTicketDescription, setNewTicketDescription] = useState('');
  const [newTicketLinkedId, setNewTicketLinkedId] = useState('');

  // Triage Drawer Composer State
  const [composerTab, setComposerTab] = useState<'public' | 'internal'>('public');
  const [replyMessage, setReplyMessage] = useState('');
  const [internalNoteText, setInternalNoteText] = useState('');

  // Knowledge Base State
  const [faqSearch, setFaqSearch] = useState('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');
  const [votedArticles, setVotedArticles] = useState<Record<string, boolean>>({});

  // Current active section configuration
  const currentSectionConfig = INTERFACE_SECTIONS.find(s => s.id === activeSection) || INTERFACE_SECTIONS[0];

  // Filtered tickets based on section, search, and filters
  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      // Section role filter
      if (currentSectionConfig.defaultRole && t.userRole !== currentSectionConfig.defaultRole) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          t.ticketNumber.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.userName.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          (t.userPhone && t.userPhone.includes(q)) ||
          (t.linkedRecord && t.linkedRecord.id.toLowerCase().includes(q)) ||
          (t.description && t.description.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && t.category !== selectedCategory) {
        return false;
      }

      // Priority filter
      if (selectedPriority !== 'All' && t.priority !== selectedPriority) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'All' && t.status !== selectedStatus) {
        return false;
      }

      // Agent filter
      if (selectedAgent !== 'All' && t.assignedTo !== selectedAgent) {
        return false;
      }

      return true;
    });
  }, [tickets, activeSection, searchQuery, selectedCategory, selectedPriority, selectedStatus, selectedAgent, currentSectionConfig]);

  // Section KPI Statistics
  const sectionStats = useMemo(() => {
    const relevantTickets = currentSectionConfig.defaultRole
      ? tickets.filter(t => t.userRole === currentSectionConfig.defaultRole)
      : tickets;

    const total = relevantTickets.length;
    const openCount = relevantTickets.filter(t => t.status === 'Open').length;
    const inProgressCount = relevantTickets.filter(t => t.status === 'In Progress').length;
    const urgentCount = relevantTickets.filter(t => t.priority === 'Urgent' && t.status !== 'Resolved' && t.status !== 'Closed').length;
    const waitingUserCount = relevantTickets.filter(t => t.status === 'Waiting for User').length;
    const resolvedCount = relevantTickets.filter(t => t.status === 'Resolved' || t.status === 'Closed').length;
    const breachedCount = relevantTickets.filter(t => t.slaStatus === 'Breached' || (t.slaRemainingMinutes <= 0 && t.status !== 'Resolved' && t.status !== 'Closed')).length;

    return {
      total,
      openCount,
      inProgressCount,
      urgentCount,
      waitingUserCount,
      resolvedCount,
      breachedCount
    };
  }, [tickets, currentSectionConfig]);

  // Count tickets per section for sidebar badges
  const getBadgeCountForSection = (section: InterfaceSectionConfig): number | null => {
    if (section.id === 'all') {
      const activeCount = tickets.filter(t => t.status !== 'Resolved' && t.status !== 'Closed').length;
      return activeCount > 0 ? activeCount : null;
    }
    if (section.badgeCountRole) {
      const activeCount = tickets.filter(t => t.userRole === section.badgeCountRole && t.status !== 'Resolved' && t.status !== 'Closed').length;
      return activeCount > 0 ? activeCount : null;
    }
    return null;
  };

  // Open "Raise Ticket" modal pre-configured for current section
  const handleOpenRaiseTicketModal = () => {
    if (currentSectionConfig.defaultRole) {
      setNewTicketRole(currentSectionConfig.defaultRole);
    } else {
      setNewTicketRole('patient');
    }
    setNewTicketName('');
    setNewTicketEmail('');
    setNewTicketPhone('');
    setNewTicketSubject('');
    setNewTicketDescription('');
    setNewTicketLinkedId('');
    setIsNewTicketModalOpen(true);
  };

  // Submit new ticket
  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketName.trim() || !newTicketSubject.trim() || !newTicketDescription.trim()) {
      showToast('warning', 'Missing Details', 'Please complete all required fields.');
      return;
    }

    createTicket({
      userName: newTicketName.trim(),
      userRole: newTicketRole,
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120',
      userEmail: newTicketEmail.trim() || undefined,
      userPhone: newTicketPhone.trim() || undefined,
      category: newTicketCategory,
      subject: newTicketSubject.trim(),
      priority: newTicketPriority,
      status: 'Open',
      assignedTo: 'Unassigned',
      description: newTicketDescription.trim(),
      linkedRecord: newTicketLinkedId.trim() ? {
        type: 'Referral',
        id: newTicketLinkedId.trim(),
        summary: `Linked to ${newTicketRole.toUpperCase()} Record`
      } : undefined,
      initialMessage: newTicketDescription.trim()
    });

    setIsNewTicketModalOpen(false);
  };

  // Handle Send Public Reply in Drawer
  const handleSendPublicReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketForDrawer || !replyMessage.trim()) return;

    replyToTicket(
      selectedTicketForDrawer.id,
      replyMessage.trim(),
      'Senior Helpdesk Specialist',
      'agent',
      false
    );

    setReplyMessage('');

    // Keep drawer in sync with updated ticket
    const updated = tickets.find(t => t.id === selectedTicketForDrawer.id);
    if (updated) {
      setSelectedTicketForDrawer({ ...updated });
    }
  };

  // Handle Send Internal Note in Drawer
  const handleSendInternalNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketForDrawer || !internalNoteText.trim()) return;

    addInternalNote(
      selectedTicketForDrawer.id,
      internalNoteText.trim(),
      'Staff Lead (Internal Operations)'
    );

    setInternalNoteText('');

    const updated = tickets.find(t => t.id === selectedTicketForDrawer.id);
    if (updated) {
      setSelectedTicketForDrawer({ ...updated });
    }
  };

  // Format SLA Display Badge
  const renderSlaBadge = (ticket: SupportTicket) => {
    if (ticket.status === 'Resolved' || ticket.status === 'Closed') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>SLA Met</span>
        </span>
      );
    }

    if (ticket.slaRemainingMinutes <= 0 || ticket.slaStatus === 'Breached') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 animate-pulse">
          <AlertTriangle className="w-3 h-3 text-rose-600" />
          <span>Breached ({Math.abs(ticket.slaRemainingMinutes)}m ago)</span>
        </span>
      );
    }

    if (ticket.slaRemainingMinutes <= 30 || ticket.slaStatus === 'Approaching Breach') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
          <Clock className="w-3 h-3 text-amber-600 animate-spin" style={{ animationDuration: '4s' }} />
          <span>{ticket.slaRemainingMinutes}m Left (Urgent)</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
        <Clock className="w-3 h-3 text-sky-600" />
        <span>{ticket.slaRemainingMinutes}m Remaining</span>
      </span>
    );
  };

  // Priority Pill
  const renderPriorityPill = (priority: TicketPriority) => {
    switch (priority) {
      case 'Urgent':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 uppercase">Urgent (1h)</span>;
      case 'High':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 uppercase">High (4h)</span>;
      case 'Medium':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 uppercase">Medium (12h)</span>;
      case 'Low':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200 uppercase">Low (24h)</span>;
      default:
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">{priority}</span>;
    }
  };

  // Status Pill
  const renderStatusPill = (status: TicketStatus) => {
    switch (status) {
      case 'Open':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">Open Queue</span>;
      case 'In Progress':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">In Progress</span>;
      case 'Waiting for User':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Waiting for User</span>;
      case 'Resolved':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Resolved</span>;
      case 'Closed':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">Closed</span>;
    }
  };

  // Role Pill
  const renderRolePill = (role: RequesterRole) => {
    const section = INTERFACE_SECTIONS.find(s => s.defaultRole === role);
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 uppercase tracking-wide">
        {section?.shortLabel || role}
      </span>
    );
  };

  // Active section icon component
  const ActiveIcon = currentSectionConfig.icon;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 flex flex-col md:flex-row w-full font-sans text-slate-800">

      {/* ======================================================== */}
      {/* SIDEBAR NAVIGATION - MATCHING DOCTOR PORTAL PALETTE & UI */}
      {/* ======================================================== */}
      <aside className="w-full md:w-72 md:min-w-[280px] md:max-w-[290px] bg-white border-b md:border-b-0 md:border-r border-slate-200/90 p-3 sm:p-5 flex flex-col justify-between flex-shrink-0 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:overflow-y-auto">
        <div className="space-y-3 sm:space-y-5">

          {/* Dedicated Support Officer Card (Matches Doctor Info Card) */}
          <div className="p-3 sm:p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-sky-600" />
                <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wider">
                  Support Command Center
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="SLA Engine Active" />
            </div>
            <div className="flex items-center gap-3 mt-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center font-bold text-sm shadow-xs flex-shrink-0">
                <LifeBuoy className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-bold text-slate-900 truncate">Prancura Support Desk</h3>
                <p className="text-[11px] text-sky-700 font-semibold truncate">Omnichannel Helpdesk & SLA</p>
                <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>All 11 Portals Monitored</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Navigation Header */}
          <div className="px-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Interface Support Sections
            </span>
          </div>

          {/* Interface Section Nav Buttons - Swipeable on mobile, vertical on desktop */}
          <nav className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar py-1 md:py-0 md:space-y-1">
            {INTERFACE_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.id;
              const badgeCount = getBadgeCountForSection(sec);

              return (
                <button
                  key={sec.id}
                  id={`support-nav-${sec.id}`}
                  onClick={() => setActiveSection(sec.id)}
                  className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-xs font-bold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50 md:bg-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{sec.name}</span>
                  </div>

                  {badgeCount !== null && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ml-1 flex-shrink-0 ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-sky-50 text-sky-700 border border-sky-200'
                      }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Controls */}
        <div className="pt-3 mt-4 border-t border-slate-100 hidden md:block space-y-2">
          <button
            onClick={() => setIsSlaConfigModalOpen(true)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-sky-50 hover:text-sky-700 border border-slate-200 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-600" />
              <span>SLA Target Policies</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* MAIN CONTENT AREA - MATCHING DOCTOR PORTAL STRUCTURE */}
      {/* ======================================================== */}
      <main className="flex-1 p-3.5 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 overflow-y-auto max-w-[1600px] w-full">

        {/* 1. Header Banner Card */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center shadow-xs flex-shrink-0">
              <ActiveIcon className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {currentSectionConfig.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 uppercase">
                  Dedicated Helpdesk
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                {currentSectionConfig.description}
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
            <button
              onClick={handleOpenRaiseTicketModal}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Raise Ticket</span>
            </button>

            {currentSectionConfig.defaultRole && (
              <button
                onClick={() => setRole(currentSectionConfig.defaultRole as UserRole)}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-all cursor-pointer"
                title={`Open the actual ${currentSectionConfig.name}`}
              >
                <span>Launch Live Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </button>
            )}
          </div>
        </div>

        {/* 2. VIEW: SLA POLICY VIEW (IF SELECTED) */}
        {activeSection === 'sla-policy' ? (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Configured Operational SLA Policies</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Target resolution and first response times across all clinical, technical, and billing inquiries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {slaConfigs.map((config) => (
                <div key={config.priority} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      {renderPriorityPill(config.priority)}
                      <span>{config.label}</span>
                    </span>
                    <span className="text-sm font-black font-mono text-sky-700">{config.targetMinutes} Mins</span>
                  </div>
                  <p className="text-xs text-slate-600">{config.description}</p>
                  <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-[11px] text-slate-500">
                    <span>Automated Escalation: Enabled</span>
                    <button
                      onClick={() => setIsSlaConfigModalOpen(true)}
                      className="text-sky-600 font-bold hover:underline cursor-pointer"
                    >
                      Adjust Policy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeSection === 'knowledge-base' ? (
          /* 3. VIEW: KNOWLEDGE BASE VIEW (IF SELECTED) */
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Ecosystem Knowledge Base & Guides</h2>
                <p className="text-xs text-slate-500">Standard operating procedures, ABDM standards & troubleshooting</p>
              </div>

              {/* Search FAQ */}
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Search articles & FAQs..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div className="space-y-3">
              {INITIAL_HELP_ARTICLES.filter(a =>
                !faqSearch.trim() ||
                a.title.toLowerCase().includes(faqSearch.toLowerCase()) ||
                a.content.toLowerCase().includes(faqSearch.toLowerCase())
              ).map((article) => {
                const isExpanded = expandedFaqId === article.id;
                const hasVoted = votedArticles[article.id];

                return (
                  <div
                    key={article.id}
                    className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-white hover:border-slate-300"
                  >
                    <button
                      onClick={() => setExpandedFaqId(isExpanded ? null : article.id)}
                      className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 pr-2">
                        <span className="p-2 rounded-xl bg-sky-50 text-sky-700">
                          <BookOpen className="w-4 h-4" />
                        </span>
                        <div>
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900">{article.title}</h4>
                          <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                            <span className="font-semibold text-sky-700">{article.category}</span>
                            <span>&bull;</span>
                            <span>{article.readTime}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 border-t border-slate-100 bg-slate-50/50 space-y-4 text-xs animate-in fade-in">
                        <p className="text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                          {article.content}
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                          <span>Helpful to {article.helpfulCount + (hasVoted ? 1 : 0)} people</span>
                          <button
                            onClick={() => {
                              setVotedArticles({ ...votedArticles, [article.id]: true });
                              showToast('success', 'Feedback Recorded', 'Thank you for rating this guide.');
                            }}
                            disabled={hasVoted}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border font-bold transition-colors cursor-pointer ${
                              hasVoted
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>{hasVoted ? 'Helpful!' : 'Was this helpful?'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* 4. DEFAULT VIEW: SECTION METRICS + TICKETS TABLE */
          <>
            {/* KPI Metric Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Section</span>
                <p className="text-2xl font-black text-slate-900">{sectionStats.total}</p>
                <span className="text-[10px] text-slate-400">All registered tickets</span>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider block">Open Triage</span>
                <p className="text-2xl font-black text-sky-600">{sectionStats.openCount}</p>
                <span className="text-[10px] text-slate-400">Pending intake</span>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block">In Progress</span>
                <p className="text-2xl font-black text-indigo-600">{sectionStats.inProgressCount}</p>
                <span className="text-[10px] text-slate-400">Assigned & working</span>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block">Urgent (1h)</span>
                <p className="text-2xl font-black text-rose-600">{sectionStats.urgentCount}</p>
                <span className="text-[10px] text-slate-400">Critical priority</span>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">Waiting User</span>
                <p className="text-2xl font-black text-amber-600">{sectionStats.waitingUserCount}</p>
                <span className="text-[10px] text-slate-400">Awaiting requester info</span>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">Resolved</span>
                <p className="text-2xl font-black text-emerald-600">{sectionStats.resolvedCount}</p>
                <span className="text-[10px] text-slate-400">Closed satisfactorily</span>
              </div>

            </div>

            {/* Multi-Filter Search Toolbar */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-card space-y-3">
              <div className="flex flex-col md:flex-row gap-3">
                
                {/* Search Bar */}
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by ticket #, requester, subject, phone, linked record..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 bg-slate-50/50"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-2 flex-wrap">
                  
                  {/* Category Filter */}
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 outline-none"
                  >
                    <option value="All">All Categories</option>
                    <option value="Booking & Schedule">Booking & Schedule</option>
                    <option value="Billing & Refund">Billing & Refund</option>
                    <option value="Prescription Issue">Prescription Issue</option>
                    <option value="Provider Dispute">Provider Dispute</option>
                    <option value="Technical">Technical</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>

                  {/* Priority Filter */}
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 outline-none"
                  >
                    <option value="All">All Priorities</option>
                    <option value="Urgent">Urgent (1h)</option>
                    <option value="High">High (4h)</option>
                    <option value="Medium">Medium (12h)</option>
                    <option value="Low">Low (24h)</option>
                  </select>

                  {/* Status Filter */}
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 outline-none"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Waiting for User">Waiting for User</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>

                  {/* Reset Filters */}
                  {(selectedCategory !== 'All' || selectedPriority !== 'All' || selectedStatus !== 'All' || searchQuery) && (
                    <button
                      onClick={() => {
                        setSelectedCategory('All');
                        setSelectedPriority('All');
                        setSelectedStatus('All');
                        setSearchQuery('');
                      }}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  )}

                </div>
              </div>
            </div>

            {/* Interactive Ticket Table & Feed */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                    Active Support Queue ({filteredTickets.length})
                  </h3>
                  <p className="text-xs text-slate-500">Live operational tickets under {currentSectionConfig.name}</p>
                </div>

                <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                  Target SLA: Active
                </span>
              </div>

              {filteredTickets.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800">No Tickets in this Queue</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    All support inquiries for this interface section have been addressed. Click "Raise Ticket" to submit a new inquiry.
                  </p>
                  <button
                    onClick={handleOpenRaiseTicketModal}
                    className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs shadow-xs hover:bg-sky-700 cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Raise Ticket</span>
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Ticket</th>
                        <th className="py-3 px-4">Requester / Role</th>
                        <th className="py-3 px-4">Category &amp; Subject</th>
                        <th className="py-3 px-4">Priority</th>
                        <th className="py-3 px-4">SLA Telemetry</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Assigned Agent</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredTickets.map((ticket) => (
                        <tr
                          key={ticket.id}
                          className="hover:bg-sky-50/30 transition-colors group cursor-pointer"
                          onClick={() => setSelectedTicketForDrawer(ticket)}
                        >
                          {/* Ticket Number */}
                          <td className="py-3.5 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                            <span className="hover:underline text-sky-700">{ticket.ticketNumber}</span>
                            <span className="block text-[10px] text-slate-400 font-normal font-sans">{ticket.createdAt}</span>
                          </td>

                          {/* Requester Details */}
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={ticket.userAvatar}
                                alt={ticket.userName}
                                className="w-8 h-8 rounded-full object-cover border border-slate-200 flex-shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-slate-900 truncate max-w-[150px]">{ticket.userName}</p>
                                <div className="mt-0.5">
                                  {renderRolePill(ticket.userRole)}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Subject & Category */}
                          <td className="py-3.5 px-4 max-w-xs">
                            <span className="inline-block text-[10px] font-bold text-slate-500 mb-0.5">
                              {ticket.category}
                            </span>
                            <p className="font-semibold text-slate-900 line-clamp-1 group-hover:text-sky-700">
                              {ticket.subject}
                            </p>
                            {ticket.linkedRecord && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 font-mono mt-0.5">
                                <FileText className="w-2.5 h-2.5" />
                                {ticket.linkedRecord.id}
                              </span>
                            )}
                          </td>

                          {/* Priority */}
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {renderPriorityPill(ticket.priority)}
                          </td>

                          {/* SLA Telemetry */}
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {renderSlaBadge(ticket)}
                          </td>

                          {/* Status */}
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {renderStatusPill(ticket.status)}
                          </td>

                          {/* Assigned Agent */}
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-1.5 text-slate-700">
                              <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                              <span className="font-medium">{ticket.assignedTo}</span>
                            </div>
                          </td>

                          {/* Action */}
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTicketForDrawer(ticket);
                              }}
                              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1"
                            >
                              <span>Manage</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

      </main>

      {/* ======================================================== */}
      {/* TICKET TRIAGE & CONVERSATION DRAWER / MODAL */}
      {/* ======================================================== */}
      {selectedTicketForDrawer && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setSelectedTicketForDrawer(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95 text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-start justify-between bg-white flex-shrink-0">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <LifeBuoy className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-sky-700 text-sm">
                      {selectedTicketForDrawer.ticketNumber}
                    </span>
                    {renderRolePill(selectedTicketForDrawer.userRole)}
                    {renderPriorityPill(selectedTicketForDrawer.priority)}
                    {renderStatusPill(selectedTicketForDrawer.status)}
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                    {selectedTicketForDrawer.subject}
                  </h2>
                </div>
              </div>

              <button
                onClick={() => setSelectedTicketForDrawer(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Status Bar & Controls */}
            <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs flex-shrink-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-500">Quick Status:</span>
                <button
                  onClick={() => {
                    updateTicketStatus(selectedTicketForDrawer.id, 'In Progress');
                    setSelectedTicketForDrawer({ ...selectedTicketForDrawer, status: 'In Progress' });
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold border transition-colors cursor-pointer ${
                    selectedTicketForDrawer.status === 'In Progress'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  In Progress
                </button>
                <button
                  onClick={() => {
                    updateTicketStatus(selectedTicketForDrawer.id, 'Waiting for User');
                    setSelectedTicketForDrawer({ ...selectedTicketForDrawer, status: 'Waiting for User' });
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold border transition-colors cursor-pointer ${
                    selectedTicketForDrawer.status === 'Waiting for User'
                      ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Wait for User
                </button>
                <button
                  onClick={() => {
                    resolveTicket(selectedTicketForDrawer.id, 'Resolved by Dedicated Support Desk Specialist');
                    setSelectedTicketForDrawer({ ...selectedTicketForDrawer, status: 'Resolved' });
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold border transition-colors cursor-pointer ${
                    selectedTicketForDrawer.status === 'Resolved'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Mark Resolved
                </button>
              </div>

              {/* Assign Agent Dropdown */}
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-500">Assign:</span>
                <select
                  value={selectedTicketForDrawer.assignedTo}
                  onChange={(e) => {
                    const agent = DEMO_SUPPORT_AGENTS.find(a => a.name === e.target.value);
                    if (agent) {
                      assignTicketAgent(selectedTicketForDrawer.id, agent);
                      setSelectedTicketForDrawer({ ...selectedTicketForDrawer, assignedTo: agent.name, assignedAgent: agent });
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 outline-none"
                >
                  <option value="Unassigned">Unassigned</option>
                  {DEMO_SUPPORT_AGENTS.map((agent) => (
                    <option key={agent.id} value={agent.name}>
                      {agent.name} ({agent.role.split('&')[0]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Scrollable Conversation Thread & Details */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs overscroll-contain">
              
              {/* Linked Record Details Banner */}
              {selectedTicketForDrawer.linkedRecord && (
                <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-sky-600" />
                    <div>
                      <span className="text-[10px] font-bold text-sky-800 uppercase tracking-wider block">
                        Linked Healthcare Record
                      </span>
                      <p className="font-mono font-bold text-slate-900">{selectedTicketForDrawer.linkedRecord.id}</p>
                      <p className="text-[11px] text-slate-600">{selectedTicketForDrawer.linkedRecord.summary}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Initial Ticket Description Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="font-bold text-slate-700">Initial Issue Description</span>
                  <span className="text-[10px]">{selectedTicketForDrawer.createdAt}</span>
                </div>
                <p className="text-slate-800 leading-relaxed text-xs">
                  {selectedTicketForDrawer.description}
                </p>
              </div>

              {/* Conversation Messages */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Support Conversation Stream
                </span>

                {selectedTicketForDrawer.messages && selectedTicketForDrawer.messages.length > 0 ? (
                  selectedTicketForDrawer.messages.map((msg) => {
                    const isStaff = msg.senderRole === 'admin' || msg.senderRole === 'agent';
                    const isInternal = msg.isInternalNote;

                    if (isInternal) {
                      return (
                        <div
                          key={msg.id}
                          className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 space-y-1.5 shadow-2xs"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-1.5 font-bold text-amber-800">
                              <Lock className="w-3.5 h-3.5 text-amber-600" />
                              <span>🔒 PRIVATE INTERNAL AUDIT NOTE — VISIBLE ONLY TO SUPPORT STAFF</span>
                            </div>
                            <span className="text-amber-600/80 text-[10px]">{msg.timestamp}</span>
                          </div>
                          <p className="leading-relaxed text-xs text-amber-900 font-medium">
                            {msg.message}
                          </p>
                          <span className="text-[10px] text-amber-700 block font-semibold">Author: {msg.senderName}</span>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={msg.id}
                        className={`p-3.5 rounded-2xl space-y-1.5 border ${
                          isStaff
                            ? 'bg-sky-50/60 border-sky-100 ml-4 sm:ml-8'
                            : 'bg-white border-slate-200 mr-4 sm:mr-8 shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-slate-900 flex items-center gap-1.5">
                            {msg.senderName}
                            <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase ${
                              isStaff ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {isStaff ? 'Helpdesk Staff' : 'Requester'}
                            </span>
                          </span>
                          <span className="text-slate-400 text-[10px]">{msg.timestamp}</span>
                        </div>
                        <p className="text-slate-800 leading-relaxed text-xs">{msg.message}</p>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-400 italic">No additional messages logged yet.</p>
                )}
              </div>
            </div>

            {/* Response Composer with Public Reply vs Private Note Tabs */}
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-white flex-shrink-0 space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                <button
                  type="button"
                  onClick={() => setComposerTab('public')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    composerTab === 'public'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Public Reply to Requester</span>
                </button>

                <button
                  type="button"
                  onClick={() => setComposerTab('internal')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    composerTab === 'internal'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Add Private Staff Note</span>
                </button>
              </div>

              {composerTab === 'public' ? (
                <form onSubmit={handleSendPublicReply} className="flex gap-2">
                  <input
                    type="text"
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Type official reply visible to the requester..."
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Reply</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSendInternalNote} className="flex gap-2">
                  <input
                    type="text"
                    value={internalNoteText}
                    onChange={(e) => setInternalNoteText(e.target.value)}
                    placeholder="Type confidential note (visible only to support operators & Super Admin)..."
                    className="flex-1 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50/50 text-xs focus:ring-2 focus:ring-amber-500 outline-none text-amber-950 placeholder-amber-700/50"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Save Note</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* RAISE NEW TICKET MODAL */}
      {/* ======================================================== */}
      {isNewTicketModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsNewTicketModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
                  <Plus className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Raise Support Ticket</h3>
                  <p className="text-xs text-slate-500">Create new service request or clinical incident</p>
                </div>
              </div>
              <button
                onClick={() => setIsNewTicketModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTicketSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              
              {/* Interface / Department Selector */}
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Healthcare Interface / Department *
                </label>
                <select
                  value={newTicketRole}
                  onChange={(e) => setNewTicketRole(e.target.value as RequesterRole)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-800"
                >
                  <option value="patient">Patient / Citizen App</option>
                  <option value="doctor">Doctor Telehealth Portal</option>
                  <option value="clinic">Clinic Management Portal</option>
                  <option value="hospital">Hospital EHR &amp; ABDM Gateway</option>
                  <option value="pharmacy">Pharmacy &amp; Prescription Fulfillment</option>
                  <option value="laboratory">Laboratory Pathology Suite</option>
                  <option value="radiology">Radiology &amp; Imaging Center</option>
                  <option value="ambulance">Emergency Ambulance CAD</option>
                  <option value="paramedic">Paramedic Mobile ALS Unit</option>
                  <option value="bloodbank">Blood Bank Transfusion Center</option>
                  <option value="equipment">Biomedical Equipment Hub</option>
                  <option value="admin">Super Admin &amp; Governance</option>
                </select>
              </div>

              {/* Requester Identity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Requester Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTicketName}
                    onChange={(e) => setNewTicketName(e.target.value)}
                    placeholder="e.g. Dr. Ramesh / Patient Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile Phone
                  </label>
                  <input
                    type="text"
                    value={newTicketPhone}
                    onChange={(e) => setNewTicketPhone(e.target.value)}
                    placeholder="e.g. +91 98450 XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              {/* Category & Priority */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={newTicketCategory}
                    onChange={(e) => setNewTicketCategory(e.target.value as TicketCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  >
                    <option value="Booking & Schedule">Booking & Schedule</option>
                    <option value="Billing & Refund">Billing & Refund</option>
                    <option value="Prescription Issue">Prescription Issue</option>
                    <option value="Provider Dispute">Provider Dispute</option>
                    <option value="Technical">Technical</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Priority SLA Tier *
                  </label>
                  <select
                    value={newTicketPriority}
                    onChange={(e) => setNewTicketPriority(e.target.value as TicketPriority)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                  >
                    <option value="Urgent">Urgent (1 Hour SLA)</option>
                    <option value="High">High (4 Hours SLA)</option>
                    <option value="Medium">Medium (12 Hours SLA)</option>
                    <option value="Low">Low (24 Hours SLA)</option>
                  </select>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Ticket Subject / Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTicketSubject}
                  onChange={(e) => setNewTicketSubject(e.target.value)}
                  placeholder="e.g. Payment gateway double debit on appointment booking"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                />
              </div>

              {/* Linked Record ID */}
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Linked Record Reference ID (Optional)
                </label>
                <input
                  type="text"
                  value={newTicketLinkedId}
                  onChange={(e) => setNewTicketLinkedId(e.target.value)}
                  placeholder="e.g. APT-101, RX-4482, INV-8820, HOSP-DEL-101"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs"
                />
              </div>

              {/* Detailed Description */}
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Issue Description &amp; Details *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newTicketDescription}
                  onChange={(e) => setNewTicketDescription(e.target.value)}
                  placeholder="Describe the incident, error messages, and immediate assistance needed..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 resize-none leading-relaxed"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewTicketModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Submit Ticket</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* SLA CONFIGURATION MODAL */}
      {/* ======================================================== */}
      {isSlaConfigModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setIsSlaConfigModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-600" />
                <h3 className="font-extrabold text-sm text-slate-900">SLA Policy Configuration</h3>
              </div>
              <button
                onClick={() => setIsSlaConfigModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Customize target resolution limits (in minutes) for each priority tier:
            </p>

            <div className="space-y-3 text-xs">
              {slaConfigs.map((item) => (
                <div key={item.priority} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div>
                    <span className="font-bold text-slate-900 block">{item.priority} Priority</span>
                    <span className="text-[10px] text-slate-500">{item.description}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={5}
                      step={15}
                      value={item.targetMinutes}
                      onChange={(e) => updateSLAConfig(item.priority, parseInt(e.target.value) || 60)}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 font-mono text-center font-bold text-xs"
                    />
                    <span className="text-[10px] text-slate-400">min</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  showToast('success', 'SLA Policy Updated', 'Global escalation timers calibrated.');
                  setIsSlaConfigModalOpen(false);
                }}
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer"
              >
                Save Operational SLA Policy
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
