import React, { useState, useEffect } from 'react';
import {
  Clock,
  FlaskConical,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Search,
  Filter,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  Eye,
  Plus,
  ArrowUpDown,
  Barcode,
  Sparkles,
  ShieldAlert,
  Calendar,
  Check,
  UserCheck
} from 'lucide-react';
import { labService } from '../../services/labService';
import { LabOrder, LabPriority, SampleStatus, LabDashboardStats } from '../../types/laboratory';
import { StatusBadge } from './shared/StatusBadge';
import { PriorityTag } from './shared/PriorityTag';
import { FlagChip } from './shared/FlagChip';

interface LabDashboardProps {
  onSelectOrder: (orderId: string, targetScreen?: 'sample-receiving' | 'result-entry' | 'verification' | 'report-preview') => void;
  onNavigateTab: (tabId: string) => void;
}

export const LabDashboard: React.FC<LabDashboardProps> = ({ onSelectOrder, onNavigateTab }) => {
  const [stats, setStats] = useState<LabDashboardStats>(labService.getDashboardStats());
  const [orders, setOrders] = useState<LabOrder[]>(labService.getOrders());

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<SampleStatus | 'all'>('all');
  const [selectedPriority, setSelectedPriority] = useState<LabPriority | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'date_desc' | 'date_asc' | 'patient'>('priority');

  const refreshData = () => {
    setStats(labService.getDashboardStats());
    setOrders(
      labService.getOrders({
        search: searchQuery,
        status: selectedStatus,
        priority: selectedPriority,
        category: selectedCategory,
        sortBy
      })
    );
  };

  useEffect(() => {
    refreshData();
    const unsubscribe = labService.subscribe(refreshData);
    return () => unsubscribe();
  }, [searchQuery, selectedStatus, selectedPriority, selectedCategory, sortBy]);

  return (
    <div className="space-y-6 animate-fadeIn">

      {/* Top Banner: Clinical Laboratory Operating Summary */}
      <div className="bg-white rounded-3xl p-6 text-slate-900 shadow-card border border-slate-200/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200">
                NABL ISO-15189 Accredited
              </span>
              <span className="text-xs text-slate-500 font-mono">LAB-FACILITY-DEL-01</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 mt-1">
              Clinical Laboratory Supervisor Worklist
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Real-time specimen tracking, automated bidirectional analyzer interfaces, delta checks, and CAP-compliant pathologist verification queue.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => onNavigateTab('sample-receiving')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer"
            >
              <Barcode className="w-4 h-4" />
              <span>Receive / Scan Specimen</span>
            </button>
            <button
              onClick={refreshData}
              title="Refresh Worklist"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">

        {/* 1. Pending Samples */}
        <div
          onClick={() => setSelectedStatus(selectedStatus === 'sample_collected' ? 'all' : 'sample_collected')}
          className={`p-4 rounded-2xl bg-white border transition-all cursor-pointer shadow-subtle hover:shadow-card ${selectedStatus === 'sample_collected' ? 'ring-2 ring-sky-500 border-sky-400' : 'border-slate-200'
            }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pending Samples</span>
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{stats.pendingSamples}</span>
            <span className="text-[10px] text-sky-600 font-semibold">Intake Queue</span>
          </div>
        </div>

        {/* 2. In Progress / Assays */}
        <div
          onClick={() => setSelectedStatus(selectedStatus === 'in_testing' ? 'all' : 'in_testing')}
          className={`p-4 rounded-2xl bg-white border transition-all cursor-pointer shadow-subtle hover:shadow-card ${selectedStatus === 'in_testing' ? 'ring-2 ring-indigo-500 border-indigo-400' : 'border-slate-200'
            }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">In Testing</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <FlaskConical className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{stats.inProgress}</span>
            <span className="text-[10px] text-indigo-600 font-semibold">On Analyzers</span>
          </div>
        </div>

        {/* 3. Awaiting Verification */}
        <div
          onClick={() => setSelectedStatus(selectedStatus === 'results_entered' ? 'all' : 'results_entered')}
          className={`p-4 rounded-2xl bg-white border transition-all cursor-pointer shadow-subtle hover:shadow-card ${selectedStatus === 'results_entered' ? 'ring-2 ring-sky-500 border-sky-400' : 'border-slate-200'
            }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Awaiting Verification</span>
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{stats.awaitingVerification}</span>
            <span className="text-[10px] text-sky-600 font-semibold">Pathologist Review</span>
          </div>
        </div>

        {/* 4. Critical Panic Alerts */}
        <div
          onClick={() => {
            setSelectedPriority('STAT');
          }}
          className={`p-4 rounded-2xl bg-rose-50/70 border border-rose-200 transition-all cursor-pointer shadow-subtle hover:shadow-card ${stats.criticalAlerts > 0 ? 'ring-2 ring-rose-400/80 animate-pulse' : ''
            }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-rose-800 uppercase tracking-wider">Critical Alerts</span>
            <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-xs">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-rose-900">{stats.criticalAlerts}</span>
            <span className="text-[10px] text-rose-700 font-bold">Panic Values</span>
          </div>
        </div>

        {/* 5. Completed Today */}
        <div
          onClick={() => setSelectedStatus(selectedStatus === 'released' ? 'all' : 'released')}
          className={`p-4 rounded-2xl bg-white border transition-all cursor-pointer shadow-subtle hover:shadow-card ${selectedStatus === 'released' ? 'ring-2 ring-emerald-500 border-emerald-400' : 'border-slate-200'
            }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Completed Today</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{stats.completedToday}</span>
            <span className="text-[10px] text-emerald-600 font-semibold">Reports Released</span>
          </div>
        </div>

      </div>

      {/* Worklist Filter and Controls Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">

          {/* Universal Worklist Search */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Barcode, Patient, Order ID, Doctor, or Test Panel..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Filter Selectors */}
          <div className="flex items-center gap-2 flex-wrap text-xs">

            {/* Priority Selector */}
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value as any)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden focus:border-teal-500 cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="STAT">🚨 STAT Only</option>
              <option value="Urgent">⚡ Urgent</option>
              <option value="Routine">⏱️ Routine</option>
            </select>

            {/* Status Selector */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden focus:border-teal-500 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="ordered">Ordered</option>
              <option value="sample_collected">Sample Collected</option>
              <option value="sample_received">Sample Received</option>
              <option value="in_testing">In Testing</option>
              <option value="results_entered">Awaiting Verification</option>
              <option value="released">Released</option>
              <option value="sample_rejected">Rejected</option>
            </select>

            {/* Category Selector */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden focus:border-teal-500 cursor-pointer"
            >
              <option value="all">All Test Categories</option>
              <option value="Hematology">Hematology / CBC</option>
              <option value="Biochemistry">Biochemistry / Metabolic</option>
              <option value="Renal">Renal Function (KFT)</option>
              <option value="Liver">Liver Function (LFT)</option>
              <option value="Lipid">Lipid Profile</option>
              <option value="Thyroid">Thyroid Profile</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden focus:border-teal-500 cursor-pointer"
            >
              <option value="priority">Sort: STAT / Priority First</option>
              <option value="date_desc">Sort: Newest First</option>
              <option value="date_asc">Sort: Oldest First</option>
              <option value="patient">Sort: Patient Name (A-Z)</option>
            </select>

          </div>

        </div>

        {/* Filter Quick Tags */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
          <div>
            Showing <strong className="text-slate-800">{orders.length}</strong> active specimens in worklist
            {(selectedStatus !== 'all' || selectedPriority !== 'all' || selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedStatus('all');
                  setSelectedPriority('all');
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="ml-3 text-teal-600 font-bold hover:underline cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping inline-block" />
              <span className="font-bold text-rose-700">STAT Row Highlighted</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Worklist Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
        {orders.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <FlaskConical className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">No Laboratory Orders Match Your Filters</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search criteria, reset active priority or status filters to view the full clinical worklist.
            </p>
            <button
              onClick={() => {
                setSelectedStatus('all');
                setSelectedPriority('all');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Order / Barcode</th>
                  <th className="py-3.5 px-4">Patient</th>
                  <th className="py-3.5 px-4">Test Panels</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Sample Status</th>
                  <th className="py-3.5 px-4">Doctor</th>
                  <th className="py-3.5 px-4">Clinical Flags</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => {
                  const isStat = order.priority === 'STAT';
                  const hasCritical = order.results.some((r) => r.flag === 'CRITICAL');
                  const hasHigh = order.results.some((r) => r.flag === 'HIGH');
                  const hasLow = order.results.some((r) => r.flag === 'LOW');

                  return (
                    <tr
                      key={order.id}
                      className={`transition-colors hover:bg-slate-50/80 ${isStat
                          ? 'bg-rose-50/50 border-l-4 border-l-rose-500'
                          : order.status === 'sample_rejected'
                            ? 'bg-slate-50/40 opacity-75'
                            : ''
                        }`}
                    >
                      {/* Barcode & ID */}
                      <td className="py-3.5 px-4 font-mono">
                        <div className="flex items-center gap-2">
                          <Barcode className="w-4 h-4 text-slate-400" />
                          <div>
                            <span className="font-bold text-slate-900 block">{order.barcode}</span>
                            <span className="text-[10px] text-slate-400 block">{order.id}</span>
                          </div>
                        </div>
                      </td>

                      {/* Patient */}
                      <td className="py-3.5 px-4">
                        <div>
                          <span className="font-bold text-slate-900 block">{order.patientName}</span>
                          <span className="text-[11px] text-slate-500 block">
                            {order.patientAge}y • {order.patientGender} • {order.patientPhone}
                          </span>
                        </div>
                      </td>

                      {/* Test Panels */}
                      <td className="py-3.5 px-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap gap-1">
                            {order.testPanelNames.map((panel, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium text-[11px]"
                              >
                                {panel}
                              </span>
                            ))}
                          </div>
                          <span className="text-[10px] text-slate-400 block">
                            {order.sampleType}
                          </span>
                        </div>
                      </td>

                      {/* Priority */}
                      <td className="py-3.5 px-4">
                        <PriorityTag priority={order.priority} size="sm" />
                      </td>

                      {/* Sample Status */}
                      <td className="py-3.5 px-4">
                        <StatusBadge status={order.status} size="sm" />
                      </td>

                      {/* Doctor */}
                      <td className="py-3.5 px-4">
                        <div>
                          <span className="font-semibold text-slate-800 block">{order.doctorName}</span>
                          <span className="text-[10px] text-slate-400 block">{order.doctorSpecialty}</span>
                        </div>
                      </td>

                      {/* Clinical Flags */}
                      <td className="py-3.5 px-4">
                        {order.results.length === 0 ? (
                          <span className="text-slate-400 text-[11px] italic">Awaiting Assays</span>
                        ) : hasCritical ? (
                          <FlagChip flag="CRITICAL" size="sm" />
                        ) : hasHigh ? (
                          <FlagChip flag="HIGH" size="sm" />
                        ) : hasLow ? (
                          <FlagChip flag="LOW" size="sm" />
                        ) : (
                          <FlagChip flag="NORMAL" size="sm" />
                        )}
                      </td>

                      {/* Action Button */}
                      <td className="py-3.5 px-4 text-right">
                        {order.status === 'ordered' || order.status === 'sample_collected' ? (
                          <button
                            onClick={() => onSelectOrder(order.id, 'sample-receiving')}
                            className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                          >
                            Receive Sample
                          </button>
                        ) : order.status === 'sample_received' || order.status === 'in_testing' ? (
                          <button
                            onClick={() => onSelectOrder(order.id, 'result-entry')}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                          >
                            Enter Results
                          </button>
                        ) : order.status === 'results_entered' ? (
                          <button
                            onClick={() => onSelectOrder(order.id, 'verification')}
                            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                          >
                            Verify & Release
                          </button>
                        ) : order.status === 'released' || order.status === 'amended' ? (
                          <button
                            onClick={() => onSelectOrder(order.id, 'report-preview')}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer inline-flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-500" />
                            <span>Report</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => onSelectOrder(order.id, 'sample-receiving')}
                            className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer"
                          >
                            Rejected Info
                          </button>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
