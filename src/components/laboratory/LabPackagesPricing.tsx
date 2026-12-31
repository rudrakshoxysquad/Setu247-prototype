import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabPackage, LabParameterDefinition } from '../../types/laboratory';
import {
  Tag,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  FlaskConical,
  Percent,
  Check,
  Edit2,
  Trash2,
  AlertCircle,
  HelpCircle,
  Layers,
  ArrowRight,
  ShieldCheck,
  SlidersHorizontal,
  X
} from 'lucide-react';

export const LabPackagesPricing: React.FC = () => {
  const { showToast } = usePlatform();
  const [packages, setPackages] = useState<LabPackage[]>(labService.getPackages());
  const [catalog, setCatalog] = useState<LabParameterDefinition[]>(labService.getCatalog());

  const [activeView, setActiveView] = useState<'packages' | 'individual_tests'>('packages');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected package for details modal
  const [inspectPackage, setInspectPackage] = useState<LabPackage | null>(null);

  // New/Edit Package Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<Partial<LabPackage>>({});

  // Individual test pricing quick edit
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [editPriceVal, setEditPriceVal] = useState<number>(0);

  const refreshData = () => {
    setPackages(labService.getPackages());
    setCatalog(labService.getCatalog());
  };

  const filteredPackages = packages.filter((pkg) => {
    if (selectedCategory !== 'all' && pkg.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        pkg.title.toLowerCase().includes(q) ||
        pkg.subtitle.toLowerCase().includes(q) ||
        pkg.testsIncluded.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const filteredCatalog = catalog.filter((test) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        test.name.toLowerCase().includes(q) ||
        test.code.toLowerCase().includes(q) ||
        test.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenAddPackage = () => {
    setEditingPkg({
      id: `pkg-${Date.now()}`,
      title: '',
      subtitle: '',
      category: 'Full Body',
      testCount: 20,
      testsIncluded: ['Complete Blood Count (CBC)', 'Lipid Profile', 'Fasting Blood Sugar'],
      price: 999,
      originalPrice: 1999,
      discountPercent: 50,
      fastingRequired: true,
      fastingHours: 10,
      tatHours: 8,
      homeCollectionEligible: true,
      sampleTypes: ['Venous Blood (Serum & EDTA)'],
      description: 'Comprehensive preventive health evaluation panel.'
    });
    setIsEditModalOpen(true);
  };

  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg.title?.trim() || !editingPkg.price) {
      showToast('warning', 'Missing Details', 'Package title and price are required.');
      return;
    }

    const pkgToSave: LabPackage = {
      id: editingPkg.id || `pkg-${Date.now()}`,
      title: editingPkg.title.trim(),
      subtitle: editingPkg.subtitle?.trim() || 'Comprehensive Diagnostic Profile',
      category: (editingPkg.category as any) || 'Full Body',
      testCount: Number(editingPkg.testCount) || 15,
      testsIncluded: editingPkg.testsIncluded || ['Complete Blood Count (CBC)', 'Fasting Blood Sugar'],
      price: Number(editingPkg.price),
      originalPrice: Number(editingPkg.originalPrice) || Number(editingPkg.price) * 2,
      discountPercent: Number(editingPkg.discountPercent) || 50,
      fastingRequired: editingPkg.fastingRequired ?? true,
      fastingHours: Number(editingPkg.fastingHours) || 10,
      tatHours: Number(editingPkg.tatHours) || 8,
      homeCollectionEligible: editingPkg.homeCollectionEligible ?? true,
      sampleTypes: editingPkg.sampleTypes || ['Blood (Serum & EDTA)'],
      popularBadge: editingPkg.popularBadge,
      description: editingPkg.description || 'Health evaluation package.'
    };

    labService.savePackage(pkgToSave);
    refreshData();
    setIsEditModalOpen(false);
    showToast('success', 'Health Package Saved', `Updated configuration for "${pkgToSave.title}".`);
  };

  const handleDeletePackage = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove the health package "${name}"?`)) {
      labService.deletePackage(id);
      refreshData();
      showToast('info', 'Package Removed', `Package removed from active catalog.`);
    }
  };

  const handleSaveTestPrice = (test: LabParameterDefinition) => {
    const updated = { ...test, price: editPriceVal };
    labService.saveCatalogItem(updated);
    setEditingTestId(null);
    refreshData();
    showToast('success', 'Price Updated', `${test.name} standard rate set to ₹${editPriceVal}.`);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-100 text-sky-800">
              Diagnostic Commercials
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Transparent Healthcare Pricing</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Packages & Test Pricing Management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage comprehensive health screening packages, promotional discounts, and individual parameter price masters.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveView('packages')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeView === 'packages' ? 'bg-white text-sky-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Health Packages ({packages.length})
            </button>
            <button
              onClick={() => setActiveView('individual_tests')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeView === 'individual_tests' ? 'bg-white text-sky-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Individual Tests ({catalog.length})
            </button>
          </div>

          {activeView === 'packages' && (
            <button
              onClick={handleOpenAddPackage}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Package</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeView === 'packages'
                ? 'Search packages by title, organ profile, or included tests...'
                : 'Search individual parameters (e.g. Hb, Creatinine, Lipid, TSH)...'
            }
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
          />
        </div>

        {activeView === 'packages' && (
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
            {['all', 'Full Body', 'Cardiac', 'Diabetes & Renal', 'Women Wellness', 'Senior Citizen'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: HEALTH PACKAGES GRID */}
      {activeView === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between relative group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                    {pkg.category}
                  </span>
                  {pkg.popularBadge && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                      {pkg.popularBadge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {pkg.subtitle}
                </p>

                {/* Key Metrics Pill */}
                <div className="grid grid-cols-3 gap-2 my-4 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Includes</span>
                    <span className="text-xs font-black text-sky-700">{pkg.testCount} Tests</span>
                  </div>
                  <div className="border-x border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Report in</span>
                    <span className="text-xs font-bold text-slate-800">{pkg.tatHours} hrs</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Fasting</span>
                    <span className="text-xs font-bold text-slate-800">
                      {pkg.fastingRequired ? `${pkg.fastingHours || 10}h Fast` : 'Not Required'}
                    </span>
                  </div>
                </div>

                {/* Included Tests List Preview */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                    Core Inclusions
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {pkg.testsIncluded.slice(0, 4).map((test, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
                      >
                        {test}
                      </span>
                    ))}
                    {pkg.testsIncluded.length > 4 && (
                      <button
                        onClick={() => setInspectPackage(pkg)}
                        className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 text-[11px] font-bold cursor-pointer hover:bg-sky-100"
                      >
                        +{pkg.testsIncluded.length - 4} more
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Price & Actions Footer */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-black text-slate-900">₹{pkg.price}</span>
                    <span className="text-xs text-slate-400 line-through">₹{pkg.originalPrice}</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold block">
                    Save {pkg.discountPercent}% OFF Standard Rates
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setEditingPkg(pkg);
                      setIsEditModalOpen(true);
                    }}
                    title="Edit Package"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeletePackage(pkg.id, pkg.title)}
                    title="Delete Package"
                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setInspectPackage(pkg)}
                    className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-xs transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: INDIVIDUAL TESTS PRICING MASTER */}
      {activeView === 'individual_tests' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">
              Master Price List for Clinical Assays & Individual Parameters
            </span>
            <span className="text-xs text-slate-400">Total Catalog Items: {catalog.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Test Code</th>
                  <th className="py-3 px-4">Parameter Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Sample Type</th>
                  <th className="py-3 px-4">TAT</th>
                  <th className="py-3 px-4">Fasting</th>
                  <th className="py-3 px-4 text-right">Standard Price (₹)</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCatalog.map((param) => {
                  const isEditing = editingTestId === param.id;

                  return (
                    <tr key={param.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-sky-700">
                        {param.code}
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-slate-900 block">{param.name}</span>
                        <span className="text-[10px] text-slate-400 block">{param.description}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">
                        {param.category}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {param.sampleType}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {param.tatHours} hrs
                      </td>
                      <td className="py-3 px-4">
                        {param.fastingRequired ? (
                          <span className="text-amber-700 font-bold text-[10px] bg-amber-50 px-2 py-0.5 rounded">
                            Fasting Req.
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[10px]">No Fasting</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1">
                            <span>₹</span>
                            <input
                              type="number"
                              value={editPriceVal}
                              onChange={(e) => setEditPriceVal(Number(e.target.value))}
                              className="w-20 px-2 py-1 text-xs border border-sky-400 rounded-lg text-right font-bold focus:outline-hidden"
                              autoFocus
                            />
                          </div>
                        ) : (
                          <span className="text-sm font-black text-slate-900">
                            ₹{param.price}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleSaveTestPrice(param)}
                              className="p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setEditingTestId(null)}
                              className="p-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingTestId(param.id);
                              setEditPriceVal(param.price);
                            }}
                            className="px-2.5 py-1 text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
                          >
                            Edit Rate
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INSPECT PACKAGE DETAILS MODAL */}
      {inspectPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-100 text-sky-800">
                  {inspectPackage.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{inspectPackage.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{inspectPackage.subtitle}</p>
              </div>
              <button
                onClick={() => setInspectPackage(null)}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 block">Package Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">₹{inspectPackage.price}</span>
                  <span className="text-xs text-slate-400 line-through">₹{inspectPackage.originalPrice}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  {inspectPackage.discountPercent}% Discount
                </span>
                <span className="text-[10px] text-slate-500 block mt-1">TAT: {inspectPackage.tatHours} hours</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700">All Tests Included ({inspectPackage.testCount} parameters)</h4>
              <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto border border-slate-200 rounded-xl p-2 bg-slate-50">
                {inspectPackage.testsIncluded.map((t, idx) => (
                  <div key={idx} className="py-1.5 flex items-center gap-2 text-xs text-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {inspectPackage.homeCollectionEligible ? '🏠 Home Sample Collection Available' : 'Center Visit Only'}
              </span>
              <button
                onClick={() => setInspectPackage(null)}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / EDIT PACKAGE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingPkg.id ? 'Edit Health Package' : 'Create New Health Package'}
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePackage} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Package Title</label>
                <input
                  type="text"
                  value={editingPkg.title || ''}
                  onChange={(e) => setEditingPkg({ ...editingPkg, title: e.target.value })}
                  placeholder="e.g. Executive Full Body Health Checkup"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtitle / Clinical Focus</label>
                <input
                  type="text"
                  value={editingPkg.subtitle || ''}
                  onChange={(e) => setEditingPkg({ ...editingPkg, subtitle: e.target.value })}
                  placeholder="e.g. 78 Vital Parameters Covering Heart, Liver, Kidneys"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={editingPkg.category || 'Full Body'}
                    onChange={(e) => setEditingPkg({ ...editingPkg, category: e.target.value as any })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="Full Body">Full Body</option>
                    <option value="Cardiac">Cardiac</option>
                    <option value="Diabetes & Renal">Diabetes & Renal</option>
                    <option value="Women Wellness">Women Wellness</option>
                    <option value="Senior Citizen">Senior Citizen</option>
                    <option value="Fever & Infection">Fever & Infection</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Included Tests Count</label>
                  <input
                    type="number"
                    value={editingPkg.testCount || 15}
                    onChange={(e) => setEditingPkg({ ...editingPkg, testCount: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={editingPkg.price || 999}
                    onChange={(e) => setEditingPkg({ ...editingPkg, price: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-black text-sky-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Original MRP (₹)</label>
                  <input
                    type="number"
                    value={editingPkg.originalPrice || 1999}
                    onChange={(e) => setEditingPkg({ ...editingPkg, originalPrice: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Discount %</label>
                  <input
                    type="number"
                    value={editingPkg.discountPercent || 50}
                    onChange={(e) => setEditingPkg({ ...editingPkg, discountPercent: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">TAT (Hours)</label>
                  <input
                    type="number"
                    value={editingPkg.tatHours || 8}
                    onChange={(e) => setEditingPkg({ ...editingPkg, tatHours: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={editingPkg.popularBadge || ''}
                    onChange={(e) => setEditingPkg({ ...editingPkg, popularBadge: e.target.value })}
                    placeholder="e.g. Best Value / Recommended"
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs text-slate-700 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPkg.fastingRequired ?? true}
                    onChange={(e) => setEditingPkg({ ...editingPkg, fastingRequired: e.target.checked })}
                    className="rounded text-sky-600 focus:ring-sky-500"
                  />
                  <span>Fasting Required (10h)</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-slate-700 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPkg.homeCollectionEligible ?? true}
                    onChange={(e) => setEditingPkg({ ...editingPkg, homeCollectionEligible: e.target.checked })}
                    className="rounded text-sky-600 focus:ring-sky-500"
                  />
                  <span>Home Collection Eligible</span>
                </label>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white shadow-xs cursor-pointer"
                >
                  Save Package Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
