import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import {
  EquipmentItem,
  EquipmentDonation,
  EquipmentRequest,
  DonationStatus,
  RequestStatus,
  EquipmentCategory,
  EquipmentCondition,
  EquipmentAvailabilityStatus,
  EquipmentType
} from '../../types/equipment';
import {
  EquipmentStatusBadge,
  EquipmentCategoryBadge,
  EquipmentConditionBadge,
  EquipmentAvailabilityBadge,
  EquipmentTypeBadge
} from './shared/EquipmentBadges';
import {
  ShieldCheck,
  PackageCheck,
  Heart,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Search,
  PlusCircle,
  Archive,
  ArrowRight,
  Filter,
  Layers,
  BarChart3,
  Edit2,
  Trash2,
  Calendar,
  MapPin,
  X
} from 'lucide-react';

interface AdminManagementViewProps {
  onNavigateTab: (tab: any) => void;
  initialSubTab?: 'inventory' | 'donations' | 'requests' | 'analytics';
}

export const AdminManagementView: React.FC<AdminManagementViewProps> = ({
  onNavigateTab,
  initialSubTab = 'inventory'
}) => {
  const {
    stats,
    equipment,
    donations,
    requests,
    addEquipment,
    updateEquipment,
    archiveEquipment,
    updateDonationStatus,
    proposeRequestMatch,
    updateRequestStatus
  } = useEquipmentHub();

  const [activeSubTab, setActiveSubTab] = useState<'inventory' | 'donations' | 'requests' | 'analytics'>(initialSubTab);

  // Inventory modal states
  const [showAddListingModal, setShowAddListingModal] = useState(false);
  const [editingItem, setEditingItem] = useState<EquipmentItem | null>(null);
  const [newListingData, setNewListingData] = useState({
    name: '',
    category: 'Mobility and Daily Living' as EquipmentCategory,
    brand: '',
    model: '',
    condition: 'Excellent' as EquipmentCondition,
    availabilityStatus: 'Available Now' as EquipmentAvailabilityStatus,
    equipmentType: 'Donation' as EquipmentType,
    location: 'Bangalore Central, Karnataka',
    quantityAvailable: 2,
    quantityReserved: 0,
    description: '',
    specifications: '',
    accessories: '',
    inspectionStatus: 'Inspected & Certified Safe',
    donorOrganization: 'Prancura Biomedical Depot',
    eligibilityNotes: 'Open for all healthcare centers and home care',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600'
  });

  // Donation review modal state
  const [reviewDonation, setReviewDonation] = useState<EquipmentDonation | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');
  const [approveAsCatalogItem, setApproveAsCatalogItem] = useState(true);

  // Request matching modal state
  const [matchingRequest, setMatchingRequest] = useState<EquipmentRequest | null>(null);
  const [selectedMatchEquipmentId, setSelectedMatchEquipmentId] = useState('');

  // Filters for inventory
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryCategory, setInventoryCategory] = useState<string>('All');

  // Filtered inventory
  const filteredInventory = equipment.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
      item.brand.toLowerCase().includes(inventorySearch.toLowerCase());
    const matchCat = inventoryCategory === 'All' || item.category === inventoryCategory;
    return matchSearch && matchCat;
  });

  // Handle Add / Edit Listing
  const handleSaveListing = (e: React.FormEvent) => {
    e.preventDefault();
    const itemToSave = {
      ...newListingData,
      totalQuantity: newListingData.quantityAvailable + newListingData.quantityReserved,
      availableQuantity: newListingData.quantityAvailable,
      reservedQuantity: newListingData.quantityReserved,
      pendingInspectionQuantity: 0,
      locationCity: newListingData.location.split(',')[0]?.trim() || 'Bangalore',
      locationArea: newListingData.location.split(',')[1]?.trim() || 'Central',
      specifications: typeof newListingData.specifications === 'string' ? [newListingData.specifications] : newListingData.specifications,
      includedAccessories: newListingData.accessories ? [newListingData.accessories] : []
    };

    if (editingItem) {
      updateEquipment(editingItem.id, itemToSave);
      setEditingItem(null);
    } else {
      addEquipment(itemToSave);
      setShowAddListingModal(false);
    }
  };

  const handleOpenEdit = (item: EquipmentItem) => {
    setEditingItem(item);
    setNewListingData({
      name: item.name,
      category: item.category,
      brand: item.brand,
      model: item.model,
      condition: item.condition,
      availabilityStatus: item.availabilityStatus,
      equipmentType: item.equipmentType,
      location: item.location || `${item.locationCity}, ${item.locationArea}`,
      quantityAvailable: item.quantityAvailable ?? item.availableQuantity ?? 1,
      quantityReserved: item.quantityReserved ?? item.reservedQuantity ?? 0,
      description: item.description,
      specifications: Array.isArray(item.specifications) ? item.specifications.join('; ') : item.specifications || '',
      accessories: item.accessories || (item.includedAccessories || []).join(', '),
      inspectionStatus: item.inspectionStatus || 'Inspected & Certified Safe',
      donorOrganization: item.donorOrganization || 'Prancura Hub',
      eligibilityNotes: item.eligibilityNotes || 'Open allocation',
      imageUrl: item.imageUrl
    });
  };

  // Handle Donation Approval (Crucial Workflow step)
  const handleApproveDonation = (donation: EquipmentDonation) => {
    updateDonationStatus(
      donation.id,
      'Approved',
      adminNoteInput.trim() || 'Biomedical inspection completed. Device functional and certified safe for distribution.',
      approveAsCatalogItem
    );
    setReviewDonation(null);
    setAdminNoteInput('');
  };

  const handleRejectDonation = (donation: EquipmentDonation) => {
    updateDonationStatus(
      donation.id,
      'Rejected',
      adminNoteInput.trim() || 'Item does not meet current biomedical electrical safety standards.'
    );
    setReviewDonation(null);
    setAdminNoteInput('');
  };

  const handleMarkInspectionNeeded = (donation: EquipmentDonation) => {
    updateDonationStatus(
      donation.id,
      'Inspection Required',
      adminNoteInput.trim() || 'Awaiting secondary calibration check from clinical engineer.'
    );
    setReviewDonation(null);
    setAdminNoteInput('');
  };

  // Handle Request Match Proposal (Crucial Workflow step)
  const handleProposeMatch = () => {
    if (!matchingRequest || !selectedMatchEquipmentId) return;
    proposeRequestMatch(matchingRequest.id, selectedMatchEquipmentId);
    setMatchingRequest(null);
    setSelectedMatchEquipmentId('');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Administrator Command Console</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black">
              Equipment Resource Hub Operations
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Inspect incoming medical devices, manage warehouse inventory, execute automated matching, and coordinate healthcare distributions.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => {
                setEditingItem(null);
                setShowAddListingModal(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Inventory Item</span>
            </button>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-700/80 overflow-x-auto scrollbar-none">
          {[
            { id: 'inventory' as const, label: 'Inventory Management', count: equipment.length },
            { id: 'donations' as const, label: 'Donation Review & QA', count: stats.donationsAwaitingReview, alert: stats.donationsAwaitingReview > 0 },
            { id: 'requests' as const, label: 'Request Matching Engine', count: stats.requestsAwaitingAction },
            { id: 'analytics' as const, label: 'Reports & Analytics' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                activeSubTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    tab.alert
                      ? 'bg-amber-400 text-slate-900'
                      : activeSubTab === tab.id
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: INVENTORY MANAGEMENT */}
      {activeSubTab === 'inventory' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={inventorySearch}
                onChange={(e) => setInventorySearch(e.target.value)}
                placeholder="Filter inventory by name, brand, or model..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <select
              value={inventoryCategory}
              onChange={(e) => setInventoryCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white"
            >
              <option value="All">All Categories</option>
              <option value="Mobility and Daily Living">Mobility and Daily Living</option>
              <option value="Monitoring and Diagnostics">Monitoring and Diagnostics</option>
              <option value="Respiratory Care">Respiratory Care</option>
              <option value="Hospital and Clinical Equipment">Hospital and Clinical Equipment</option>
              <option value="Rehabilitation">Rehabilitation</option>
              <option value="Other Equipment">Other Equipment</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                <tr>
                  <th className="py-3 px-4">Equipment Item</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Condition</th>
                  <th className="py-3 px-3">Stock (Avail / Res)</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Location</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate max-w-[180px]">{item.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{item.brand} {item.model}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-600">{item.category}</td>
                    <td className="py-3 px-3">
                      <EquipmentConditionBadge condition={item.condition} />
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900">
                      <span className="text-emerald-700">{item.quantityAvailable}</span> / <span className="text-slate-400">{item.quantityReserved}</span>
                    </td>
                    <td className="py-3 px-3">
                      <EquipmentAvailabilityBadge status={item.availabilityStatus} />
                    </td>
                    <td className="py-3 px-3 text-slate-500 truncate max-w-[120px]">{item.location}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 cursor-pointer"
                        title="Edit Listing"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => archiveEquipment(item.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Archive Item"
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: DONATION REVIEW & QA */}
      {activeSubTab === 'donations' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-black text-slate-900">Incoming Equipment Donation Queue</h2>
            <p className="text-xs text-slate-500">
              Biomedical safety verification, sanitization checks, and catalog approval
            </p>
          </div>

          <div className="space-y-3">
            {donations.map((don) => (
              <div
                key={don.id}
                className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-300 hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={don.imageUrl}
                    alt={don.equipmentName}
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-black text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {don.referenceNumber}
                      </span>
                      <EquipmentCategoryBadge category={don.category} />
                      <EquipmentStatusBadge status={don.status} />
                    </div>
                    <h3 className="text-sm font-black text-slate-900">{don.equipmentName}</h3>
                    <p className="text-xs text-slate-500">
                      Donor: <strong className="text-slate-700">{don.donorName}</strong> • Brand: {don.brand} {don.model} • Qty: <strong>{don.quantity}</strong>
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Condition: <strong>{don.condition}</strong> • Functional: {don.isFunctional ? 'Yes' : 'No'} • Area: {don.area}, {don.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    id={`review-donation-btn-${don.id}`}
                    onClick={() => {
                      setReviewDonation(don);
                      setAdminNoteInput(don.adminNotes || '');
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Review & Validate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: REQUEST MATCHING ENGINE */}
      {activeSubTab === 'requests' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-black text-slate-900">Equipment Request & Allocation Engine</h2>
            <p className="text-xs text-slate-500">
              Match clinical requests with available inspected warehouse inventory
            </p>
          </div>

          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-sky-300 hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-black text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {req.referenceNumber}
                    </span>
                    <EquipmentCategoryBadge category={req.category} />
                    <EquipmentStatusBadge status={req.status} />
                  </div>
                  <h3 className="text-sm font-black text-slate-900">{req.equipmentNameOrSpec}</h3>
                  <p className="text-xs text-slate-600">
                    Requester: <strong>{req.requesterName}</strong> ({req.requesterType}) • Qty: <strong>{req.quantityRequired}</strong> • Setting: {req.intendedSetting}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Location: {req.preferredLocation} • Required By: <span className="font-bold text-rose-600">{req.requiredByDate}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {req.status === 'Submitted' || req.status === 'Under Review' || req.status === 'Matching Equipment' ? (
                    <button
                      id={`match-request-btn-${req.id}`}
                      onClick={() => {
                        setMatchingRequest(req);
                        // Pick first available matching item as default
                        const match = equipment.find(e => e.quantityAvailable > 0 && e.category === req.category);
                        setSelectedMatchEquipmentId(match ? match.id : (equipment[0]?.id || ''));
                      }}
                      className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{req.matchedEquipmentId ? 'Reassign Match' : 'Propose Equipment Match'}</span>
                    </button>
                  ) : req.status === 'Approved' ? (
                    <button
                      onClick={() => updateRequestStatus(req.id, 'Ready for Collection', 'Inspected and packaged at Hub dispatch bay.')}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      Mark Ready for Dispatch
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: REPORTS & ANALYTICS */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-bold text-slate-500">Equipment By Category</span>
              <div className="space-y-2 mt-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-700 mb-1">
                    <span>Mobility & Daily Living</span>
                    <strong>42%</strong>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-slate-700 mb-1">
                    <span>Respiratory Care</span>
                    <strong>28%</strong>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-sky-500 h-2 rounded-full" style={{ width: '28%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-slate-700 mb-1">
                    <span>Hospital & Clinical Equipment</span>
                    <strong>18%</strong>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '18%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-slate-700 mb-1">
                    <span>Monitoring & Diagnostics</span>
                    <strong>12%</strong>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: '12%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-bold text-slate-500">Request Fulfillment Rate</span>
              <div className="mt-3 text-center py-4">
                <div className="text-4xl font-black text-emerald-600">89.4%</div>
                <p className="text-xs text-slate-500 mt-1">Average turnaround: 3.2 days</p>
                <div className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-full mt-3">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+14% fulfillment efficiency this quarter</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-bold text-slate-500">Biomedical Safety QA</span>
              <div className="mt-3 space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-900 flex justify-between items-center">
                  <span>Passed Electrical QA</span>
                  <strong>94 items</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-900 flex justify-between items-center">
                  <span>Pending Recalibration</span>
                  <strong>4 items</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50 text-rose-900 flex justify-between items-center">
                  <span>Failed / Salvage Only</span>
                  <strong>2 items</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Review & Approve Donation (Critical End-to-End Workflow) */}
      {reviewDonation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-black text-slate-900">Biomedical Inspection & Validation</h3>
              </div>
              <button
                onClick={() => setReviewDonation(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto text-xs">
              <div className="flex items-start gap-3.5">
                <img
                  src={reviewDonation.imageUrl}
                  alt={reviewDonation.equipmentName}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                />
                <div>
                  <h4 className="text-base font-black text-slate-900">{reviewDonation.equipmentName}</h4>
                  <p className="text-slate-500">
                    Category: {reviewDonation.category} • Brand: {reviewDonation.brand} {reviewDonation.model}
                  </p>
                  <p className="text-slate-700 font-bold mt-1">
                    Offered Quantity: {reviewDonation.quantity} unit(s)
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900">Safety & Functional Self-Report:</div>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div>Condition: <strong>{reviewDonation.condition}</strong></div>
                  <div>Functional: <strong>{reviewDonation.isFunctional ? 'Yes' : 'No'}</strong></div>
                  <div>Last Serviced: {reviewDonation.lastServiceDate || 'Unknown'}</div>
                  <div>Serial No: {reviewDonation.serialNumber || 'N/A'}</div>
                </div>
                {reviewDonation.knownDefects && (
                  <div className="pt-1 text-slate-600">
                    <strong>Reported Wear / Defects:</strong> {reviewDonation.knownDefects}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Administrator / Biomedical Inspection Notes</label>
                <textarea
                  id="admin-inspection-notes"
                  rows={2}
                  value={adminNoteInput}
                  onChange={(e) => setAdminNoteInput(e.target.value)}
                  placeholder="Enter biomedical calibration findings, test results, and sanitization confirmation..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                <label className="flex items-start gap-2 cursor-pointer text-xs font-bold text-emerald-950">
                  <input
                    type="checkbox"
                    checked={approveAsCatalogItem}
                    onChange={(e) => setApproveAsCatalogItem(e.target.checked)}
                    className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>
                    Approve and immediately publish to Public Equipment Catalog as Available Now
                  </span>
                </label>
                <p className="text-[11px] text-emerald-800 ml-5 mt-0.5">
                  When enabled, this creates an active catalog listing and makes it available for immediate requester matching.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => handleRejectDonation(reviewDonation)}
                className="px-3.5 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs cursor-pointer"
              >
                Reject Donation
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => handleMarkInspectionNeeded(reviewDonation)}
                  className="px-4 py-2 rounded-xl border border-amber-300 text-amber-800 font-bold text-xs hover:bg-amber-50 cursor-pointer"
                >
                  Mark Inspection Needed
                </button>
                <button
                  id="admin-approve-donation-btn"
                  onClick={() => handleApproveDonation(reviewDonation)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  Approve & Certify Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Propose Request Match (Critical End-to-End Workflow) */}
      {matchingRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-600" />
                <h3 className="text-sm font-black text-slate-900">Equipment Matching Engine</h3>
              </div>
              <button
                onClick={() => setMatchingRequest(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 space-y-1">
                <span className="text-[10px] font-bold text-sky-600 uppercase">Incoming Request</span>
                <h4 className="font-bold text-slate-900 text-sm">{matchingRequest.equipmentNameOrSpec}</h4>
                <p className="text-slate-600">
                  Requester: <strong>{matchingRequest.requesterName}</strong> • Category: {matchingRequest.category} • Required: {matchingRequest.quantityRequired} unit(s)
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Select Available Warehouse Listing to Propose:
                </label>
                <select
                  id="match-equipment-select"
                  value={selectedMatchEquipmentId}
                  onChange={(e) => setSelectedMatchEquipmentId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {equipment
                    .filter(e => e.quantityAvailable > 0)
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} ({item.brand}) - {item.quantityAvailable} avail - {item.condition} [{item.location}]
                      </option>
                    ))}
                </select>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-[11px]">
                <strong>Matching Algorithm Rationale:</strong> Proposing this item will send an instant notification to <strong>{matchingRequest.requesterName}</strong>. Once they click 'Accept Match', handover logistics are scheduled.
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                onClick={() => setMatchingRequest(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="confirm-propose-match-btn"
                onClick={handleProposeMatch}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Propose Match to Requester</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Add / Edit Inventory Listing */}
      {(showAddListingModal || editingItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="text-sm font-black text-slate-900">
                {editingItem ? 'Edit Equipment Listing' : 'Add New Inventory Item'}
              </h3>
              <button
                onClick={() => {
                  setShowAddListingModal(false);
                  setEditingItem(null);
                }}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveListing} className="p-6 space-y-3.5 max-h-[65vh] overflow-y-auto text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Equipment Name *</label>
                <input
                  type="text"
                  value={newListingData.name}
                  onChange={(e) => setNewListingData({ ...newListingData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newListingData.category}
                    onChange={(e) => setNewListingData({ ...newListingData, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  >
                    <option value="Mobility and Daily Living">Mobility and Daily Living</option>
                    <option value="Monitoring and Diagnostics">Monitoring and Diagnostics</option>
                    <option value="Respiratory Care">Respiratory Care</option>
                    <option value="Hospital and Clinical Equipment">Hospital and Clinical Equipment</option>
                    <option value="Rehabilitation">Rehabilitation</option>
                    <option value="Other Equipment">Other Equipment</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Condition</label>
                  <select
                    value={newListingData.condition}
                    onChange={(e) => setNewListingData({ ...newListingData, condition: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  >
                    <option value="New">New</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Requires Inspection">Requires Inspection</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Brand</label>
                  <input
                    type="text"
                    value={newListingData.brand}
                    onChange={(e) => setNewListingData({ ...newListingData, brand: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Model</label>
                  <input
                    type="text"
                    value={newListingData.model}
                    onChange={(e) => setNewListingData({ ...newListingData, model: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Available Quantity</label>
                  <input
                    type="number"
                    min={0}
                    value={newListingData.quantityAvailable}
                    onChange={(e) => setNewListingData({ ...newListingData, quantityAvailable: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={newListingData.location}
                    onChange={(e) => setNewListingData({ ...newListingData, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newListingData.description}
                  onChange={(e) => setNewListingData({ ...newListingData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 -mx-6 -mb-6 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddListingModal(false);
                    setEditingItem(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md"
                >
                  Save Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
