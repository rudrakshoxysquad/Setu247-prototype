import React, { useState, useMemo } from 'react';
import { useImaging } from '../../hooks/useImaging';
import {
  ImagingServiceItem,
  ImagingModality,
  BodyRegion
} from '../../types/imaging';
import {
  Search,
  Filter,
  Clock,
  Tag,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Eye,
  PlusCircle,
  LayoutGrid,
  List,
  X,
  FileCheck,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { ModalityBadge, ModalityIcon } from './shared/ImagingBadges';

interface ImagingServiceCatalogProps {
  onSelectServiceForOrder: (service: ImagingServiceItem) => void;
}

const ALL_MODALITIES: ImagingModality[] = [
  'X-ray / Radiography',
  'CT Scan',
  'MRI',
  'Ultrasound',
  'Mammography',
  'Nuclear Medicine',
  'DEXA Scan',
  'Interventional Radiology'
];

const ALL_BODY_REGIONS: BodyRegion[] = [
  'Head & Brain',
  'Chest & Thorax',
  'Abdomen & Pelvis',
  'Spine & Musculoskeletal',
  'Cardiovascular & Vascular',
  'Breast',
  'Obstetrics & Gynecology',
  'Dental & Maxillofacial',
  'Full Body'
];

export const ImagingServiceCatalog: React.FC<ImagingServiceCatalogProps> = ({
  onSelectServiceForOrder
}) => {
  const { getServices } = useImaging();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState<ImagingModality | 'All'>('All');
  const [selectedBodyRegion, setSelectedBodyRegion] = useState<BodyRegion | 'All'>('All');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // Details Modal state
  const [activeDetailItem, setActiveDetailItem] = useState<ImagingServiceItem | null>(null);

  // Filtered services
  const services = useMemo(() => {
    return getServices({
      search: searchTerm,
      modality: selectedModality,
      bodyRegion: selectedBodyRegion,
      availabilityOnly
    });
  }, [getServices, searchTerm, selectedModality, selectedBodyRegion, availabilityOnly]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedModality('All');
    setSelectedBodyRegion('All');
    setAvailabilityOnly(false);
  };

  const hasActiveFilters = searchTerm !== '' || selectedModality !== 'All' || selectedBodyRegion !== 'All' || availabilityOnly;

  return (
    <div className="space-y-6">
      {/* Header with Title and Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Diagnostic Imaging Service Catalog</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
              {services.length} Procedures
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse multi-modality clinical imaging examinations, CPT codes, turnaround times, and preparation protocols.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl shadow-sm self-start sm:self-auto">
          <button
            onClick={() => setViewMode('cards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${viewMode === 'cards'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Cards</span>
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${viewMode === 'table'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Compact Table</span>
          </button>
        </div>
      </div>

      {/* Modality Fast Filter Pills (Horizontal Scrollable) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        <button
          onClick={() => setSelectedModality('All')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${selectedModality === 'All'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
        >
          All Modalities
        </button>
        {ALL_MODALITIES.map(mod => (
          <button
            key={mod}
            onClick={() => setSelectedModality(mod)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${selectedModality === mod
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
          >
            <ModalityIcon modality={mod} className="w-3.5 h-3.5" />
            <span>{mod}</span>
          </button>
        ))}
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search by examination name, CPT code, or clinical condition..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Body Region Filter */}
          <div className="md:col-span-4">
            <select
              value={selectedBodyRegion}
              onChange={e => setSelectedBodyRegion(e.target.value as BodyRegion | 'All')}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 text-slate-700"
            >
              <option value="All">All Anatomical Regions</option>
              {ALL_BODY_REGIONS.map(reg => (
                <option key={reg} value={reg}>{reg}</option>
              ))}
            </select>
          </div>

          {/* Availability Checkbox & Clear Button */}
          <div className="md:col-span-3 flex items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={availabilityOnly}
                onChange={e => setAvailabilityOnly(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>Available Only</span>
            </label>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-sky-600 hover:text-sky-800 hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Service Listings */}
      {services.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No diagnostic services matched your criteria</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query, selecting "All Modalities", or clearing anatomical region filters.
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        /* Card Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <ModalityBadge modality={item.modality} />
                  <span className="font-mono text-[11px] text-slate-500 font-semibold bg-slate-100 px-2 py-0.5 rounded">
                    CPT {item.cptCode}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                    <span>Region:</span>
                    <span className="font-medium text-slate-700">{item.bodyRegion}</span>
                  </p>
                </div>

                {/* Price & Turnaround Badge */}
                <div className="flex items-baseline justify-between pt-1 border-t border-slate-100">
                  <div>
                    <span className="text-lg font-black text-slate-900">₹{item.price.toLocaleString('en-IN')}</span>
                    {item.originalPrice && (
                      <span className="text-xs text-slate-400 line-through ml-1.5">
                        ₹{item.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-600 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>TAT: {item.turnaroundTime}</span>
                  </div>
                </div>

                {/* Preparation Instructions Snippet */}
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-[11px] text-slate-600 line-clamp-2">
                  <span className="font-bold text-slate-700">Prep: </span>
                  {item.preparationInstructions}
                </div>

                {/* Fasting / Contrast Pill Indicators */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {item.fastingRequired && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      Fasting {item.fastingHours}h
                    </span>
                  )}
                  {item.contrastRequirement !== 'None' ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                      {item.contrastRequirement}
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      Non-Contrast
                    </span>
                  )}
                  <span className="text-[10px] font-medium text-slate-500 ml-auto">
                    {item.durationMinutes} mins scan
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveDetailItem(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>
                <button
                  onClick={() => onSelectServiceForOrder(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white shadow-sm transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Create Order</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Compact Table View */
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Examination</th>
                  <th className="py-3 px-4">Modality</th>
                  <th className="py-3 px-4">Region</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">TAT</th>
                  <th className="py-3 px-4">Contrast</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {services.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">CPT: {item.cptCode}</div>
                    </td>
                    <td className="py-3 px-4">
                      <ModalityBadge modality={item.modality} />
                    </td>
                    <td className="py-3 px-4 text-slate-700 font-medium">
                      {item.bodyRegion}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">
                      ₹{item.price.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {item.turnaroundTime}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.contrastRequirement !== 'None'
                          ? 'bg-sky-50 text-sky-700 border border-sky-200'
                          : 'bg-slate-100 text-slate-600'
                        }`}>
                        {item.contrastRequirement}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActiveDetailItem(item)}
                          className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-sky-600 bg-white border border-slate-200 hover:border-sky-300 rounded-lg transition-colors cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => onSelectServiceForOrder(item)}
                          className="px-2.5 py-1 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                        >
                          Order
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Examination Details Modal */}
      {activeDetailItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-5 bg-white border-b border-slate-200 text-slate-900 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <ModalityBadge modality={activeDetailItem.modality} />
                  <span className="font-mono text-xs font-semibold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                    CPT {activeDetailItem.cptCode}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {activeDetailItem.bodyRegion}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  {activeDetailItem.name}
                </h2>
              </div>
              <button
                onClick={() => setActiveDetailItem(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-500 block">Procedure Price</span>
                  <span className="text-base font-extrabold text-slate-900">₹{activeDetailItem.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-500 block">Turnaround Time</span>
                  <span className="text-base font-extrabold text-slate-900">{activeDetailItem.turnaroundTime}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-500 block">Acquisition Duration</span>
                  <span className="text-base font-extrabold text-slate-900">{activeDetailItem.durationMinutes} mins</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-500 block">Radiation Exposure</span>
                  <span className="text-base font-extrabold text-slate-900">{activeDetailItem.radiationExposure || 'None'}</span>
                </div>
              </div>

              {/* Equipment Assigned */}
              <div className="p-3 bg-sky-50/70 border border-sky-100 rounded-xl text-sky-900 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider block">Assigned Equipment</span>
                  <span className="font-semibold text-xs">{activeDetailItem.equipment}</span>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  Operational
                </span>
              </div>

              {/* Patient Preparation Instructions */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-600" />
                  Preparation Instructions & Guidelines
                </h4>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 leading-relaxed text-xs">
                  {activeDetailItem.preparationInstructions}
                </div>
              </div>

              {/* Clinical Indications */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  Primary Clinical Indications
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeDetailItem.clinicalIndications.map((ind, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-medium">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Screening Reminders & Contraindications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    Screening Reminders
                  </h4>
                  <ul className="space-y-1 bg-amber-50/50 p-3 rounded-xl border border-amber-200/80 text-amber-900 text-xs">
                    {activeDetailItem.screeningReminders.map((rem, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{rem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    Contraindications
                  </h4>
                  <ul className="space-y-1 bg-rose-50/50 p-3 rounded-xl border border-rose-200/80 text-rose-900 text-xs">
                    {activeDetailItem.contraindications.map((ci, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-rose-600 font-bold">•</span>
                        <span>{ci}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setActiveDetailItem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const s = activeDetailItem;
                  setActiveDetailItem(null);
                  onSelectServiceForOrder(s);
                }}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create Order for this Exam</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
