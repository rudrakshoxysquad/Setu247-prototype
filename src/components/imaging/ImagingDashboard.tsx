import React from 'react';
import { useImaging } from '../../hooks/useImaging';
import {
  FileText,
  Calendar,
  Activity,
  Clock,
  CheckCircle2,
  AlertTriangle,
  PlusCircle,
  Search,
  Eye,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Radio,
  Scan,
  User,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { ModalityBadge, PriorityBadge, ImagingStatusBadge } from './shared/ImagingBadges';
import { ImagingOrder, ImagingAppointment } from '../../types/imaging';

interface ImagingDashboardProps {
  onNavigateTab: (tab: 'dashboard' | 'catalog' | 'create-order' | 'schedule' | 'worklist') => void;
  onSelectOrder?: (order: ImagingOrder) => void;
  onSelectAppointment?: (apt: ImagingAppointment) => void;
}

export const ImagingDashboard: React.FC<ImagingDashboardProps> = ({
  onNavigateTab,
  onSelectOrder,
  onSelectAppointment
}) => {
  const { stats, orders, appointments, activity, utilization, checkInPatient } = useImaging();

  // Urgent queue: STAT and Urgent orders not yet completed
  const urgentOrders = orders.filter(
    o => (o.priority === 'STAT' || o.priority === 'Urgent') && o.status !== 'completed' && o.status !== 'cancelled'
  );

  // Reports awaiting review: status === 'report_pending'
  const reportsAwaitingReview = orders.filter(o => o.status === 'report_pending');

  // Recent imaging orders (top 5)
  const recentOrders = orders.slice(0, 5);

  // Upcoming appointments (scheduled or checked_in today)
  const upcomingAppointments = appointments
    .filter(a => a.status === 'scheduled' || a.status === 'checked_in')
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top Banner / Department Header */}
      <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-card border border-slate-200/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-sky-600" />
                DICOM / PACS Level 3 Connected
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                All 8 Modalities Online
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
              Diagnostic Imaging Department Dashboard
            </h1>
            <p className="text-slate-500 text-sm mt-1 max-w-2xl">
              Real-time departmental oversight, multi-modality acquisition worklist, PACS reporting pipeline, and clinical order routing.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => onNavigateTab('create-order')}
              className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-sky-600/20 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Imaging Order</span>
            </button>
            <button
              onClick={() => onNavigateTab('schedule')}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-sky-600" />
              <span>Schedule Exam</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards (Responsive 5-grid) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
        {/* Total Orders */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>Total Imaging Orders</span>
            <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-800">{stats.totalOrders}</div>
          <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-600 font-bold">Live</span> updated demo count
          </p>
        </div>

        {/* Scheduled Examinations */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>Scheduled Exams</span>
            <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-sky-600">{stats.scheduledExaminations}</div>
          <p className="text-[11px] text-slate-500 mt-1">Confirmed appointments</p>
        </div>

        {/* In-Progress Examinations */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>In-Progress Scans</span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Activity className="w-4 h-4 animate-pulse" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-600">{stats.inProgressExaminations}</div>
          <p className="text-[11px] text-slate-500 mt-1">Active on gantry/table</p>
        </div>

        {/* Reports Pending */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>Reports Pending</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600">{stats.reportsPending}</div>
          <p className="text-[11px] text-slate-500 mt-1">Awaiting radiologist review</p>
        </div>

        {/* Reports Completed */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>Reports Completed</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">{stats.reportsCompleted}</div>
          <p className="text-[11px] text-slate-500 mt-1">Verified & signed off</p>
        </div>
      </div>

      {/* Quick Action Navigation Bar */}
      <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 px-2">Quick Actions:</span>
          <div className="flex items-center gap-2 flex-wrap flex-1 justify-end">
            <button
              onClick={() => onNavigateTab('create-order')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Create Imaging Order</span>
            </button>
            <button
              onClick={() => onNavigateTab('schedule')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Examination</span>
            </button>
            <button
              onClick={() => onNavigateTab('worklist')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>View Imaging Worklist</span>
            </button>
            <button
              onClick={() => onNavigateTab('catalog')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Browse Services</span>
            </button>
            <button
              onClick={() => onNavigateTab('worklist')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Reports</span>
            </button>
          </div>
        </div>
      </div>

      {/* Urgent Examination Queue & Reports Awaiting Review */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Examination Queue */}
        <div className="bg-white rounded-xl border border-rose-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-rose-50/70 border-b border-rose-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
              <h2 className="text-sm font-bold text-rose-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Urgent Examination Queue
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">
              {urgentOrders.length} Cases Requiring Fast-Track
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[330px] overflow-y-auto">
            {urgentOrders.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No urgent examinations currently in queue.
              </div>
            ) : (
              urgentOrders.map(order => (
                <div key={order.id} className="p-3.5 hover:bg-rose-50/30 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-800">{order.id}</span>
                        <PriorityBadge priority={order.priority} />
                        <ModalityBadge modality={order.modality} />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{order.examinationName}</h4>
                      <p className="text-xs text-slate-600 line-clamp-1">
                        <span className="font-medium text-slate-700">Patient:</span> {order.patientName} ({order.patientAge}y, {order.patientGender}) • Indication: {order.clinicalIndication}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <ImagingStatusBadge status={order.status} />
                      <button
                        onClick={() => {
                          if (onSelectOrder) onSelectOrder(order);
                          onNavigateTab('worklist');
                        }}
                        className="text-xs font-semibold text-rose-700 hover:text-rose-900 hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>View</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Reports Awaiting Review */}
        <div className="bg-white rounded-xl border border-amber-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-amber-50/70 border-b border-amber-200/80 flex items-center justify-between">
            <h2 className="text-sm font-bold text-amber-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              Reports Awaiting Radiologist Review
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
              {reportsAwaitingReview.length} Pending Sign-off
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[330px] overflow-y-auto">
            {reportsAwaitingReview.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                All imaging reports are up-to-date and signed off.
              </div>
            ) : (
              reportsAwaitingReview.map(order => (
                <div key={order.id} className="p-3.5 hover:bg-amber-50/30 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-800">{order.id}</span>
                        <ModalityBadge modality={order.modality} />
                        <span className="text-[11px] text-slate-500 font-medium">Dr. Ref: {order.referringDoctorName}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{order.examinationName}</h4>
                      <p className="text-xs text-slate-500">
                        {order.patientName} • Completed on {order.equipment}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className="text-xs font-medium text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded">
                        Draft Ready
                      </span>
                      <button
                        onClick={() => {
                          if (onSelectOrder) onSelectOrder(order);
                          onNavigateTab('worklist');
                        }}
                        className="text-xs font-semibold text-sky-600 hover:text-sky-800 hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>Review & Sign</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Upcoming Appointments & Recent Imaging Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky-600" />
                Upcoming Appointments Today
              </h2>
              <p className="text-xs text-slate-500">Scheduled patient arrivals and acquisition slots</p>
            </div>
            <button
              onClick={() => onNavigateTab('schedule')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-800 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Full Calendar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {upcomingAppointments.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No appointments remaining for today.
              </div>
            ) : (
              upcomingAppointments.map(apt => (
                <div key={apt.id} className="p-3.5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 text-center shrink-0">
                      <div className="text-xs font-bold text-sky-700 bg-sky-50 py-1 rounded border border-sky-100">
                        {apt.appointmentTime}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">{apt.patientName}</span>
                        <span className="text-[11px] text-slate-500">({apt.patientAge}y, {apt.patientGender})</span>
                        <ModalityBadge modality={apt.modality} />
                      </div>
                      <p className="text-xs text-slate-600 font-medium">{apt.examinationName}</p>
                      <p className="text-[11px] text-slate-400 truncate max-w-xs">{apt.equipment}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <ImagingStatusBadge status={apt.status} />
                    {apt.status === 'scheduled' && (
                      <button
                        onClick={() => checkInPatient(apt.id)}
                        className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
                      >
                        Check In
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Imaging Orders */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-sky-600" />
                Recent Imaging Orders
              </h2>
              <p className="text-xs text-slate-500">Newly placed requests from hospital wards & OPD</p>
            </div>
            <button
              onClick={() => onNavigateTab('worklist')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-800 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {recentOrders.map(order => (
              <div key={order.id} className="p-3.5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-800">{order.id}</span>
                    <PriorityBadge priority={order.priority} />
                    <ModalityBadge modality={order.modality} />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">{order.examinationName}</h4>
                  <p className="text-[11px] text-slate-500">
                    Patient: <span className="text-slate-700 font-medium">{order.patientName}</span> • Ref: {order.referringDoctorName}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <ImagingStatusBadge status={order.status} />
                  <span className="text-[11px] text-slate-400">
                    {order.preferredDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modality Utilization Overview & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Modality Utilization Overview (2 Columns) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-sky-600" />
                Modality Equipment & Suite Utilization
              </h2>
              <p className="text-xs text-slate-500">Daily throughput capacity, active gantries, and peak workload distribution</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              Overall: 82% Avg Load
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {utilization.map(item => (
              <div key={item.modality} className="p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-800">{item.modality}</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${item.utilizationPct >= 90 ? 'bg-rose-100 text-rose-700' :
                      item.utilizationPct >= 75 ? 'bg-emerald-100 text-emerald-800' :
                        'bg-slate-100 text-slate-700'
                    }`}>
                    {item.utilizationPct}% Utilized
                  </span>
                </div>

                {/* Clean Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${item.utilizationPct >= 90 ? 'bg-gradient-to-r from-amber-500 to-rose-500' :
                        item.utilizationPct >= 75 ? 'bg-gradient-to-r from-teal-500 to-emerald-500' :
                          'bg-gradient-to-r from-indigo-500 to-sky-500'
                      }`}
                    style={{ width: `${item.utilizationPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{item.activeScanners} Scanner(s) Online</span>
                  <span>{item.scansToday} Scans Run Today</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Log (1 Column) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-sky-600" />
              Live Department Activity
            </h2>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>

          <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
            {activity.map(act => (
              <div key={act.id} className="flex items-start gap-2.5 text-xs">
                <span className="font-mono text-[11px] text-slate-400 shrink-0 mt-0.5">{act.time}</span>
                <div className="space-y-0.5">
                  <span className={`font-bold inline-block ${act.type === 'urgent' ? 'text-rose-600' :
                      act.type === 'checkin' ? 'text-blue-600' :
                        act.type === 'verified' ? 'text-emerald-600' :
                          'text-slate-800'
                    }`}>
                    {act.event}
                  </span>
                  <p className="text-slate-600 leading-snug">{act.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
