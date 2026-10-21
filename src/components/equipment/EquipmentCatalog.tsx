import React, { useState, useMemo } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import {
  EquipmentItem,
  EquipmentCategory,
  EquipmentCondition,
  EquipmentAvailabilityStatus,
  EquipmentType
} from '../../types/equipment';
import {
  EquipmentCategoryBadge,
  EquipmentConditionBadge,
  EquipmentAvailabilityBadge,
  EquipmentTypeBadge
} from './shared/EquipmentBadges';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  PackageCheck,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  HeartHandshake,
  ShieldCheck,
  ChevronRight,
  Info,
  Clock,
  Sparkles,
  Truck,
  RotateCcw
} from 'lucide-react';

interface EquipmentCatalogProps {
  onNavigateTab: (tab: any) => void;
  selectedItemForModal?: EquipmentItem | null;
  onClearSelectedItemModal?: () => void;
}

export const EquipmentCatalog: React.FC<EquipmentCatalogProps> = ({
  onNavigateTab,
  selectedItemForModal,
  onClearSelectedItemModal
}) => {
  const { equipment, currentUser, reserveEquipment } = useEquipmentHub();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'recent' | 'name' | 'available'>('recent');

  // Modal states
  const [activeItemDetails, setActiveItemDetails] = useState<EquipmentItem | null>(selectedItemForModal || null);
  const [reservationItem, setReservationItem] = useState<EquipmentItem | null>(null);
  const [reserveQty, setReserveQty] = useState(1);
  const [reserveDate, setReserveDate] = useState('2026-10-25');
  const [reserveDeliveryMethod, setReserveDeliveryMethod] = useState<'Self-Pickup' | 'Organization Delivery'>('Organization Delivery');
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [reservationError, setReservationError] = useState('');

  // Sync prop changes if parent selects an item
  React.useEffect(() => {
    if (selectedItemForModal) {
      setActiveItemDetails(selectedItemForModal);
    }
  }, [selectedItemForModal]);

  const categories: ('All' | EquipmentCategory)[] = [
    'All',
    'Mobility and Daily Living',
    'Monitoring and Diagnostics',
    'Respiratory Care',
    'Hospital and Clinical Equipment',
    'Rehabilitation',
    'Other Equipment'
  ];

  // Extract distinct locations
  const locations = useMemo(() => {
    const set = new Set(equipment.map(e => e.location.split(',')[0].trim()));
    return ['All', ...Array.from(set)];
  }, [equipment]);

  // Filtered and Sorted equipment
  const filteredEquipment = useMemo(() => {
    return equipment.filter(item => {
      // Search
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.model.toLowerCase().includes(searchQuery.toLowerCase());

      // Category
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;

      // Condition
      const matchCondition = selectedCondition === 'All' || item.condition === selectedCondition;

      // Availability
      const matchAvailability = selectedAvailability === 'All' || item.availabilityStatus === selectedAvailability;

      // Type
      const matchType = selectedType === 'All' || item.equipmentType === selectedType;

      // Location
      const matchLocation = selectedLocation === 'All' || item.location.includes(selectedLocation);

      return matchSearch && matchCategory && matchCondition && matchAvailability && matchType && matchLocation;
    }).sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.dateAdded || b.dateListed || 0).getTime() - new Date(a.dateAdded || a.dateListed || 0).getTime();
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'available') return b.quantityAvailable - a.quantityAvailable;
      return 0;
    });
  }, [equipment, searchQuery, selectedCategory, selectedCondition, selectedAvailability, selectedType, selectedLocation, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSelectedAvailability('All');
    setSelectedType('All');
    setSelectedLocation('All');
    setSortBy('recent');
  };

  const handleOpenReservation = (item: EquipmentItem) => {
    setReservationItem(item);
    setReserveQty(1);
    setReservationError('');
    setReservationSuccess(false);
  };

  const handleSubmitReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationItem) return;

    if (reserveQty > reservationItem.quantityAvailable) {
      setReservationError(`Cannot reserve more than the available quantity (${reservationItem.quantityAvailable} units).`);
      return;
    }
    if (reserveQty < 1) {
      setReservationError('Please select at least 1 unit to reserve.');
      return;
    }

    const success = reserveEquipment(
      reservationItem.id,
      currentUser.id,
      currentUser.name,
      reserveQty,
      reserveDate,
      reserveDeliveryMethod
    );

    if (success) {
      setReservationSuccess(true);
      setTimeout(() => {
        setReservationSuccess(false);
        setReservationItem(null);
        if (activeItemDetails?.id === reservationItem.id) {
          // Refresh active item modal quantity
          const updated = equipment.find(e => e.id === reservationItem.id);
          if (updated) setActiveItemDetails(updated);
        }
      }, 1800);
    } else {
      setReservationError('Could not process reservation. Stock may have updated.');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Search & Filter Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        
        {/* Header with Search and Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              id="equipment-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by equipment name, brand, model, or keywords (e.g., Oxygen, Wheelchair, ECG)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <label className="text-xs font-bold text-slate-600">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
            >
              <option value="recent">Recently Added</option>
              <option value="name">Name (A - Z)</option>
              <option value="available">Highest Availability</option>
            </select>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Granular Filter Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Condition</label>
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50"
            >
              <option value="All">All Conditions</option>
              <option value="New">Brand New</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Requires Inspection">Requires Inspection</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Availability</label>
            <select
              value={selectedAvailability}
              onChange={(e) => setSelectedAvailability(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50"
            >
              <option value="All">All Statuses</option>
              <option value="Available Now">Available Now</option>
              <option value="Limited Stock">Limited Stock</option>
              <option value="Temporarily Reserved">Temporarily Reserved</option>
              <option value="Pending Inspection">Pending Inspection</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Equipment Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50"
            >
              <option value="All">All Types</option>
              <option value="Donation">Direct Donation</option>
              <option value="Transfer">Facility Transfer</option>
              <option value="Loan">Temporary Loan</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Location</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Counter & Active Filters Clear */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>
            Showing <strong className="text-slate-900">{filteredEquipment.length}</strong> matching equipment items
          </span>

          {(searchQuery || selectedCategory !== 'All' || selectedCondition !== 'All' || selectedAvailability !== 'All' || selectedType !== 'All' || selectedLocation !== 'All') && (
            <button
              onClick={clearAllFilters}
              className="text-emerald-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Safety & Formal Inspection Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 flex items-start gap-3 text-xs text-sky-900">
        <ShieldCheck className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Biomedical Safety & Quality Notice: </span>
          <span>
            All items distributed through the Hub are checked against biomedical maintenance logs. Condition labels represent visual and operational assessments and do not replace certified on-site clinical installation or calibration where mandated.
          </span>
        </div>
      </div>

      {/* Equipment Cards Grid */}
      {filteredEquipment.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <PackageCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No matching equipment found</h3>
          <p className="text-xs text-slate-500">
            Try adjusting your search query, clearing filters, or submit a custom equipment request for items not in stock.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button
              onClick={clearAllFilters}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Reset Filters
            </button>
            <button
              onClick={() => onNavigateTab('request')}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm"
            >
              Submit Custom Request
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEquipment.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200/90 hover:border-emerald-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Image & Overlay Badges */}
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    <EquipmentAvailabilityBadge status={item.availabilityStatus} />
                    <EquipmentTypeBadge type={item.equipmentType} />
                  </div>
                  <div className="absolute top-3 right-3">
                    <EquipmentConditionBadge condition={item.condition} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <EquipmentCategoryBadge category={item.category} />
                      <span className="font-medium">{item.brand} {item.model}</span>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {item.name}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Stock & Location Metric strip */}
                  <div className="grid grid-cols-2 gap-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Available</span>
                      <span className="font-extrabold text-slate-900">
                        {item.quantityAvailable} {item.quantityAvailable === 1 ? 'unit' : 'units'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Location</span>
                      <span className="font-bold text-slate-800 truncate block flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{item.location.split(',')[0]}</span>
                      </span>
                    </div>
                  </div>

                  {/* Technical & Inspection Snippet */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="truncate max-w-[130px]">{item.inspectionStatus}</span>
                    </span>
                    <span className="text-slate-400">By {item.donorOrganization}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 flex items-center gap-2 mt-2">
                <button
                  id={`view-details-${item.id}`}
                  onClick={() => setActiveItemDetails(item)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-bold transition-all text-center cursor-pointer hover:bg-slate-50"
                >
                  View Details
                </button>

                <button
                  id={`reserve-btn-${item.id}`}
                  onClick={() => handleOpenReservation(item)}
                  disabled={item.quantityAvailable === 0}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    item.quantityAvailable > 0
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>{item.quantityAvailable > 0 ? 'Reserve Item' : 'Out of Stock'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Equipment Details Modal */}
      {activeItemDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
            
            {/* Modal Header */}
            <div className="relative h-56 bg-slate-100">
              <img
                src={activeItemDetails.imageUrl}
                alt={activeItemDetails.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => {
                  setActiveItemDetails(null);
                  if (onClearSelectedItemModal) onClearSelectedItemModal();
                }}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 flex items-center justify-center cursor-pointer transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 flex gap-2">
                <EquipmentAvailabilityBadge status={activeItemDetails.availabilityStatus} />
                <EquipmentConditionBadge condition={activeItemDetails.condition} />
                <EquipmentTypeBadge type={activeItemDetails.equipmentType} />
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
              <div>
                <EquipmentCategoryBadge category={activeItemDetails.category} />
                <h2 className="text-xl font-black text-slate-900 mt-1">{activeItemDetails.name}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Brand: <strong className="text-slate-800">{activeItemDetails.brand}</strong> • Model: <strong className="text-slate-800">{activeItemDetails.model}</strong> • S/N: <span className="font-mono">{activeItemDetails.serialNumber || 'N/A'}</span>
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 mb-1">Equipment Description</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{activeItemDetails.description}</p>
              </div>

              {/* Specs & Accessories */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Specifications</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{activeItemDetails.specifications}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Included Accessories</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{activeItemDetails.accessories}</p>
                </div>
              </div>

              {/* Maintenance & Safety Status */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900">Safety & Maintenance Record</h4>
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-950 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Inspection Status: {activeItemDetails.inspectionStatus}</span>
                  </div>
                  <p className="text-emerald-800/90 text-[11px]">
                    Last Verified: {activeItemDetails.lastServiceDate || 'Recently checked'} • Donor/Provider: {activeItemDetails.donorOrganization}
                  </p>
                  <p className="text-slate-500 text-[11px] pt-1">
                    Eligibility / Requirements: {activeItemDetails.eligibilityNotes}
                  </p>
                </div>
              </div>

              {/* Location & Stock details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Hub Location & Handover</span>
                  <strong className="text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {activeItemDetails.location}
                  </strong>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 block">Current Stock</span>
                  <strong className="text-emerald-700 text-sm">
                    {activeItemDetails.quantityAvailable} available ({activeItemDetails.quantityReserved} reserved)
                  </strong>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveItemDetails(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>

              <button
                id="modal-reserve-btn"
                onClick={() => {
                  const target = activeItemDetails;
                  setActiveItemDetails(null);
                  handleOpenReservation(target);
                }}
                disabled={activeItemDetails.quantityAvailable === 0}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer ${
                  activeItemDetails.quantityAvailable > 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                <PackageCheck className="w-4 h-4" />
                <span>Request / Reserve Item</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Reservation Flow Modal */}
      {reservationItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <PackageCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Equipment Reservation</h3>
                  <p className="text-[11px] text-slate-500">Fast 1-click allocation from Hub inventory</p>
                </div>
              </div>
              <button
                onClick={() => setReservationItem(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReservation} className="p-6 space-y-4">
              {reservationSuccess ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-black text-slate-900">Reservation Confirmed!</h4>
                  <p className="text-xs text-slate-600 max-w-xs mx-auto">
                    {reserveQty} unit(s) of <strong>{reservationItem.name}</strong> temporarily reserved for {currentUser.name}. An administrator will schedule handover logistics.
                  </p>
                </div>
              ) : (
                <>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="font-bold text-slate-900">{reservationItem.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {reservationItem.category} • Location: {reservationItem.location}
                    </div>
                    <div className="text-xs text-emerald-700 font-bold mt-1">
                      Available Stock: {reservationItem.quantityAvailable} units
                    </div>
                  </div>

                  {reservationError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      <span>{reservationError}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Quantity Required (Max {reservationItem.quantityAvailable})
                      </label>
                      <input
                        id="reserve-quantity-input"
                        type="number"
                        min={1}
                        max={reservationItem.quantityAvailable}
                        value={reserveQty}
                        onChange={(e) => setReserveQty(parseInt(e.target.value) || 1)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Preferred Pickup / Delivery Date
                      </label>
                      <input
                        id="reserve-date-input"
                        type="date"
                        value={reserveDate}
                        onChange={(e) => setReserveDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Handover / Delivery Preference
                      </label>
                      <select
                        value={reserveDeliveryMethod}
                        onChange={(e) => setReserveDeliveryMethod(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="Organization Delivery">Organization Handover / Hub Delivery</option>
                        <option value="Self-Pickup">Self-Pickup at Designated Depot</option>
                      </select>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 text-[11px] text-amber-900">
                      <strong>Prototype Note:</strong> Submitting a reservation temporarily holds stock in local state without financial charges.
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReservationItem(null)}
                      className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      id="confirm-reservation-btn"
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
