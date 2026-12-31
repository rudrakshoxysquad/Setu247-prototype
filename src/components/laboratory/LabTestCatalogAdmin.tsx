import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabParameterDefinition, ReferenceRangeRule } from '../../types/laboratory';
import {
  Settings,
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  FlaskConical,
  X,
  Layers,
  SlidersHorizontal,
  ChevronDown,
  Info
} from 'lucide-react';

export const LabTestCatalogAdmin: React.FC = () => {
  const { showToast } = usePlatform();
  const [catalog, setCatalog] = useState<LabParameterDefinition[]>(labService.getCatalog());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Selected test for viewing reference range rules
  const [inspectTest, setInspectTest] = useState<LabParameterDefinition | null>(catalog[0] || null);

  // Edit / Add modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingParam, setEditingParam] = useState<Partial<LabParameterDefinition>>({});
  const [rulesState, setRulesState] = useState<ReferenceRangeRule[]>([]);

  const refreshData = () => {
    setCatalog(labService.getCatalog());
  };

  const filteredCatalog = catalog.filter((test) => {
    if (selectedCategory !== 'all' && test.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        test.name.toLowerCase().includes(q) ||
        test.code.toLowerCase().includes(q) ||
        test.category.toLowerCase().includes(q) ||
        test.sampleType.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenAddParam = () => {
    const blank: Partial<LabParameterDefinition> = {
      id: `param-${Date.now()}`,
      name: '',
      code: '',
      category: 'Biochemistry',
      unit: 'mg/dL',
      sampleType: 'Serum',
      fastingRequired: false,
      tatHours: 4,
      price: 250,
      description: 'Standard diagnostic biomarker assay.',
      deltaThresholdPercent: 25,
      referenceRanges: [
        {
          gender: 'All',
          minAge: 18,
          maxAge: 120,
          low: 10,
          high: 50,
          criticalLow: 5,
          criticalHigh: 150,
          displayRange: '10 - 50 mg/dL'
        }
      ]
    };
    setEditingParam(blank);
    setRulesState(blank.referenceRanges || []);
    setIsEditModalOpen(true);
  };

  const handleOpenEditParam = (param: LabParameterDefinition) => {
    setEditingParam(param);
    setRulesState([...param.referenceRanges]);
    setIsEditModalOpen(true);
  };

  const handleAddRule = () => {
    const newRule: ReferenceRangeRule = {
      gender: 'Male',
      minAge: 18,
      maxAge: 65,
      low: 12,
      high: 60,
      displayRange: '12 - 60'
    };
    setRulesState([...rulesState, newRule]);
  };

  const handleRemoveRule = (index: number) => {
    setRulesState(rulesState.filter((_, i) => i !== index));
  };

  const handleRuleChange = (index: number, field: keyof ReferenceRangeRule, val: any) => {
    const next = [...rulesState];
    next[index] = { ...next[index], [field]: val };
    setRulesState(next);
  };

  const handleSaveParam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingParam.name?.trim() || !editingParam.code?.trim()) {
      showToast('warning', 'Missing Information', 'Test Name and Code are required.');
      return;
    }

    const itemToSave: LabParameterDefinition = {
      id: editingParam.id || `param-${Date.now()}`,
      name: editingParam.name.trim(),
      code: editingParam.code.trim().toUpperCase(),
      category: editingParam.category || 'Biochemistry',
      unit: editingParam.unit?.trim() || 'mg/dL',
      sampleType: editingParam.sampleType || 'Serum',
      fastingRequired: editingParam.fastingRequired ?? false,
      tatHours: Number(editingParam.tatHours) || 4,
      price: Number(editingParam.price) || 250,
      description: editingParam.description || '',
      deltaThresholdPercent: Number(editingParam.deltaThresholdPercent) || 25,
      referenceRanges: rulesState.length > 0 ? rulesState : [
        {
          gender: 'All',
          minAge: 0,
          maxAge: 120,
          low: 10,
          high: 50,
          displayRange: '10 - 50'
        }
      ]
    };

    labService.saveCatalogItem(itemToSave);
    refreshData();
    setInspectTest(itemToSave);
    setIsEditModalOpen(false);
    showToast('success', 'Catalog Parameter Saved', `Updated configuration for ${itemToSave.code} (${itemToSave.name}).`);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-100 text-sky-800">
              Laboratory Administration
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Master Test Catalog & Reference Rules</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Test Catalog & Reference Range Editor
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure clinical assay parameters, age/gender stratified reference intervals, panic alert thresholds, and specimen preparation rules.
          </p>
        </div>

        <button
          onClick={handleOpenAddParam}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Test Parameter</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search test catalog by parameter name, code (e.g. HGB, CREAT), or category..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
          {['all', 'Hematology', 'Renal Function (KFT)', 'Liver Function (LFT)', 'Glycemic / Metabolic', 'Lipid Profile', 'Endocrinology / Thyroid'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Assays' : cat.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Column Grid: Left Catalog Table (7 cols) + Right Reference Range Inspector (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Parameter Catalog Table (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Diagnostic Assay Parameters ({filteredCatalog.length})
            </span>
            <span className="text-[11px] text-slate-400">Click row to inspect reference rules</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Test Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Container</th>
                  <th className="py-3 px-4 text-right">Price</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCatalog.map((param) => {
                  const isSelected = inspectTest?.id === param.id;

                  return (
                    <tr
                      key={param.id}
                      onClick={() => setInspectTest(param)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-sky-50/80 font-semibold' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-3 px-4 font-mono font-black text-sky-700">
                        {param.code}
                      </td>
                      <td className="py-3 px-4">
                        <strong className="text-slate-900 block">{param.name}</strong>
                        <span className="text-[10px] text-slate-400 block">{param.unit} • TAT: {param.tatHours}h</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {param.category}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {param.sampleType}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-slate-900">
                        ₹{param.price}
                      </td>
                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleOpenEditParam(param)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Reference Range Editor & Rule Inspector (5 cols) */}
        <div className="lg:col-span-5">
          {inspectTest ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle space-y-4">
              
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-xs text-sky-800 bg-sky-100 px-2 py-0.5 rounded">
                      {inspectTest.code}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">{inspectTest.unit}</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    {inspectTest.name}
                  </h3>
                  <p className="text-xs text-slate-500">{inspectTest.category} • {inspectTest.sampleType}</p>
                </div>

                <button
                  onClick={() => handleOpenEditParam(inspectTest)}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit Rules</span>
                </button>
              </div>

              {/* Clinical Description */}
              <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                &ldquo;{inspectTest.description}&rdquo;
              </p>

              {/* Reference Intervals Stratification by Gender & Age */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                  Reference Ranges by Age & Gender ({inspectTest.referenceRanges.length} rules)
                </span>

                <div className="space-y-2">
                  {inspectTest.referenceRanges.map((rule, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-sky-600" />
                          <span>{rule.gender === 'All' ? 'All Genders' : `${rule.gender} Only`}</span>
                          <span className="text-slate-400 font-normal">({rule.minAge} - {rule.maxAge} years)</span>
                        </span>
                        <span className="font-mono font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {rule.displayRange}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-200/80">
                        <div>
                          <span className="text-slate-400 block">Normal Interval:</span>
                          <strong className="text-slate-800">{rule.low} to {rule.high} {inspectTest.unit}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Panic Alert Bounds:</span>
                          <span className="font-bold text-rose-700">
                            {rule.criticalLow ? `< ${rule.criticalLow}` : 'No min'} | {rule.criticalHigh ? `> ${rule.criticalHigh}` : 'No max'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delta Threshold Pill */}
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between">
                <span>Delta Check Alert Trigger:</span>
                <strong className="font-black">±{inspectTest.deltaThresholdPercent}% acute shift</strong>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              Select a parameter from the table to view its clinical reference intervals.
            </div>
          )}
        </div>

      </div>

      {/* CREATE / EDIT PARAMETER & REFERENCE RANGE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingParam.name ? `Edit Parameter: ${editingParam.name}` : 'Add New Diagnostic Parameter'}
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveParam} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Parameter Name</label>
                  <input
                    type="text"
                    value={editingParam.name || ''}
                    onChange={(e) => setEditingParam({ ...editingParam, name: e.target.value })}
                    placeholder="e.g. Serum Creatinine"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-sky-500/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Standard Code</label>
                  <input
                    type="text"
                    value={editingParam.code || ''}
                    onChange={(e) => setEditingParam({ ...editingParam, code: e.target.value })}
                    placeholder="e.g. CREAT"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase font-bold text-sky-700"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={editingParam.category || 'Biochemistry'}
                    onChange={(e) => setEditingParam({ ...editingParam, category: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit of Measure</label>
                  <input
                    type="text"
                    value={editingParam.unit || 'mg/dL'}
                    onChange={(e) => setEditingParam({ ...editingParam, unit: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Sample Container</label>
                  <input
                    type="text"
                    value={editingParam.sampleType || 'Serum'}
                    onChange={(e) => setEditingParam({ ...editingParam, sampleType: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={editingParam.price || 200}
                    onChange={(e) => setEditingParam({ ...editingParam, price: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">TAT (Hours)</label>
                  <input
                    type="number"
                    value={editingParam.tatHours || 4}
                    onChange={(e) => setEditingParam({ ...editingParam, tatHours: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Delta Shift %</label>
                  <input
                    type="number"
                    value={editingParam.deltaThresholdPercent || 25}
                    onChange={(e) => setEditingParam({ ...editingParam, deltaThresholdPercent: Number(e.target.value) })}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              {/* Reference Range Editor Section */}
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    Biological Reference Interval Rules
                  </span>
                  <button
                    type="button"
                    onClick={handleAddRule}
                    className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
                  >
                    + Add Age/Gender Stratification
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {rulesState.map((r, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                      <div className="grid grid-cols-4 gap-2">
                        <div>
                          <label className="text-[10px] text-slate-400 block">Gender</label>
                          <select
                            value={r.gender}
                            onChange={(e) => handleRuleChange(i, 'gender', e.target.value)}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded"
                          >
                            <option value="All">All</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block">Min Age</label>
                          <input
                            type="number"
                            value={r.minAge}
                            onChange={(e) => handleRuleChange(i, 'minAge', Number(e.target.value))}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block">Max Age</label>
                          <input
                            type="number"
                            value={r.maxAge}
                            onChange={(e) => handleRuleChange(i, 'maxAge', Number(e.target.value))}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block">Display Range</label>
                          <input
                            type="text"
                            value={r.displayRange}
                            onChange={(e) => handleRuleChange(i, 'displayRange', e.target.value)}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-2 pt-1 border-t border-slate-100">
                        <div>
                          <label className="text-[10px] text-slate-400 block">Normal Low</label>
                          <input
                            type="number"
                            step="any"
                            value={r.low}
                            onChange={(e) => handleRuleChange(i, 'low', Number(e.target.value))}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded font-bold"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block">Normal High</label>
                          <input
                            type="number"
                            step="any"
                            value={r.high}
                            onChange={(e) => handleRuleChange(i, 'high', Number(e.target.value))}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded font-bold"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-rose-500 block">Critical Low</label>
                          <input
                            type="number"
                            step="any"
                            value={r.criticalLow || ''}
                            onChange={(e) => handleRuleChange(i, 'criticalLow', e.target.value ? Number(e.target.value) : undefined)}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded text-rose-700"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-rose-500 block">Critical High</label>
                          <input
                            type="number"
                            step="any"
                            value={r.criticalHigh || ''}
                            onChange={(e) => handleRuleChange(i, 'criticalHigh', e.target.value ? Number(e.target.value) : undefined)}
                            className="w-full text-xs p-1 bg-white border border-slate-200 rounded text-rose-700"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs cursor-pointer"
                >
                  Save Parameter Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
