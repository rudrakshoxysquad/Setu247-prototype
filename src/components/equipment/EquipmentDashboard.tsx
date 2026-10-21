import React from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentCategoryBadge, EquipmentConditionBadge, EquipmentAvailabilityBadge, EquipmentTypeBadge } from './shared/EquipmentBadges';
import { EquipmentItem } from '../../types/equipment';
import {
  PackageCheck,
  Heart,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingUp,
  MapPin,
  Flame,
  ShieldCheck,
  Sparkles,
  Search,
  PlusCircle,
  Truck,
  RotateCcw,
  Building2,
  Calendar
} from 'lucide-react';

interface EquipmentDashboardProps {
  onNavigateTab: (tab: any) => void;
  onSelectItemForDetails: (item: EquipmentItem) => void;
}

export const EquipmentDashboard: React.FC<EquipmentDashboardProps> = ({
  onNavigateTab,
  onSelectItemForDetails
}) => {
  const { stats, currentUser, equipment, donations, requests, handovers } = useEquipmentHub();

  const isDonor = currentUser.role === 'donor';
  const isRequester = currentUser.role === 'requester';
  const isAdmin = currentUser.role === 'admin';
  const isOrg = currentUser.role === 'hospital' || currentUser.role === 'ngo' || currentUser.role === 'provider';

  // Derived user specific items
  const userDonations = donations.filter(d => d.donorId === currentUser.id);
  const userRequests = requests.filter(r => r.requesterId === currentUser.id);

  // High demand equipment items
  const highDemandItems = equipment.filter(e => 
    e.category === 'Respiratory Care' || 
    e.category === 'Hospital and Clinical Equipment' ||
    e.name.includes('Wheelchair')
  ).slice(0, 3);

  // Recently approved or listed items
  const recentItems = [...equipment].sort((a, b) => new Date(b.dateAdded || b.dateListed || 0).getTime() - new Date(a.dateAdded || a.dateListed || 0).getTime()).slice(0, 4);

  return (
    <div className="space-y-6">
      
      {/* Welcome & Role Context Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-emerald-100 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{currentUser.role === 'admin' ? 'Administrator Hub Dashboard' : `Active Persona: ${currentUser.name}`}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black">
              Welcome back, {currentUser.name.split(' ')[0]}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-xl">
              {isAdmin && "Manage incoming equipment donations, biomedical safety inspections, matching algorithms, and logistics."}
              {isDonor && "Track your donated medical equipment, biomedical inspection reports, and delivery handovers to recipients."}
              {isRequester && "Find life-saving equipment, submit requests for care facilities or home use, and track scheduled deliveries."}
              {isOrg && `Managing institutional equipment distribution and requests for ${currentUser.organizationName || 'your healthcare organization'}.`}
            </p>
          </div>

          {/* Quick Action Button Group */}
          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onNavigateTab('catalog')}
              className="px-4 py-2.5 rounded-xl bg-white text-emerald-800 text-xs font-bold hover:bg-emerald-50 shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-4 h-4 text-emerald-600" />
              <span>Browse Catalog</span>
            </button>

            {(!isAdmin) && (
              <button
                onClick={() => onNavigateTab('donate')}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Donate Equipment</span>
              </button>
            )}

            {(!isAdmin) && (
              <button
                onClick={() => onNavigateTab('request')}
                className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                <span>Request Equipment</span>
              </button>
            )}

            {isAdmin && (
              <button
                onClick={() => onNavigateTab('donations-admin')}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-black shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-slate-900" />
                <span>Review Donations ({stats.donationsAwaitingReview})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Role-Adapted Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        
        {/* Card 1: Available Equipment */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold text-slate-600">Available Equipment</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <PackageCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{stats.availableEquipment} <span className="text-xs font-semibold text-slate-400">units</span></div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>Ready for immediate dispatch</span>
            </div>
          </div>
        </div>

        {/* Card 2: Donations */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold text-slate-600">
              {isAdmin ? "Donations Awaiting Review" : "My Active Donations"}
            </span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">
              {isAdmin ? stats.donationsAwaitingReview : userDonations.length}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              {isAdmin ? "Pending biomedical check" : "Submitted by your account"}
            </div>
          </div>
        </div>

        {/* Card 3: Requests */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold text-slate-600">
              {isAdmin ? "Requests Pending Match" : "My Active Requests"}
            </span>
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">
              {isAdmin ? stats.requestsAwaitingAction : userRequests.length}
            </div>
            <div className="text-[11px] text-sky-600 font-semibold mt-0.5">
              {isAdmin ? `${stats.activeRequests} total requests active` : "Track status in real-time"}
            </div>
          </div>
        </div>

        {/* Card 4: Fulfilled / Distributed */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold text-slate-600">Distributions Fulfilled</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{stats.requestsFulfilled}</div>
            <div className="text-[11px] text-purple-600 font-semibold mt-0.5">
              Across 8 partner hospitals
            </div>
          </div>
        </div>

        {/* Card 5: Items Awaiting Review/Inspection */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col justify-between col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold text-slate-600">Pending Safety Inspection</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-amber-600">{stats.itemsAwaitingReview}</div>
            <div className="text-[11px] text-amber-700 font-semibold mt-0.5">
              Biomedical QA validation
            </div>
          </div>
        </div>
      </div>

      {/* High Demand Alert Banner */}
      <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xs font-black text-amber-950 flex items-center gap-1.5">
              <span>High Priority Equipment in Urgent Demand</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 text-[10px] font-bold">Priority Tier 1</span>
            </h2>
            <p className="text-xs text-amber-800/90 mt-0.5">
              Partner clinics and post-op patients currently need Oxygen Concentrators, Electric Hospital Beds, and Manual Wheelchairs.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigateTab('donate')}
          className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1 cursor-pointer flex-shrink-0"
        >
          <span>Donate Critical Item</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid: Recently Added Equipment & Hub Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Recently Added Equipment Catalog Preview */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-black text-slate-900">Recently Approved & Listed Equipment</h2>
              <p className="text-xs text-slate-500">Verified by Hub biomedical engineering team</p>
            </div>
            <button
              onClick={() => onNavigateTab('catalog')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
            >
              <span>View All ({equipment.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recentItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all p-3.5 flex flex-col justify-between group bg-slate-50/40"
              >
                <div>
                  <div className="relative h-32 rounded-xl overflow-hidden mb-3 bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 flex gap-1">
                      <EquipmentAvailabilityBadge status={item.availabilityStatus} />
                    </div>
                    <div className="absolute top-2 right-2">
                      <EquipmentConditionBadge condition={item.condition} />
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{item.category}</span>
                  </div>
                  <h3 className="text-xs font-black text-slate-900 line-clamp-1">{item.name}</h3>
                  <p className="text-[11px] text-slate-600 line-clamp-2 mt-1">{item.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-200 mt-3 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.location}</span>
                  </div>
                  <button
                    onClick={() => onSelectItemForDetails(item)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Logistics & Handover Activity */}
        <div className="space-y-4">
          
          {/* Nearby Availability Panel */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
            <h2 className="text-sm font-black text-slate-900 mb-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Regional Equipment Distribution</span>
            </h2>
            <p className="text-xs text-slate-500 mb-3">Nearby community health centers & verified hubs</p>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">Bangalore Central Hub</div>
                  <div className="text-[10px] text-slate-500">Victoria Hospital Campus</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">14 Available</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">Whitefield Clinical Depot</div>
                  <div className="text-[10px] text-slate-500">St. Jude Health Center</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">8 Available</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">Indiranagar NGO Center</div>
                  <div className="text-[10px] text-slate-500">Community Aid Dispensary</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold">5 Available</span>
              </div>
            </div>
          </div>

          {/* Active Handover Status Snippet */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-sky-600" />
                <span>Logistics Handover Feed</span>
              </h2>
              <button
                onClick={() => onNavigateTab('handover')}
                className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
              >
                View Logistics
              </button>
            </div>

            <div className="space-y-3">
              {handovers.slice(0, 3).map((h) => (
                <div key={h.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 truncate max-w-[140px]">{h.equipmentName}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800">
                      {h.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span>{h.collectionType} • {h.scheduledDate}</span>
                    <span className="font-medium text-slate-700">{h.area}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
