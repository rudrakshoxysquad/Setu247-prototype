import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  LifeBuoy,
  Clock,
  CheckCircle2,
  ArrowLeft,
  AlertCircle,
  Filter,
  Search,
  User,
  XCircle,
  AlertTriangle,
  Send,
  Lock,
  MessageSquare,
  FileText,
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  Building2,
  Stethoscope,
  RefreshCw,
  ExternalLink,
  History,
  Tag,
  UserCheck
} from 'lucide-react';
import { SupportTicket, TicketCategory, TicketPriority, TicketStatus, DemoSupportAgent, SLAConfigItem } from '../../types/support';
import { DEMO_SUPPORT_AGENTS } from '../../mock/supportMockData';

export const SupportDesk: React.FC = () => {
  const {
    tickets,
    setAdminScreen,
    replyToTicket,
    addInternalNote,
    updateTicketStatus,
    assignTicketAgent,
    updateTicketPriority,
    resolveTicket,
    slaConfigs,
    updateSLAConfig,
    showToast
  } = usePlatform();

  // Search and Multi-filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<string>('All');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterAgent, setFilterAgent] = useState<string>('All');

  // Selected Ticket for Drawer / Modal
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  // Drawer Tab & Composer State
  const [composerTab, setComposerTab] = useState<'public' | 'internal'>('public');
  const [composerText, setComposerText] = useState('');

  // SLA Configuration Modal
  const [isSlaModalOpen, setIsSlaModalOpen] = useState(false);
  const [editingSlaConfigs, setEditingSlaConfigs] = useState<SLAConfigItem[]>(slaConfigs);

  // Active Selected Ticket
  const selectedTicket = tickets.find(t => t.id === selectedTicketId) || null;

  // 7 KPI Counters calculated dynamically
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === 'Open').length;
  const inProgressTickets = tickets.filter(t => t.status === 'In Progress').length;
  const urgentTickets = tickets.filter(t => t.priority === 'Urgent').length;
  const waitingUserTickets = tickets.filter(t => t.status === 'Waiting for User').length;
  const resolvedToday = tickets.filter(t => t.status === 'Resolved' || t.status === 'Closed').length;
  const overdueTickets = tickets.filter(t => t.slaStatus === 'Breached' || (t.slaRemainingMinutes <= 0 && t.status !== 'Resolved' && t.status !== 'Closed')).length;

  // Filtered Tickets
  const filteredTickets = tickets.filter(t => {
    // Search query matches Ticket #, Subject, Requester Name, Description
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNumber = t.ticketNumber.toLowerCase().includes(q);
      const matchSubject = t.subject.toLowerCase().includes(q);
      const matchUser = t.userName.toLowerCase().includes(q);
      const matchDesc = t.description.toLowerCase().includes(q);
      if (!matchNumber && !matchSubject && !matchUser && !matchDesc) return false;
    }

    if (filterRole !== 'All' && t.userRole !== filterRole.toLowerCase()) return false;
    if (filterCategory !== 'All' && t.category !== filterCategory) return false;
    if (filterPriority !== 'All' && t.priority !== filterPriority) return false;
    if (filterStatus !== 'All' && t.status !== filterStatus) return false;
    if (filterAgent !== 'All' && t.assignedTo !== filterAgent) return false;

    return true;
  });

  // Handle composer submission
  const handleComposerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !composerText.trim()) return;

    if (composerTab === 'internal') {
      addInternalNote(selectedTicket.id, composerText.trim(), 'Super Admin Staff');
    } else {
      replyToTicket(selectedTicket.id, composerText.trim(), 'Prancura Super Admin Support', 'admin', false);
    }

    setComposerText('');
  };

  // Handle Save SLA Settings
  const handleSaveSlaSettings = () => {
    editingSlaConfigs.forEach(cfg => {
      updateSLAConfig(cfg.priority, cfg.targetMinutes);
    });
    setIsSlaModalOpen(false);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterRole('All');
    setFilterCategory('All');
    setFilterPriority('All');
    setFilterStatus('All');
    setFilterAgent('All');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Bar Styled in Hospital Palette */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAdminScreen('dashboard')}
            className="p-2 rounded-2xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
            title="Back to Admin Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center flex-shrink-0">
            <LifeBuoy className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Support Operations &amp; SLA Desk</h2>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                Governance &amp; Triage
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Cross-interface dispute resolution, SLA telemetry, and compliance audit trail
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingSlaConfigs(slaConfigs);
              setIsSlaModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-sky-600" />
            <span>Configure SLA Policy</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 7 KPI METRIC SUMMARY CARDS */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        
        {/* 1. Total Tickets */}
        <div 
          onClick={handleResetFilters}
          className="bg-white rounded-3xl p-4 border border-slate-200 shadow-card hover:border-sky-300 transition-all cursor-pointer"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Total Tickets</span>
          <span className="text-2xl font-black text-slate-900 mt-0.5 block">{totalTickets}</span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">All logged requests</span>
        </div>

        {/* 2. Open Tickets */}
        <div 
          onClick={() => { handleResetFilters(); setFilterStatus('Open'); }}
          className="bg-white rounded-3xl p-4 border border-slate-200 shadow-card hover:border-sky-300 transition-all cursor-pointer"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 block">Open Triage</span>
          <span className="text-2xl font-black text-sky-700 mt-0.5 block">{openTickets}</span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Pending assignment</span>
        </div>

        {/* 3. In Progress */}
        <div 
          onClick={() => { handleResetFilters(); setFilterStatus('In Progress'); }}
          className="bg-white rounded-3xl p-4 border border-slate-200 shadow-card hover:border-sky-300 transition-all cursor-pointer"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">In Progress</span>
          <span className="text-2xl font-black text-indigo-700 mt-0.5 block">{inProgressTickets}</span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Active investigation</span>
        </div>

        {/* 4. Urgent Tickets */}
        <div 
          onClick={() => { handleResetFilters(); setFilterPriority('Urgent'); }}
          className="bg-white rounded-3xl p-4 border border-rose-200 shadow-card hover:border-rose-300 transition-all cursor-pointer bg-rose-50/20"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">Urgent Priority</span>
          <span className="text-2xl font-black text-rose-700 mt-0.5 block">{urgentTickets}</span>
          <span className="text-[10px] text-rose-600 font-semibold mt-0.5 block">1h Target SLA</span>
        </div>

        {/* 5. Waiting for User */}
        <div 
          onClick={() => { handleResetFilters(); setFilterStatus('Waiting for User'); }}
          className="bg-white rounded-3xl p-4 border border-amber-200 shadow-card hover:border-amber-300 transition-all cursor-pointer bg-amber-50/20"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">Waiting for User</span>
          <span className="text-2xl font-black text-amber-700 mt-0.5 block">{waitingUserTickets}</span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Patient / Clinic reply</span>
        </div>

        {/* 6. Resolved Today */}
        <div 
          onClick={() => { handleResetFilters(); setFilterStatus('Resolved'); }}
          className="bg-white rounded-3xl p-4 border border-emerald-200 shadow-card hover:border-emerald-300 transition-all cursor-pointer bg-emerald-50/20"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">Resolved / Closed</span>
          <span className="text-2xl font-black text-emerald-700 mt-0.5 block">{resolvedToday}</span>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">Settled successfully</span>
        </div>

        {/* 7. Overdue Tickets */}
        <div 
          onClick={() => { handleResetFilters(); setFilterPriority('Urgent'); setFilterStatus('Open'); }}
          className="bg-white rounded-3xl p-4 border border-slate-200 shadow-card hover:border-rose-300 transition-all cursor-pointer"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Overdue / Breach</span>
          <span className="text-2xl font-black text-slate-900 mt-0.5 block">{overdueTickets}</span>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">0 Breaches Today</span>
        </div>

      </div>

      {/* ======================================================== */}
      {/* MULTI-FILTER TOOLBAR */}
      {/* ======================================================== */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Ticket # (PRAN-TK-8821), subject, requester name, or keyword..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          {/* Quick Filter Reset */}
          {(searchQuery || filterRole !== 'All' || filterCategory !== 'All' || filterPriority !== 'All' || filterStatus !== 'All' || filterAgent !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-sky-600 hover:text-sky-800 font-bold flex items-center gap-1 cursor-pointer self-end lg:self-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-1 text-xs">
          
          {/* Role Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Requester Role
            </label>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Roles</option>
              <option value="Patient">Citizen / Patient</option>
              <option value="Doctor">Doctor / Clinician</option>
              <option value="Clinic">Clinic / Diagnostic Center</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Dispute Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Categories</option>
              <option value="Billing & Refund">Billing &amp; Refund</option>
              <option value="Booking & Schedule">Booking &amp; Schedule</option>
              <option value="Prescription Issue">Prescription Issue</option>
              <option value="Provider Dispute">Provider Dispute</option>
              <option value="Technical">Technical Bug / Sync</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Priority SLA
            </label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Priorities</option>
              <option value="Urgent">Urgent (1 Hour)</option>
              <option value="High">High (4 Hours)</option>
              <option value="Medium">Medium (12 Hours)</option>
              <option value="Low">Low (24 Hours)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Lifecycle Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Waiting for User">Waiting for User</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          {/* Agent Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Assigned Specialist
            </label>
            <select
              value={filterAgent}
              onChange={(e) => setFilterAgent(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Agents</option>
              {DEMO_SUPPORT_AGENTS.map(agent => (
                <option key={agent.id} value={agent.name}>{agent.name}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* ======================================================== */}
      {/* INTERACTIVE TICKET TABLE */}
      {/* ======================================================== */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Ticket ID &amp; Subject</th>
                <th className="py-3.5 px-4">Requester Party</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Priority &amp; SLA</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Assigned Agent</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <LifeBuoy className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-bold text-slate-600">No support tickets match the selected filters.</p>
                    <p className="text-[11px] mt-0.5">Try widening search criteria or resetting filters.</p>
                  </td>
                </tr>
              ) : (
                filteredTickets.map(t => (
                  <tr 
                    key={t.id}
                    onClick={() => setSelectedTicketId(t.id)}
                    className="hover:bg-slate-50/70 transition-colors cursor-pointer group"
                  >
                    {/* Ticket ID & Subject */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900">{t.ticketNumber}</span>
                        {t.linkedRecord && (
                          <span className="text-[9px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-1.5 py-0.2 rounded" title={t.linkedRecord.summary}>
                            {t.linkedRecord.type}
                          </span>
                        )}
                      </div>
                      <p className="font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors mt-0.5 line-clamp-1 max-w-xs">
                        {t.subject}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{t.createdAt}</p>
                    </td>

                    {/* Requester */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={t.userAvatar}
                          alt={t.userName}
                          className="w-8 h-8 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate max-w-[140px]">{t.userName}</p>
                          <span className={`inline-block text-[9px] font-bold uppercase px-1.5 py-0.2 rounded ${
                            t.userRole === 'patient'
                              ? 'bg-sky-50 text-sky-700 border border-sky-200'
                              : t.userRole === 'doctor'
                              ? 'bg-teal-50 text-teal-700 border border-teal-200'
                              : 'bg-purple-50 text-purple-700 border border-purple-200'
                          }`}>
                            {t.userRole}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-xl">
                        {t.category}
                      </span>
                    </td>

                    {/* Priority & SLA */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          t.priority === 'Urgent'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200 font-black'
                            : t.priority === 'High'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}>
                          {t.priority}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>~{t.slaRemainingMinutes}m left</span>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        t.status === 'Resolved' || t.status === 'Closed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : t.status === 'Waiting for User'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : t.status === 'In Progress'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-sky-50 text-sky-700 border border-sky-200'
                      }`}>
                        {t.status}
                      </span>
                    </td>

                    {/* Assigned Agent */}
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-800 block">{t.assignedTo}</span>
                      <span className="text-[10px] text-slate-400 block truncate max-w-[130px]">
                        {t.assignedAgent?.role || 'Prancura Tier-2 Support'}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTicketId(t.id);
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer transition-colors"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ======================================================== */}
      {/* TICKET MANAGEMENT DRAWER / MODAL */}
      {/* ======================================================== */}
      {selectedTicket && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setSelectedTicketId(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Top Header */}
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-3 bg-white flex-shrink-0">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-sm font-bold text-slate-500">{selectedTicket.ticketNumber}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                    {selectedTicket.category}
                  </span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    selectedTicket.status === 'Resolved' || selectedTicket.status === 'Closed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-sky-50 text-sky-700 border border-sky-200'
                  }`}>
                    {selectedTicket.status}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-900 mt-1">{selectedTicket.subject}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Submitted by <strong>{selectedTicket.userName}</strong> ({selectedTicket.userRole}) &bull; {selectedTicket.createdAt}
                </p>
              </div>

              <button
                onClick={() => setSelectedTicketId(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Drawer Body with 2-Column Split Layout */}
            <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 lg:grid-cols-3 gap-5 overscroll-contain bg-slate-50/50">
              
              {/* Left Column (Conversation thread & message composer) */}
              <div className="lg:col-span-2 space-y-4">
                
                {/* Original Complaint Statement */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Original Dispute Statement</span>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">{selectedTicket.description}</p>
                </div>

                {/* Conversation History */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Conversation &amp; Audit Log</span>
                  
                  {(selectedTicket.messages || []).map(msg => (
                    <div key={msg.id}>
                      {msg.isInternalNote ? (
                        /* STAFF INTERNAL AUDIT NOTE — VISIBLE ONLY TO SUPER ADMIN STAFF */
                        <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-300/80 text-amber-900 shadow-xs space-y-1.5 my-2">
                          <div className="flex items-center justify-between text-[11px] font-bold text-amber-800 border-b border-amber-200/80 pb-1.5">
                            <div className="flex items-center gap-1.5">
                              <Lock className="w-3.5 h-3.5 text-amber-700" />
                              <span className="uppercase tracking-wider">🔒 Internal Audit Note (Confidential to Staff)</span>
                            </div>
                            <span className="font-mono text-[10px] text-amber-700">{msg.timestamp}</span>
                          </div>
                          <p className="text-xs leading-relaxed font-medium">{msg.message}</p>
                          <span className="text-[10px] text-amber-700 font-semibold block">
                            Logged by: {msg.senderName} &bull; Never displayed to patient, doctor, or clinic.
                          </span>
                        </div>
                      ) : (
                        /* PUBLIC MESSAGE */
                        <div className={`flex flex-col ${msg.senderRole === 'admin' ? 'items-end' : 'items-start'}`}>
                          <span className="text-[10px] text-slate-400 font-mono mb-1">
                            {msg.senderName} ({msg.senderRole}) &bull; {msg.timestamp}
                          </span>
                          <div
                            className={`p-3.5 rounded-2xl max-w-[90%] text-xs leading-relaxed ${
                              msg.senderRole === 'admin'
                                ? 'bg-sky-600 text-white rounded-tr-none shadow-xs'
                                : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'
                            }`}
                          >
                            {msg.message}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Message Composer */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-card space-y-3">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <button
                      type="button"
                      onClick={() => setComposerTab('public')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                        composerTab === 'public'
                          ? 'bg-sky-600 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Public Reply to Requester
                    </button>
                    <button
                      type="button"
                      onClick={() => setComposerTab('internal')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                        composerTab === 'internal'
                          ? 'bg-amber-600 text-white shadow-2xs'
                          : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
                      }`}
                    >
                      <Lock className="w-3 h-3" />
                      <span>Add Private Internal Note</span>
                    </button>
                  </div>

                  <form onSubmit={handleComposerSubmit} className="space-y-3">
                    <textarea
                      rows={3}
                      value={composerText}
                      onChange={(e) => setComposerText(e.target.value)}
                      placeholder={
                        composerTab === 'internal'
                          ? "Write private staff note (e.g. Bank settlement transaction ref, clinician investigation findings, internal approval codes)..."
                          : "Write public response directly visible to patient, doctor, or clinic..."
                      }
                      className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">
                        {composerTab === 'internal' ? '🔒 Invisible to end-users' : '✉️ Notifies requester via app'}
                      </span>
                      <button
                        type="submit"
                        className={`px-4 py-2 rounded-xl text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1.5 ${
                          composerTab === 'internal'
                            ? 'bg-amber-600 hover:bg-amber-700'
                            : 'bg-sky-600 hover:bg-sky-700'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{composerTab === 'internal' ? 'Log Audit Note' : 'Send Public Reply'}</span>
                      </button>
                    </div>
                  </form>
                </div>

              </div>

              {/* Right Column (Triage actions, SLA telemetry & Chronological Timeline) */}
              <div className="space-y-4">
                
                {/* Live SLA Response Monitor */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-card space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">SLA Telemetry</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      Within Target
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-black text-slate-900 font-mono">
                      ~{selectedTicket.slaRemainingMinutes}m
                    </span>
                    <span className="text-xs text-slate-500">
                      Target: {selectedTicket.slaTargetMinutes || 60}m
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full transition-all"
                      style={{ width: `${Math.min(100, Math.max(15, (selectedTicket.slaRemainingMinutes / (selectedTicket.slaTargetMinutes || 60)) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* Quick Triage Controls */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-card space-y-3 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Triage Operations</span>

                  {/* Agent Reassignment */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Assigned Agent</label>
                    <select
                      value={selectedTicket.assignedTo}
                      onChange={(e) => {
                        const agent = DEMO_SUPPORT_AGENTS.find(a => a.name === e.target.value);
                        if (agent) assignTicketAgent(selectedTicket.id, agent);
                      }}
                      className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                    >
                      {DEMO_SUPPORT_AGENTS.map(agent => (
                        <option key={agent.id} value={agent.name}>{agent.name} ({agent.role.split(' ')[0]})</option>
                      ))}
                    </select>
                  </div>

                  {/* Priority Calibration */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Priority Target</label>
                    <select
                      value={selectedTicket.priority}
                      onChange={(e) => updateTicketPriority(selectedTicket.id, e.target.value as TicketPriority)}
                      className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                    >
                      <option value="Urgent">Urgent (1 Hour SLA)</option>
                      <option value="High">High (4 Hours SLA)</option>
                      <option value="Medium">Medium (12 Hours SLA)</option>
                      <option value="Low">Low (24 Hours SLA)</option>
                    </select>
                  </div>

                  {/* Status Transitions */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Move Status</label>
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button
                        onClick={() => updateTicketStatus(selectedTicket.id, 'In Progress')}
                        className={`p-2 rounded-xl font-bold text-xs text-center border cursor-pointer ${
                          selectedTicket.status === 'In Progress'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        In Progress
                      </button>

                      <button
                        onClick={() => updateTicketStatus(selectedTicket.id, 'Waiting for User')}
                        className={`p-2 rounded-xl font-bold text-xs text-center border cursor-pointer ${
                          selectedTicket.status === 'Waiting for User'
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        Wait on User
                      </button>

                      <button
                        onClick={() => updateTicketStatus(selectedTicket.id, 'Resolved', 'Resolved by Super Admin with full compliance confirmation.')}
                        className={`p-2 rounded-xl font-bold text-xs text-center border cursor-pointer ${
                          selectedTicket.status === 'Resolved'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        Mark Resolved
                      </button>

                      <button
                        onClick={() => updateTicketStatus(selectedTicket.id, 'Closed')}
                        className={`p-2 rounded-xl font-bold text-xs text-center border cursor-pointer ${
                          selectedTicket.status === 'Closed'
                            ? 'bg-slate-700 text-white border-slate-700'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        Close Ticket
                      </button>
                    </div>
                  </div>
                </div>

                {/* Linked Healthcare Record Card */}
                {selectedTicket.linkedRecord && (
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-card space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Referenced Clinical Record</span>
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="font-mono text-xs font-bold text-slate-900">{selectedTicket.linkedRecord.id}</span>
                        <p className="text-xs text-slate-600">{selectedTicket.linkedRecord.summary}</p>
                      </div>
                      <span className="text-[10px] text-sky-600 font-bold bg-sky-50 px-2 py-1 rounded-lg border border-sky-200">
                        {selectedTicket.linkedRecord.type}
                      </span>
                    </div>
                  </div>
                )}

                {/* Chronological Audit Timeline */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-card space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <History className="w-4 h-4 text-sky-600" />
                    <span>Chronological Audit Trail</span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    {(selectedTicket.timeline || []).map(event => (
                      <div key={event.id} className="relative pl-3.5 border-l-2 border-sky-200 space-y-0.5">
                        <span className="font-bold text-slate-900 block">{event.action}</span>
                        <p className="text-[11px] text-slate-500">{event.details}</p>
                        <span className="text-[10px] text-slate-400 font-mono block">{event.actor} &bull; {event.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* SLA CONFIGURATION MODAL */}
      {/* ======================================================== */}
      {isSlaModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden animate-in fade-in"
          onClick={() => setIsSlaModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 space-y-5 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900">Healthcare SLA Configuration Policy</h3>
                  <p className="text-xs text-slate-500">Tune response targets per dispute priority</p>
                </div>
              </div>
              <button onClick={() => setIsSlaModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              {editingSlaConfigs.map((cfg, idx) => (
                <div key={cfg.priority} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{cfg.priority} Priority SLA</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={10}
                        max={2880}
                        value={cfg.targetMinutes}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 60;
                          const updated = [...editingSlaConfigs];
                          updated[idx] = { ...updated[idx], targetMinutes: val };
                          setEditingSlaConfigs(updated);
                        }}
                        className="w-20 px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono font-bold text-right text-xs"
                      />
                      <span className="text-slate-500 font-medium">mins</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500">{cfg.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                onClick={() => setIsSlaModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSlaSettings}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Save SLA Policy</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
