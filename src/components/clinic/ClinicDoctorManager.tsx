import React, { useState } from 'react';
import {
  Stethoscope,
  PlusCircle,
  Search,
  Filter,
  Star,
  MapPin,
  Calendar,
  Clock,
  Phone,
  Mail,
  ShieldCheck,
  Edit2,
  Check,
  X,
  Building,
  UserCheck,
  UserX,
  Eye,
  FileText
} from 'lucide-react';
import { ClinicDoctor, ClinicBranch, ClinicAppointment } from '../../types/clinic';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicDoctorManagerProps {
  doctors: ClinicDoctor[];
  branches?: ClinicBranch[];
  appointments?: ClinicAppointment[];
  selectedBranchId?: string;
  activeBranchFilter?: string;
  autoOpenAddModal?: boolean;
  onAddDoctor: (newDoctor: ClinicDoctor) => void;
  onUpdateDoctor?: (updatedDoctor: ClinicDoctor) => void;
  onEditDoctor?: (updatedDoctor: ClinicDoctor) => void;
  onToggleStatus?: (doctorId: string) => void;
  onViewDoctorAppointments?: (doctorId: string) => void;
}

export const ClinicDoctorManager: React.FC<ClinicDoctorManagerProps> = ({
  doctors = [],
  branches = [],
  appointments = [],
  selectedBranchId,
  activeBranchFilter,
  autoOpenAddModal = false,
  onAddDoctor,
  onUpdateDoctor,
  onEditDoctor,
  onToggleStatus,
  onViewDoctorAppointments
}) => {
  const { showToast } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState(selectedBranchId || activeBranchFilter || 'all');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(autoOpenAddModal);

  React.useEffect(() => {
    if (autoOpenAddModal) {
      setIsAddModalOpen(true);
    }
  }, [autoOpenAddModal]);
  const [selectedDoctorProfile, setSelectedDoctorProfile] = useState<ClinicDoctor | null>(null);
  const [editingDoctor, setEditingDoctor] = useState<ClinicDoctor | null>(null);

  // Form states
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('Cardiology & Vascular Medicine');
  const [docRegNo, setDocRegNo] = useState('');
  const [docPhone, setDocPhone] = useState('');
  const [docEmail, setDocEmail] = useState('');
  const [docQualification, setDocQualification] = useState('');
  const [docExperience, setDocExperience] = useState('10');
  const [docFee, setDocFee] = useState('1000');
  const [docHours, setDocHours] = useState('09:00 AM - 01:00 PM, 04:00 PM - 07:30 PM');
  const [docBranches, setDocBranches] = useState<string[]>(['branch-1']);
  const [docBio, setDocBio] = useState('');
  const [docSlotDuration, setDocSlotDuration] = useState<number>(20);

  const specialtiesList = [
    'All',
    'Cardiology & Vascular Medicine',
    'Pediatrics & Child Health',
    'Orthopedics & Joint Care',
    'Dermatology & Cosmetology',
    'Internal Medicine & Diabetology',
    'Obstetrics & Gynecology'
  ];

  // Filtering
  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualification.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpecialty = specialtyFilter === 'All' || doc.specialty === specialtyFilter;
    const matchesBranch = branchFilter === 'all' || doc.assignedBranchIds.includes(branchFilter);
    const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;

    return matchesSearch && matchesSpecialty && matchesBranch && matchesStatus;
  });

  const handleOpenAdd = () => {
    setDocName('');
    setDocSpecialty('Cardiology & Vascular Medicine');
    setDocRegNo(`MCI-2016-${Math.floor(10000 + Math.random() * 90000)}`);
    setDocPhone('+91 98201 55678');
    setDocEmail('new.doctor@careplusclinics.setu247.com');
    setDocQualification('MBBS, MD, DNB');
    setDocExperience('10');
    setDocFee('900');
    setDocHours('09:00 AM - 01:00 PM, 04:00 PM - 07:30 PM');
    setDocBranches(['branch-1']);
    setDocBio('Experienced specialist committed to evidence-based outpatient clinical care.');
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (doc: ClinicDoctor) => {
    setEditingDoctor(doc);
    setDocName(doc.name);
    setDocSpecialty(doc.specialty);
    setDocRegNo(doc.registrationNumber);
    setDocPhone(doc.phone);
    setDocEmail(doc.email);
    setDocQualification(doc.qualification);
    setDocExperience(doc.experienceYears.toString());
    setDocFee(doc.consultationFee.toString());
    setDocHours(doc.workingHours);
    setDocBranches([...doc.assignedBranchIds]);
    setDocBio(doc.bio || '');
  };

  const handleToggleBranch = (branchId: string) => {
    setDocBranches(prev => 
      prev.includes(branchId) ? prev.filter(b => b !== branchId) : [...prev, branchId]
    );
  };

  const handleToggleStatus = (doc: ClinicDoctor) => {
    const nextStatus = doc.status === 'Active' ? 'On Leave' : 'Active';
    const updated = { ...doc, status: nextStatus as 'Active' | 'On Leave' };
    if (onToggleStatus) {
      onToggleStatus(doc.id);
    } else if (onUpdateDoctor) {
      onUpdateDoctor(updated);
    } else if (onEditDoctor) {
      onEditDoctor(updated);
    }
    showToast('info', 'Doctor Status Updated', `${doc.name} marked as ${nextStatus}.`);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) {
      showToast('error', 'Validation Error', 'Please enter physician name.');
      return;
    }

    const newDoc: ClinicDoctor = {
      id: `cldoc-${Date.now()}`,
      name: docName,
      specialty: docSpecialty,
      registrationNumber: docRegNo,
      phone: docPhone,
      email: docEmail,
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
      qualification: docQualification,
      experienceYears: parseInt(docExperience) || 10,
      consultationFee: parseInt(docFee) || 800,
      assignedBranchIds: docBranches,
      workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      workingHours: docHours,
      appointmentCount: 0,
      rating: 4.9,
      reviewCount: 12,
      status: 'Active',
      bio: docBio,
      slotDuration: docSlotDuration,
      bufferDuration: 5
    };

    onAddDoctor(newDoc);
    setIsAddModalOpen(false);
    showToast('success', 'Physician Onboarded', `${newDoc.name} assigned to ${docBranches.length} branch centers.`);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoctor) return;

    const updated: ClinicDoctor = {
      ...editingDoctor,
      name: docName,
      specialty: docSpecialty,
      registrationNumber: docRegNo,
      phone: docPhone,
      email: docEmail,
      qualification: docQualification,
      experienceYears: parseInt(docExperience) || 10,
      consultationFee: parseInt(docFee) || 800,
      assignedBranchIds: docBranches,
      workingHours: docHours,
      bio: docBio,
      slotDuration: docSlotDuration
    };

    if (onUpdateDoctor) {
      onUpdateDoctor(updated);
    } else if (onEditDoctor) {
      onEditDoctor(updated);
    }
    setEditingDoctor(null);
    showToast('success', 'Doctor Record Updated', `${updated.name} schedule & fee details updated.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Controls */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                Clinic Doctor Roster & Multi-Branch Allocations
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage multi-specialist medical staff, branch schedules, consultation tariffs, and credential status
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Doctor to Clinic</span>
          </button>
        </div>

        {/* Filters Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-4">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search doctor or specialty..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <div>
            <select
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              {specialtiesList.map(s => (
                <option key={s} value={s}>{s === 'All' ? 'All Specialties' : s}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              <option value="all">All Clinic Branches</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Doctor Cards Directory */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDoctors.map(doc => {
          const docAppointments = appointments.filter(a => a.doctorId === doc.id);
          const assignedBranchNames = branches
            .filter(b => doc.assignedBranchIds.includes(b.id))
            .map(b => b.name);

          return (
            <div
              key={doc.id}
              className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs hover:shadow-card hover:border-sky-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="relative flex-shrink-0">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white shadow-2xs">
                      <ShieldCheck className="w-2.5 h-2.5" />
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-sky-600 transition-colors">
                        {doc.name}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex-shrink-0 ${
                        doc.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {doc.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-sky-700 font-semibold truncate mt-0.5">
                      {doc.specialty}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      Reg: {doc.registrationNumber}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <p className="text-[11px] truncate">
                    <strong>Qual:</strong> {doc.qualification} ({doc.experienceYears} yrs)
                  </p>
                  <p className="text-[11px] truncate text-slate-500">
                    <Clock className="w-3 h-3 inline mr-1 text-slate-400" />
                    {doc.workingHours}
                  </p>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500">Consultation Fee:</span>
                    <span className="font-bold text-slate-900 text-sm">₹{doc.consultationFee}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500">Slot Duration:</span>
                    <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100 text-[11px]">
                      ⏱️ {doc.slotDuration || 20} mins
                    </span>
                  </div>
                </div>

                {/* Assigned Branches */}
                <div className="mt-3 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Assigned Centers ({assignedBranchNames.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {assignedBranchNames.map(name => (
                      <span key={name} className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-100 text-[10px] truncate max-w-[200px]">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-1.5">
                <button
                  onClick={() => setSelectedDoctorProfile(doc)}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  title="View Physician Profile"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  <span>Profile</span>
                </button>

                <button
                  onClick={() => onViewDoctorAppointments?.(doc.id)}
                  className="px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  title="View Doctor Appointments"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Queue ({docAppointments.length})</span>
                </button>

                <button
                  onClick={() => handleOpenEdit(doc)}
                  className="p-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
                  title="Edit Doctor Information"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleToggleStatus(doc)}
                  className={`p-1.5 rounded-xl border transition-colors ${
                    doc.status === 'Active'
                      ? 'border-amber-200 text-amber-700 hover:bg-amber-50'
                      : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                  }`}
                  title={doc.status === 'Active' ? 'Mark On Leave' : 'Reactivate Profile'}
                >
                  {doc.status === 'Active' ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* DOCTOR PROFILE MODAL */}
      {selectedDoctorProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <img
                  src={selectedDoctorProfile.avatar}
                  alt={selectedDoctorProfile.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selectedDoctorProfile.name}</h3>
                  <p className="text-xs text-sky-700 font-semibold">{selectedDoctorProfile.specialty}</p>
                  <p className="text-[11px] text-slate-500 font-mono">Reg: {selectedDoctorProfile.registrationNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedDoctorProfile(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-slate-700 mt-4">
              <div>
                <span className="font-bold text-slate-400 text-[10px] uppercase tracking-wider block mb-1">Physician Bio</span>
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {selectedDoctorProfile.bio || 'Consultant physician specializing in outpatient ambulatory clinical diagnostics.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Qualifications</span>
                  <span className="font-bold text-slate-900">{selectedDoctorProfile.qualification}</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Consultation Tariff</span>
                  <span className="font-bold text-slate-900 text-sm">₹{selectedDoctorProfile.consultationFee}</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Direct Communication</span>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span className="font-mono">{selectedDoctorProfile.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span className="font-mono">{selectedDoctorProfile.email}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5">
                  Assigned Clinic Branches
                </span>
                <div className="space-y-1.5">
                  {branches.filter(b => selectedDoctorProfile.assignedBranchIds.includes(b.id)).map(b => (
                    <div key={b.id} className="p-2 rounded-xl bg-sky-50 text-sky-900 border border-sky-100 flex justify-between text-xs">
                      <span className="font-semibold">{b.name}</span>
                      <span className="text-[11px] text-sky-700">{b.city}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedDoctorProfile(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT DOCTOR MODAL */}
      {(isAddModalOpen || editingDoctor) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingDoctor ? 'Edit Doctor Record' : 'Onboard Doctor to Clinic Network'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingDoctor(null);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingDoctor ? handleSaveEdit : handleSaveAdd} className="space-y-3 text-xs mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Doctor Full Name</label>
                <input
                  type="text"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. Dr. Rohan Mehta"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Specialty</label>
                  <select
                    value={docSpecialty}
                    onChange={(e) => setDocSpecialty(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    <option>Cardiology & Vascular Medicine</option>
                    <option>Pediatrics & Child Health</option>
                    <option>Orthopedics & Joint Care</option>
                    <option>Dermatology & Cosmetology</option>
                    <option>Internal Medicine & Diabetology</option>
                    <option>Obstetrics & Gynecology</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">MCI / NMC Reg Number</label>
                  <input
                    type="text"
                    value={docRegNo}
                    onChange={(e) => setDocRegNo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={docPhone}
                    onChange={(e) => setDocPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={docEmail}
                    onChange={(e) => setDocEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Qualification</label>
                  <input
                    type="text"
                    value={docQualification}
                    onChange={(e) => setDocQualification(e.target.value)}
                    placeholder="MBBS, MD"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Experience (Yrs)</label>
                  <input
                    type="number"
                    value={docExperience}
                    onChange={(e) => setDocExperience(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Consultation Fee (₹)</label>
                  <input
                    type="number"
                    value={docFee}
                    onChange={(e) => setDocFee(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Doctor Consultation Slot Duration</label>
                <select
                  value={docSlotDuration}
                  onChange={(e) => setDocSlotDuration(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                >
                  <option value={10}>10 mins (Express Outpatient)</option>
                  <option value={15}>15 mins (Pediatrics / High Throughput)</option>
                  <option value={20}>20 mins (Standard Consultation)</option>
                  <option value={25}>25 mins (OB/GYN / Specialized)</option>
                  <option value={30}>30 mins (Cardiology / Comprehensive Evaluation)</option>
                  <option value={45}>45 mins (Specialist Assessment)</option>
                  <option value={60}>60 mins (Extended Clinical Evaluation)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Working Hours</label>
                <input
                  type="text"
                  value={docHours}
                  onChange={(e) => setDocHours(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                />
              </div>

              {/* Assign to Branches */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Assign to Clinic Branches ({docBranches.length} Selected)
                </label>
                <div className="space-y-1.5 border border-slate-200 rounded-xl p-2 bg-slate-50">
                  {branches.map(b => {
                    const isChecked = docBranches.includes(b.id);
                    return (
                      <button
                        type="button"
                        key={b.id}
                        onClick={() => handleToggleBranch(b.id)}
                        className={`w-full p-2 rounded-lg flex items-center justify-between text-left transition-colors ${
                          isChecked ? 'bg-sky-50 text-sky-900 font-semibold' : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div>
                          <span>{b.name}</span>
                          <span className="text-[10px] text-slate-400 block">{b.city}</span>
                        </div>
                        {isChecked && <Check className="w-4 h-4 text-sky-600" />}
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
                    setEditingDoctor(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all"
                >
                  {editingDoctor ? 'Save Changes' : 'Onboard Doctor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
