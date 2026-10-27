import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  LifeBuoy,
  Search,
  Plus,
  ArrowLeft,
  Clock,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Send,
  FileText,
  PhoneCall,
  HelpCircle,
  ThumbsUp,
  XCircle,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Receipt,
  User,
  Building2,
  Stethoscope
} from 'lucide-react';
import { SupportTicket, TicketCategory, TicketPriority, RequesterRole } from '../../types/support';
import { INITIAL_HELP_ARTICLES } from '../../mock/supportMockData';

interface UserSupportCenterProps {
  userRole: RequesterRole;
  onBack?: () => void;
  clinicBranchName?: string;
}

export const UserSupportCenter: React.FC<UserSupportCenterProps> = ({
  userRole,
  onBack,
  clinicBranchName
}) => {
  const {
    tickets,
    createTicket,
    replyToTicket,
    patientAuth,
    doctorAuth,
    clinicAuth,
    showToast
  } = usePlatform();

  // Active Tab: 'tickets' | 'new-ticket' | 'faqs'
  const [activeTab, setActiveTab] = useState<'tickets' | 'new-ticket' | 'faqs'>('tickets');
  const [ticketStatusFilter, setTicketStatusFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');
  const [helpfulFeedback, setHelpfulFeedback] = useState<Record<string, boolean>>({});

  // Ticket Detail View Modal
  const [activeTicket, setActiveTicket] = useState<SupportTicket | null>(null);
  const [replyMessage, setReplyMessage] = useState('');

  // New Ticket Form State
  const [newSubject, setNewSubject] = useState('');
  const [newCategory, setNewCategory] = useState<TicketCategory>('Billing & Refund');
  const [newPriority, setNewPriority] = useState<TicketPriority>('High');
  const [newLinkedRecordType, setNewLinkedRecordType] = useState<'Appointment' | 'Invoice' | 'Prescription' | 'None'>('Appointment');
  const [newLinkedRecordId, setNewLinkedRecordId] = useState('');
  const [newDescription, setNewDescription] = useState('');

  // Determine current active user details based on role
  const currentUser = (() => {
    if (userRole === 'patient') {
      return {
        name: patientAuth.user?.name || 'Arjun Sharma',
        email: patientAuth.user?.email || 'arjun.sharma@example.com',
        phone: patientAuth.user?.phone || '+91 98765 43210',
        avatar: patientAuth.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'doctor') {
      return {
        name: doctorAuth.user?.name || 'Dr. Priya Sharma',
        email: doctorAuth.user?.email || 'dr.priya@prancura.com',
        phone: doctorAuth.user?.phone || '+91 98112 55432',
        avatar: doctorAuth.user?.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'clinic') {
      return {
        name: clinicAuth.user?.name || 'Apollo Medical Center Hub',
        email: clinicAuth.user?.email || 'contact@apolloclinic.com',
        phone: '+91 80 2520 8800',
        avatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'hospital') {
      return {
        name: 'Apollo Multispecialty EHR Desk',
        email: 'hospital-support@apollohospitals.demo',
        phone: '+91 80 2630 9000',
        avatar: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'laboratory') {
      return {
        name: 'Metropolis Lab Operations Desk',
        email: 'lab-ops@metropolis.demo',
        phone: '+91 22 6119 5000',
        avatar: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'radiology') {
      return {
        name: 'Star Imaging & Modality Hub',
        email: 'pacs-ops@starimaging.demo',
        phone: '+91 11 4920 1100',
        avatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'pharmacy') {
      return {
        name: 'Apollo Galleria Pharmacy Terminal',
        email: 'pharma-care@apollo.demo',
        phone: '+91 80 4120 7700',
        avatar: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'bloodbank') {
      return {
        name: 'Rotary Blood Bank & Component Depot',
        email: 'bloodbank-ops@rotary.demo',
        phone: '+91 11 2341 5500',
        avatar: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'ambulance') {
      return {
        name: '108 Fleet EMS Dispatch Desk',
        email: 'ems-dispatch@108fleet.demo',
        phone: '108',
        avatar: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'paramedic') {
      return {
        name: 'CarePlus Paramedical Field Unit',
        email: 'paramedic-care@careplus.demo',
        phone: '+91 98450 12345',
        avatar: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=120'
      };
    }
    if (userRole === 'equipment') {
      return {
        name: 'MedEquip Logistics & Inventory Hub',
        email: 'equipment-hub@prancura.demo',
        phone: '+91 80 6700 8899',
        avatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=120'
      };
    }
    return {
      name: 'Prancura Guest / User',
      email: 'guest@prancura.health',
      phone: '+91 90000 00000',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
    };
  })();

  // Filter tickets for this specific user role
  const roleTickets = tickets.filter(t => t.userRole === userRole);

  const displayedTickets = roleTickets.filter(t => {
    if (ticketStatusFilter === 'all') return true;
    if (ticketStatusFilter === 'open') return t.status !== 'Resolved' && t.status !== 'Closed';
    if (ticketStatusFilter === 'resolved') return t.status === 'Resolved' || t.status === 'Closed';
    return true;
  });

  const openTicketsCount = roleTickets.filter(t => t.status !== 'Resolved' && t.status !== 'Closed').length;

  // Filter FAQs relevant to this role (or fallback to all if none specific)
  const roleSpecificFaqs = INITIAL_HELP_ARTICLES.filter(article =>
    article.targetRoles.includes(userRole) || (article.targetRoles as string[]).includes('all')
  );
  const baseFaqs = roleSpecificFaqs.length > 0 ? roleSpecificFaqs : INITIAL_HELP_ARTICLES;

  const filteredFaqs = baseFaqs.filter(article => {
    const catMatch = selectedFaqCategory === 'All' || article.category === selectedFaqCategory;
    const searchMatch = !faqSearchQuery ||
      article.title.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      article.content.toLowerCase().includes(faqSearchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  // Handle New Ticket Submission
  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newDescription.trim()) {
      showToast('warning', 'Missing Details', 'Please provide a subject line and detailed description.');
      return;
    }

    const linkedRecord = newLinkedRecordType !== 'None' && newLinkedRecordId.trim() ? {
      type: newLinkedRecordType,
      id: newLinkedRecordId.trim(),
      summary: `${newLinkedRecordType} #${newLinkedRecordId.trim()}`
    } : undefined;

    const created = createTicket({
      userName: currentUser.name,
      userRole,
      userAvatar: currentUser.avatar,
      userEmail: currentUser.email,
      userPhone: currentUser.phone,
      clinicBranch: clinicBranchName,
      category: newCategory,
      subject: newSubject.trim(),
      priority: newPriority,
      status: 'Open',
      assignedTo: 'Unassigned',
      description: newDescription.trim(),
      linkedRecord,
      initialMessage: newDescription.trim()
    });

    setNewSubject('');
    setNewDescription('');
    setNewLinkedRecordId('');
    setActiveTab('tickets');
    setActiveTicket(created);
  };

  // Handle User Reply in Ticket Thread
  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket || !replyMessage.trim()) return;

    replyToTicket(
      activeTicket.id,
      replyMessage.trim(),
      currentUser.name,
      userRole,
      false // public message from requester
    );

    // Refresh active ticket view
    const updated = tickets.find(t => t.id === activeTicket.id);
    if (updated) {
      setActiveTicket({
        ...updated,
        messages: [
          ...(updated.messages || []),
          {
            id: `msg-${Date.now()}`,
            senderName: currentUser.name,
            senderRole: userRole,
            senderAvatar: currentUser.avatar,
            message: replyMessage.trim(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      });
    }

    setReplyMessage('');
  };

  // Handle FAQ Helpful vote
  const handleVoteHelpful = (faqId: string) => {
    setHelpfulFeedback(prev => ({ ...prev, [faqId]: true }));
    showToast('success', 'Thank You!', 'Your feedback helps improve Prancura healthcare guides.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Top Banner & Header Styled in Hospital Palette */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 rounded-2xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                title="Back to previous screen"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center flex-shrink-0">
              <LifeBuoy className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">
                  Prancura Helpdesk &amp; Support Desk
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                  {userRole === 'patient' ? 'Citizen Care Desk' : userRole === 'doctor' ? 'Clinician Support Desk' : 'Clinic Operations Support'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                24x7 SLA monitoring, billing reconciliation, dispute escalation &amp; platform guidance
              </p>
            </div>
          </div>

          {/* 24/7 Helpline Pill */}
          <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-2xl">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div className="text-left text-xs">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Emergency Hotline</span>
              <span className="font-mono font-bold text-slate-800">1800-PRANCURA</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-6 border-b border-slate-100 pb-3 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('tickets')}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'tickets'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>My Support Tickets</span>
            {openTicketsCount > 0 && (
              <span className={`px-2 py-0.2 rounded-full text-[10px] ${
                activeTab === 'tickets' ? 'bg-white/20 text-white' : 'bg-sky-100 text-sky-800 font-bold'
              }`}>
                {openTicketsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('new-ticket')}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'new-ticket'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Raise New Ticket</span>
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'faqs'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>FAQs &amp; Knowledge Base</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* TAB 1: MY TICKETS LIST */}
      {/* ======================================================== */}
      {activeTab === 'tickets' && (
        <div className="space-y-4">
          
          {/* Filter Pills */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex bg-white p-1 rounded-2xl border border-slate-200 text-xs font-bold shadow-2xs">
              <button
                onClick={() => setTicketStatusFilter('all')}
                className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                  ticketStatusFilter === 'all' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Tickets ({roleTickets.length})
              </button>
              <button
                onClick={() => setTicketStatusFilter('open')}
                className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                  ticketStatusFilter === 'open' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                In Progress ({openTicketsCount})
              </button>
              <button
                onClick={() => setTicketStatusFilter('resolved')}
                className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                  ticketStatusFilter === 'resolved' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Resolved ({roleTickets.length - openTicketsCount})
              </button>
            </div>

            <button
              onClick={() => setActiveTab('new-ticket')}
              className="px-4 py-2 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Raise Ticket</span>
            </button>
          </div>

          {/* Ticket Cards */}
          {displayedTickets.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">No Support Tickets Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                You have no active support requests or disputes in this filter. Need assistance? Create a new ticket anytime.
              </p>
              <button
                onClick={() => setActiveTab('new-ticket')}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Submit New Request
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {displayedTickets.map(ticket => (
                <div
                  key={ticket.id}
                  onClick={() => setActiveTicket(ticket)}
                  className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card hover:border-sky-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-slate-500">{ticket.ticketNumber}</span>
                      <span className="text-[10px] uppercase font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded">
                        {ticket.category}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        ticket.priority === 'Urgent'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : ticket.priority === 'High'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}>
                        {ticket.priority} Priority
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        ticket.status === 'Resolved' || ticket.status === 'Closed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : ticket.status === 'Waiting for User'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-sky-50 text-sky-700 border border-sky-200'
                      }`}>
                        {ticket.status}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {ticket.subject}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {ticket.description}
                    </p>
                  </div>

                  {ticket.linkedRecord && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                      <FileText className="w-3.5 h-3.5 text-sky-600" />
                      <span>Linked: <strong>{ticket.linkedRecord.summary}</strong></span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Submitted: {ticket.createdAt}
                    </span>
                    <span className="font-semibold text-sky-600">
                      {ticket.messages?.filter(m => !m.isInternalNote).length || 1} Messages &bull; Click to open
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: RAISE NEW TICKET */}
      {/* ======================================================== */}
      {activeTab === 'new-ticket' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card max-w-2xl mx-auto space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-slate-900">Submit a Support Request or Dispute</h2>
            <p className="text-xs text-slate-500">
              Our Super Admin operations team actively triages tickets in compliance with defined healthcare SLA targets.
            </p>
          </div>

          <form onSubmit={handleCreateTicketSubmit} className="space-y-4 text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as TicketCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="Billing & Refund">Billing &amp; Refund / Payment Issue</option>
                  <option value="Booking & Schedule">Booking &amp; Reschedule Issue</option>
                  <option value="Prescription Issue">e-Prescription &amp; Signature Discrepancy</option>
                  <option value="Provider Dispute">Provider Verification &amp; Credential Dispute</option>
                  <option value="Technical">Technical Bug / LIS/FHIR Sync</option>
                  <option value="General Inquiry">General Platform Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Priority
                </label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as TicketPriority)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="Urgent">Urgent (1 Hour Critical SLA — Double Charges/Outage)</option>
                  <option value="High">High (4 Hours SLA — Verification/Booking)</option>
                  <option value="Medium">Medium (12 Hours Standard SLA)</option>
                  <option value="Low">Low (24 Hours Routine SLA)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Subject
              </label>
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="e.g. Double deduction of ₹850 during UPI checkout"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Linked Healthcare Record (Optional)
                </label>
                <select
                  value={newLinkedRecordType}
                  onChange={(e) => setNewLinkedRecordType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="None">None / General</option>
                  <option value="Appointment">Appointment #</option>
                  <option value="Invoice">Payment Invoice #</option>
                  <option value="Prescription">e-Prescription #</option>
                </select>
              </div>

              {newLinkedRecordType !== 'None' && (
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Record Reference ID
                  </label>
                  <input
                    type="text"
                    value={newLinkedRecordId}
                    onChange={(e) => setNewLinkedRecordId(e.target.value)}
                    placeholder="e.g. apt-101 or INV-2026-8821"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Detailed Description &amp; Incident Explanation
              </label>
              <textarea
                rows={4}
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Explain the issue thoroughly with transaction references, doctor names, or symptoms..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 text-[11px] text-sky-800 space-y-1">
              <span className="font-bold block">Patient Safety &amp; Non-Emergency Clause:</span>
              <p>For life-threatening medical emergencies, please do not wait for ticket response. Dial <strong>108</strong> or trigger the Prancura SOS button immediately.</p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('tickets')}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Ticket</span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 3: FAQS & KNOWLEDGE BASE */}
      {/* ======================================================== */}
      {activeTab === 'faqs' && (
        <div className="space-y-6 max-w-4xl mx-auto">
          
          {/* FAQ Search Bar */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                placeholder="Search healthcare guides, refund protocols, ABHA sync..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
              {['All', 'Billing', 'Appointments', 'Prescriptions', 'ABHA & Privacy', 'Clinic Operations', 'Technical'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedFaqCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer whitespace-nowrap transition-colors ${
                    selectedFaqCategory === cat
                      ? 'bg-sky-600 text-white shadow-2xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion FAQ Articles */}
          <div className="space-y-3">
            {filteredFaqs.map(faq => {
              const isExpanded = expandedFaqId === faq.id;
              const hasVoted = helpfulFeedback[faq.id];
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.2 rounded">
                          {faq.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{faq.readTime}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{faq.title}</h3>
                      {!isExpanded && (
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">{faq.summary}</p>
                      )}
                    </div>
                    <ChevronRight className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-90 text-sky-600' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 border-t border-slate-100 space-y-4 text-xs text-slate-700 leading-relaxed bg-slate-50/30">
                      <p>{faq.content}</p>

                      <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500 flex-wrap gap-2">
                        <span>Was this article helpful to you?</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleVoteHelpful(faq.id)}
                            disabled={hasVoted}
                            className={`px-3 py-1 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                              hasVoted
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>{hasVoted ? 'Helpful (Voted)' : `Yes (${faq.helpfulCount})`}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-card space-y-3">
                <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
                <h4 className="font-bold text-slate-800 text-sm">No specialized FAQ articles found for this filter</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Submit a live ticket directly to our 24/7 technical help desk or reset your category search.
                </p>
                <button
                  onClick={() => { setSelectedFaqCategory('All'); setFaqSearchQuery(''); }}
                  className="px-4 py-2 rounded-xl bg-sky-50 text-sky-700 text-xs font-bold hover:bg-sky-100 transition-colors cursor-pointer"
                >
                  View All Knowledge Articles
                </button>
              </div>
            )}
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* TICKET DETAIL & CONVERSATION MODAL */}
      {/* ======================================================== */}
      {activeTicket && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setActiveTicket(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-3 bg-white flex-shrink-0">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold text-slate-500">{activeTicket.ticketNumber}</span>
                  <span className="text-[10px] font-bold uppercase text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.2 rounded">
                    {activeTicket.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full uppercase ${
                    activeTicket.status === 'Resolved' || activeTicket.status === 'Closed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-sky-50 text-sky-700 border border-sky-200'
                  }`}>
                    {activeTicket.status}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-900 mt-1">{activeTicket.subject}</h3>
                <p className="text-[11px] text-slate-500">
                  Target Resolution: ~{activeTicket.slaTargetMinutes || 60} mins &bull; Assigned to: <strong>{activeTicket.assignedTo}</strong>
                </p>
              </div>

              <button
                onClick={() => setActiveTicket(null)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Conversation Stream (PRIVACY RULE: isInternalNote is strictly hidden for user) */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain bg-slate-50">
              
              {/* Ticket Initial Problem Statement */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Original Request</span>
                <p className="text-slate-800 leading-relaxed font-medium">{activeTicket.description}</p>
              </div>

              {/* Messages Thread (filtered to exclude internal staff notes) */}
              {(activeTicket.messages || [])
                .filter(msg => !msg.isInternalNote)
                .map(msg => {
                  const isMe = msg.senderRole === userRole;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <span className="text-[10px] text-slate-400 font-mono mb-1">
                        {msg.senderName} &bull; {msg.timestamp}
                      </span>
                      <div
                        className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                          isMe
                            ? 'bg-sky-600 text-white rounded-tr-none shadow-xs'
                            : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'
                        }`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Reply Composer */}
            {activeTicket.status !== 'Closed' && (
              <form onSubmit={handleSendReply} className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2 flex-shrink-0">
                <input
                  type="text"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type reply or follow-up question to support..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Reply</span>
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
