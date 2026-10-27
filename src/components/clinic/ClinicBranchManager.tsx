import React, { useState } from 'react';
import {
  Layers,
  PlusCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  Stethoscope,
  Calendar,
  Edit2,
  Check,
  Search,
  Filter,
  CheckCircle2,
  Building,
  X
} from 'lucide-react';
import { ClinicBranch, ClinicDoctor } from '../../types/clinic';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicBranchManagerProps {
  branches: ClinicBranch[];
  doctors: ClinicDoctor[];
  selectedBranchId?: string;
  activeBranchFilter?: string;
  onSelectBranch?: (branchId: string) => void;
  onSelectBranchFilter?: (branchId: string) => void;
  onAddBranch: (newBranch: ClinicBranch) => void;
  onUpdateBranch?: (updatedBranch: ClinicBranch) => void;
  onEditBranch?: (updatedBranch: ClinicBranch) => void;
}

export const ClinicBranchManager: React.FC<ClinicBranchManagerProps> = ({
  branches,
  doctors,
  selectedBranchId,
  activeBranchFilter,
  onSelectBranch,
  onSelectBranchFilter,
  onAddBranch,
  onUpdateBranch,
  onEditBranch
}) => {
  const currentBranchId = activeBranchFilter ?? selectedBranchId ?? 'all';
  const handleSelectBranch = onSelectBranchFilter ?? onSelectBranch ?? (() => {});
  const handleUpdate = onEditBranch ?? onUpdateBranch ?? (() => {});
  const { showToast } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<ClinicBranch | null>(null);

  // New branch form state
  const [branchName, setBranchName] = useState('');
  const [branchCode, setBranchCode] = useState('');
  const [branchAddress, setBranchAddress] = useState('');
  const [branchCity, setBranchCity] = useState('');
  const [branchPhone, setBranchPhone] = useState('');
  const [branchEmail, setBranchEmail] = useState('');
  const [branchHours, setBranchHours] = useState('08:00 AM - 08:30 PM');
  const [selectedDoctorIds, setSelectedDoctorIds] = useState<string[]>([]);

  const filteredBranches = branches.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setBranchName('');
    setBranchCode(`CP-0${branches.length + 1}`);
    setBranchAddress('');
    setBranchCity('Mumbai');
    setBranchPhone('+91 (022) 4892-110' + (branches.length + 1));
    setBranchEmail(`branch${branches.length + 1}@careplusclinics.prancura.com`);
    setBranchHours('08:30 AM - 08:30 PM');
    setSelectedDoctorIds(['cldoc-1', 'cldoc-2']);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (branch: ClinicBranch) => {
    setEditingBranch(branch);
    setBranchName(branch.name);
    setBranchCode(branch.code);
    setBranchAddress(branch.address);
    setBranchCity(branch.city);
    setBranchPhone(branch.phone);
    setBranchEmail(branch.email);
    setBranchHours(branch.operatingHours);
    setSelectedDoctorIds([...branch.assignedDoctorIds]);
  };

  const handleToggleDoctorAssignment = (docId: string) => {
    setSelectedDoctorIds(prev => 
      prev.includes(docId) ? prev.filter(id => id !== docId) : [...prev, docId]
    );
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchName.trim()) {
      showToast('error', 'Validation Error', 'Please enter a valid branch name.');
      return;
    }

    const newBranch: ClinicBranch = {
      id: `branch-${Date.now()}`,
      name: branchName,
      code: branchCode,
      address: branchAddress,
      city: branchCity,
      phone: branchPhone,
      email: branchEmail,
      operatingHours: branchHours,
      assignedDoctorIds: selectedDoctorIds,
      appointmentCount: 0,
      status: 'Active',
      facilities: ['Consultation Room', 'Minor OT', 'Pharmacy Desk', 'Phlebotomy Room']
    };

    onAddBranch(newBranch);
    setIsAddModalOpen(false);
    showToast('success', 'Branch Established', `${newBranch.name} added to CarePlus multi-center network.`);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBranch) return;

    const updated: ClinicBranch = {
      ...editingBranch,
      name: branchName,
      code: branchCode,
      address: branchAddress,
      city: branchCity,
      phone: branchPhone,
      email: branchEmail,
      operatingHours: branchHours,
      assignedDoctorIds: selectedDoctorIds
    };

    handleUpdate(updated);
    setEditingBranch(null);
    showToast('success', 'Branch Updated', `${updated.name} parameters updated.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Controls */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                Multi-Branch Polyclinic Management
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage physical centers, assign multi-branch doctors, and review capacity ({branches.length} Registered Centers)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Clinic Branch</span>
            </button>
          </div>
        </div>

        {/* Search & Global Branch Selector */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search branch name, code, or city..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold">Active Filter Context:</span>
            <button
              onClick={() => handleSelectBranch('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                currentBranchId === 'all'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Clinics
            </button>
          </div>
        </div>
      </div>

      {/* Branch Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredBranches.map(branch => {
          const isSelected = currentBranchId === branch.id;
          const assignedDocs = doctors.filter(d => branch.assignedDoctorIds.includes(d.id));

          return (
            <div
              key={branch.id}
              className={`bg-white rounded-3xl p-5 sm:p-6 border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-sky-500 ring-2 ring-sky-500/20 shadow-card'
                  : 'border-slate-200/80 shadow-xs hover:shadow-card hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                      {branch.code}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-1.5">{branch.name}</h3>
                    <p className="text-xs text-slate-500">{branch.city}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex-shrink-0">
                    {branch.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 text-xs text-slate-600 mt-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-[11px] leading-relaxed">{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="text-[11px]">{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="text-[11px] font-medium text-slate-700">{branch.operatingHours}</span>
                  </div>
                </div>

                {/* Assigned Doctors */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold">Assigned Doctors ({assignedDocs.length})</span>
                    <span className="text-[10px] text-slate-400">{branch.appointmentCount} Bookings</span>
                  </div>
                  <div className="flex -space-x-2 overflow-hidden">
                    {assignedDocs.map(doc => (
                      <img
                        key={doc.id}
                        src={doc.avatar}
                        alt={doc.name}
                        title={`${doc.name} (${doc.specialty})`}
                        className="w-7 h-7 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                </div>

                {/* Facilities Pills */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {branch.facilities.slice(0, 3).map(fac => (
                    <span key={fac} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px]">
                      {fac}
                    </span>
                  ))}
                  {branch.facilities.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-400 text-[10px]">
                      +{branch.facilities.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleSelectBranch(branch.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {isSelected ? '✓ Active Filter' : 'Select Branch'}
                </button>

                <button
                  onClick={() => handleOpenEdit(branch)}
                  className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                  title="Edit Branch Information"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ADD / EDIT BRANCH MODAL */}
      {(isAddModalOpen || editingBranch) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingBranch ? 'Edit Clinic Branch' : 'Add New Clinic Branch'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingBranch(null);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingBranch ? handleSaveEdit : handleSaveAdd} className="space-y-3.5 text-xs mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Branch Name</label>
                <input
                  type="text"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  placeholder="e.g. CarePlus South Bombay Ambulatory Center"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Branch Code</label>
                  <input
                    type="text"
                    value={branchCode}
                    onChange={(e) => setBranchCode(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City / Region</label>
                  <input
                    type="text"
                    value={branchCity}
                    onChange={(e) => setBranchCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Physical Address</label>
                <input
                  type="text"
                  value={branchAddress}
                  onChange={(e) => setBranchAddress(e.target.value)}
                  placeholder="Street, suite, landmarks"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Line</label>
                  <input
                    type="text"
                    value={branchPhone}
                    onChange={(e) => setBranchPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Operating Hours</label>
                  <input
                    type="text"
                    value={branchHours}
                    onChange={(e) => setBranchHours(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
              </div>

              {/* Assign Doctors */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Assign Doctors to this Branch ({selectedDoctorIds.length} Selected)
                </label>
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-slate-200 rounded-xl p-2 bg-slate-50">
                  {doctors.map(doc => {
                    const isAssigned = selectedDoctorIds.includes(doc.id);
                    return (
                      <button
                        type="button"
                        key={doc.id}
                        onClick={() => handleToggleDoctorAssignment(doc.id)}
                        className={`w-full p-2 rounded-lg flex items-center justify-between text-left transition-colors ${
                          isAssigned ? 'bg-sky-50 text-sky-900 font-semibold' : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <img src={doc.avatar} alt={doc.name} className="w-5 h-5 rounded-full object-cover" />
                          <span>{doc.name}</span>
                          <span className="text-[10px] text-slate-400">({doc.specialty})</span>
                        </div>
                        {isAssigned && <Check className="w-4 h-4 text-sky-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingBranch(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all"
                >
                  {editingBranch ? 'Save Branch Details' : 'Establish Branch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
