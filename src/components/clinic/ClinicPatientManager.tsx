import React, { useState } from 'react';
import {
  Users,
  PlusCircle,
  Search,
  Filter,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileText,
  Clock,
  Eye,
  Edit2,
  Check,
  X,
  Pill,
  Receipt,
  HeartPulse,
  AlertCircle
} from 'lucide-react';
import {
  ClinicPatient,
  ClinicDoctor,
  ClinicBranch,
  ClinicAppointment,
  ClinicPrescription,
  ClinicInvoice
} from '../../types/clinic';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicPatientManagerProps {
  patients: ClinicPatient[];
  doctors: ClinicDoctor[];
  branches?: ClinicBranch[];
  appointments?: ClinicAppointment[];
  prescriptions?: ClinicPrescription[];
  invoices?: ClinicInvoice[];
  autoOpenRegisterModal?: boolean;
  onRegisterPatient: (newPatient: ClinicPatient) => void;
  onUpdatePatient: (updatedPatient: ClinicPatient) => void;
  onBookAppointmentForPatient?: (patient: ClinicPatient) => void;
}

export const ClinicPatientManager: React.FC<ClinicPatientManagerProps> = ({
  patients,
  doctors,
  branches = [],
  appointments = [],
  prescriptions = [],
  invoices = [],
  autoOpenRegisterModal = false,
  onRegisterPatient,
  onUpdatePatient,
  onBookAppointmentForPatient
}) => {
  const { showToast } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranchFilter, setSelectedBranchFilter] = useState('all');

  // Modals
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(autoOpenRegisterModal);

  React.useEffect(() => {
    if (autoOpenRegisterModal) {
      setIsRegisterModalOpen(true);
    }
  }, [autoOpenRegisterModal]);
  const [activePatientProfile, setActivePatientProfile] = useState<ClinicPatient | null>(null);
  const [activeProfileTab, setActiveProfileTab] = useState<'info' | 'appointments' | 'prescriptions' | 'billing'>('info');
  const [editingPatient, setEditingPatient] = useState<ClinicPatient | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [age, setAge] = useState('35');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('B+');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [preferredBranchId, setPreferredBranchId] = useState('branch-1');
  const [assignedDoctorId, setAssignedDoctorId] = useState('cldoc-1');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [allergies, setAllergies] = useState('None recorded');
  const [notes, setNotes] = useState('');

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBranch = selectedBranchFilter === 'all' || p.preferredBranchId === selectedBranchFilter;
    return matchesSearch && matchesBranch;
  });

  const handleOpenRegister = () => {
    setName('');
    setAge('32');
    setGender('Male');
    setPhone('+91 98201 ' + Math.floor(10000 + Math.random() * 90000));
    setEmail('patient.' + Date.now().toString().slice(-4) + '@email.com');
    setAddress('Bandra West, Mumbai');
    setBloodGroup('O+');
    setEmergencyContact('Family Contact (+91 98201 00000)');
    setPreferredBranchId(branches[0]?.id || 'branch-1');
    setAssignedDoctorId(doctors[0]?.id || 'cldoc-1');
    setMedicalHistory('No major chronic medical conditions reported.');
    setAllergies('None recorded');
    setNotes('Registered at clinic desk.');
    setIsRegisterModalOpen(true);
  };

  const handleSaveRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('error', 'Validation Error', 'Please enter patient name.');
      return;
    }

    const nextId = `CP-PAT-${100 + patients.length + 1}`;
    const newPatient: ClinicPatient = {
      id: nextId,
      name,
      age: parseInt(age) || 30,
      gender,
      phone,
      email,
      address,
      bloodGroup,
      emergencyContact,
      registrationDate: '2026-10-26',
      lastVisitDate: '2026-10-26 (Registration Day)',
      nextAppointmentDate: 'Not Scheduled',
      preferredBranchId,
      assignedDoctorId,
      medicalHistorySummary: medicalHistory,
      allergies,
      notes
    };

    onRegisterPatient(newPatient);
    setIsRegisterModalOpen(false);
    showToast('success', 'Patient Registered', `${newPatient.name} assigned Clinic ID ${newPatient.id}`);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPatient) return;

    const updated: ClinicPatient = {
      ...editingPatient,
      name,
      age: parseInt(age) || editingPatient.age,
      gender,
      phone,
      email,
      address,
      bloodGroup,
      emergencyContact,
      allergies,
      medicalHistorySummary: medicalHistory
    };

    onUpdatePatient(updated);
    if (activePatientProfile && activePatientProfile.id === updated.id) {
      setActivePatientProfile(updated);
    }
    setEditingPatient(null);
    showToast('success', 'Demographics Updated', `${updated.name} details saved.`);
  };

  const handleStartEdit = (p: ClinicPatient) => {
    setEditingPatient(p);
    setName(p.name);
    setAge(p.age.toString());
    setGender(p.gender);
    setPhone(p.phone);
    setEmail(p.email);
    setAddress(p.address);
    setBloodGroup(p.bloodGroup);
    setEmergencyContact(p.emergencyContact);
    setAllergies(p.allergies);
    setMedicalHistory(p.medicalHistorySummary);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                Clinic Patient Management & Registration
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Electronic patient files, clinical demographics, longitudinal appointment history, and billing dossier
            </p>
          </div>

          <button
            onClick={handleOpenRegister}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Register New Patient</span>
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, patient ID, phone..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-slate-500 font-semibold">Home Branch:</span>
            <select
              value={selectedBranchFilter}
              onChange={(e) => setSelectedBranchFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              <option value="all">All Branches</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Patient Directory Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/75 border-b border-slate-200/80 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4 font-bold">Patient ID & Name</th>
                <th className="py-3.5 px-4 font-bold">Age / Gender</th>
                <th className="py-3.5 px-4 font-bold">Contact & Location</th>
                <th className="py-3.5 px-4 font-bold">Primary Branch & Doctor</th>
                <th className="py-3.5 px-4 font-bold">Last Visit / Next Slot</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map(patient => {
                const doc = doctors.find(d => d.id === patient.assignedDoctorId);
                const branch = branches.find(b => b.id === patient.preferredBranchId);

                return (
                  <tr key={patient.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-xs flex-shrink-0">
                          {patient.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{patient.name}</p>
                          <span className="text-[10px] font-mono text-slate-400">{patient.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-medium text-slate-700">{patient.age} yrs</span>
                      <span className="text-slate-400 ml-1">({patient.gender})</span>
                      <p className="text-[10px] font-bold text-rose-600 mt-0.5">Blood: {patient.bloodGroup}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-slate-700 font-mono text-[11px]">{patient.phone}</p>
                      <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{patient.email}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 truncate max-w-[160px]">{branch?.name || 'CarePlus'}</p>
                      <p className="text-[11px] text-sky-700 truncate max-w-[160px]">{doc?.name || 'Assigned Physician'}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-[11px] text-slate-600">{patient.lastVisitDate}</p>
                      <p className="text-[10px] text-emerald-600 font-medium">{patient.nextAppointmentDate}</p>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setActivePatientProfile(patient);
                            setActiveProfileTab('info');
                          }}
                          className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                          title="View Dossier"
                        >
                          <Eye className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                          <span>Dossier</span>
                        </button>
                        <button
                          onClick={() => onBookAppointmentForPatient?.(patient)}
                          className="px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-bold cursor-pointer"
                          title="Book Slot"
                        >
                          Book Slot
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* PATIENT DOSSIER MODAL */}
      {activePatientProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 font-black text-base flex items-center justify-center">
                  {activePatientProfile.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">{activePatientProfile.name}</h3>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                      {activePatientProfile.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activePatientProfile.age}y, {activePatientProfile.gender} • Blood Group: <strong className="text-rose-600">{activePatientProfile.bloodGroup}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleStartEdit(activePatientProfile)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Demographics</span>
                </button>
                <button
                  onClick={() => setActivePatientProfile(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="flex border-b border-slate-200 mt-3 text-xs font-semibold gap-4">
              <button
                onClick={() => setActiveProfileTab('info')}
                className={`py-2 border-b-2 transition-colors cursor-pointer ${
                  activeProfileTab === 'info' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent text-slate-500'
                }`}
              >
                Clinical Profile
              </button>
              <button
                onClick={() => setActiveProfileTab('appointments')}
                className={`py-2 border-b-2 transition-colors cursor-pointer ${
                  activeProfileTab === 'appointments' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent text-slate-500'
                }`}
              >
                Appointments ({appointments.filter(a => a.patientId === activePatientProfile.id).length})
              </button>
              <button
                onClick={() => setActiveProfileTab('prescriptions')}
                className={`py-2 border-b-2 transition-colors cursor-pointer ${
                  activeProfileTab === 'prescriptions' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent text-slate-500'
                }`}
              >
                Prescriptions ({prescriptions.filter(p => p.patientId === activePatientProfile.id).length})
              </button>
              <button
                onClick={() => setActiveProfileTab('billing')}
                className={`py-2 border-b-2 transition-colors cursor-pointer ${
                  activeProfileTab === 'billing' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent text-slate-500'
                }`}
              >
                Invoices ({invoices.filter(i => i.patientId === activePatientProfile.id).length})
              </button>
            </div>

            {/* TAB CONTENTS */}
            <div className="py-4 text-xs">
              {activeProfileTab === 'info' && (
                <div className="space-y-3.5">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-400 text-[10px] uppercase">Medical History Summary</span>
                    <p className="text-slate-700 leading-relaxed">{activePatientProfile.medicalHistorySummary}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-100">
                      <span className="font-bold text-rose-700 text-[10px] uppercase">Allergies & Contraindications</span>
                      <p className="font-semibold text-rose-900 mt-1">{activePatientProfile.allergies}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="font-bold text-slate-400 text-[10px] uppercase">Emergency Contact</span>
                      <p className="font-semibold text-slate-900 mt-1">{activePatientProfile.emergencyContact}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Residential Address:</span>
                      <span className="text-slate-800">{activePatientProfile.address}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Phone & Email:</span>
                      <span className="text-slate-800">{activePatientProfile.phone} • {activePatientProfile.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Registered On:</span>
                      <span className="text-slate-800">{activePatientProfile.registrationDate}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeProfileTab === 'appointments' && (
                <div className="space-y-2">
                  {appointments.filter(a => a.patientId === activePatientProfile.id).map(a => (
                    <div key={a.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{a.date}</span>
                          <span className="text-slate-400">•</span>
                          <span>{a.timeSlot}</span>
                        </div>
                        <p className="text-[11px] text-sky-700">{a.doctorName} ({a.specialty})</p>
                        <p className="text-[10px] text-slate-500">{a.branchName}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white border border-slate-200">
                        {a.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeProfileTab === 'prescriptions' && (
                <div className="space-y-2.5">
                  {prescriptions.filter(p => p.patientId === activePatientProfile.id).map(p => (
                    <div key={p.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">{p.id} • Issued {p.issueDate}</span>
                        <span className="text-sky-700 font-semibold">{p.doctorName}</span>
                      </div>
                      <p className="text-xs text-slate-600 italic">Dx: {p.diagnosis}</p>
                      <div className="space-y-1 pt-1">
                        {p.medicines.map((m, idx) => (
                          <div key={idx} className="p-1.5 rounded-lg bg-white border border-slate-200/60 text-[11px] flex justify-between">
                            <span className="font-semibold text-slate-800">{m.name} ({m.dosage})</span>
                            <span className="text-slate-500">{m.frequency} - {m.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeProfileTab === 'billing' && (
                <div className="space-y-2">
                  {invoices.filter(i => i.patientId === activePatientProfile.id).map(inv => (
                    <div key={inv.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-900">{inv.invoiceNumber}</span>
                        <p className="text-[11px] text-slate-500">Issued {inv.issueDate} • {inv.paymentMethod}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900 text-sm">₹{inv.totalAmount}</span>
                        <p className={`text-[10px] font-bold ${inv.paymentStatus === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {inv.paymentStatus}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActivePatientProfile(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REGISTER PATIENT MODAL */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">Register New Patient</h3>
              </div>
              <button
                onClick={() => setIsRegisterModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRegister} className="space-y-3 text-xs mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohini Deshpande"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Residential Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Clinic Branch</label>
                  <select
                    value={preferredBranchId}
                    onChange={(e) => setPreferredBranchId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Assigned Physician</label>
                  <select
                    value={assignedDoctorId}
                    onChange={(e) => setAssignedDoctorId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Medical History Summary</label>
                <textarea
                  rows={2}
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Pre-existing conditions, past hospitalizations..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Known Allergies</label>
                <input
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all"
                >
                  Complete Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT PATIENT DEMOGRAPHICS MODAL */}
      {editingPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Edit Patient Demographics</h3>
              <button
                onClick={() => setEditingPatient(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3 text-xs mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Emergency Contact</label>
                <input
                  type="text"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Allergies</label>
                <input
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingPatient(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm"
                >
                  Save Demographics
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
