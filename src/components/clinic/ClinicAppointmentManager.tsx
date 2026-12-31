import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  PlusCircle,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  UserCheck,
  Stethoscope,
  Building,
  Edit2,
  Eye,
  AlertCircle,
  X,
  Play,
  ArrowRight,
  Receipt
} from 'lucide-react';
import {
  ClinicAppointment,
  ClinicDoctor,
  ClinicPatient,
  ClinicBranch,
  ClinicAppointmentStatus,
  ClinicSlotConfig
} from '../../types/clinic';
import { DEFAULT_CLINIC_SLOT_CONFIG } from '../../mock/clinicMockData';
import { generateClinicSlots, getEffectiveSlotDuration } from '../../utils/clinicSlotUtils';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicAppointmentManagerProps {
  appointments: ClinicAppointment[];
  doctors: ClinicDoctor[];
  patients: ClinicPatient[];
  branches: ClinicBranch[];
  selectedBranchId?: string;
  activeBranchFilter?: string;
  slotConfig?: ClinicSlotConfig;
  onBookAppointment: (newApt: ClinicAppointment) => void;
  onUpdateStatus?: (aptId: string, status: ClinicAppointmentStatus) => void;
  onUpdateAppointmentStatus?: (aptId: string, status: ClinicAppointmentStatus) => void;
  onReschedule?: (aptId: string, date: string, timeSlot: string, branchId?: string) => void;
  onRescheduleAppointment?: (aptId: string, date: string, timeSlot: string, branchId: string) => void;
  onReassignDoctor?: (aptId: string, doctorId: string, doctorName: string, specialty?: string) => void;
  autoOpenBookModal?: boolean;
  onOpenPatientDossier?: (patient: ClinicPatient) => void;
  onOpenCreatePrescriptionForAppointment?: (apt: ClinicAppointment) => void;
  onOpenCreateInvoiceForAppointment?: (apt: ClinicAppointment) => void;
}

export const ClinicAppointmentManager: React.FC<ClinicAppointmentManagerProps> = ({
  appointments,
  doctors,
  patients,
  branches,
  selectedBranchId,
  activeBranchFilter,
  slotConfig,
  autoOpenBookModal = false,
  onBookAppointment,
  onUpdateStatus,
  onUpdateAppointmentStatus,
  onReschedule,
  onRescheduleAppointment,
  onReassignDoctor,
  onOpenPatientDossier,
  onOpenCreatePrescriptionForAppointment,
  onOpenCreateInvoiceForAppointment
}) => {
  const currentBranch = activeBranchFilter || selectedBranchId || 'all';
  const handleUpdateAppointmentStatus = onUpdateStatus || onUpdateAppointmentStatus;
  const handleRescheduleAppointment = onReschedule || onRescheduleAppointment;

  const { showToast } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [doctorFilter, setDoctorFilter] = useState<string>('All');
  const [branchFilter, setBranchFilter] = useState<string>(currentBranch);
  const [dateFilter, setDateFilter] = useState<string>('All');

  React.useEffect(() => {
    if (activeBranchFilter !== undefined) {
      setBranchFilter(activeBranchFilter);
    }
  }, [activeBranchFilter]);

  // Modals
  const [isBookModalOpen, setIsBookModalOpen] = useState(autoOpenBookModal);

  React.useEffect(() => {
    if (autoOpenBookModal) {
      setIsBookModalOpen(true);
    }
  }, [autoOpenBookModal]);
  const [viewingAppointment, setViewingAppointment] = useState<ClinicAppointment | null>(null);
  const [reschedulingAppointment, setReschedulingAppointment] = useState<ClinicAppointment | null>(null);
  const [reassigningAppointment, setReassigningAppointment] = useState<ClinicAppointment | null>(null);

  // Book form state
  const [bookPatientId, setBookPatientId] = useState(patients[0]?.id || '');
  const [bookDoctorId, setBookDoctorId] = useState(doctors[0]?.id || '');
  const [bookBranchId, setBookBranchId] = useState(branches[0]?.id || 'branch-1');
  const [bookDate, setBookDate] = useState('2026-10-26');
  const [bookTimeSlot, setBookTimeSlot] = useState('11:00 AM - 11:30 AM');
  const [bookType, setBookType] = useState<'In-Clinic Consultation' | 'Follow-up Visit' | 'Diagnostic Review' | 'Telehealth'>('In-Clinic Consultation');
  const [bookSymptoms, setBookSymptoms] = useState('Routine clinical review & vitals check');

  // Reschedule form state
  const [rescheduleDate, setRescheduleDate] = useState('2026-10-27');
  const [rescheduleSlot, setRescheduleSlot] = useState('02:00 PM - 02:30 PM');
  const [rescheduleBranchId, setRescheduleBranchId] = useState('branch-1');

  // Reassign form state
  const [newDoctorId, setNewDoctorId] = useState(doctors[0]?.id || '');

  const activeSlotConfig = slotConfig || DEFAULT_CLINIC_SLOT_CONFIG;

  const dynamicBookSlots = generateClinicSlots(
    activeSlotConfig,
    bookDoctorId,
    bookBranchId,
    bookType
  );

  const dynamicRescheduleSlots = generateClinicSlots(
    activeSlotConfig,
    reschedulingAppointment?.doctorId,
    rescheduleBranchId
  );

  const { slotDuration: effectiveBookDuration, bufferDuration: effectiveBookBuffer } = getEffectiveSlotDuration(
    activeSlotConfig,
    bookDoctorId,
    bookBranchId,
    bookType
  );

  React.useEffect(() => {
    if (dynamicBookSlots.length > 0 && !dynamicBookSlots.includes(bookTimeSlot)) {
      setBookTimeSlot(dynamicBookSlots[0]);
    }
  }, [bookDoctorId, bookBranchId, bookType, slotConfig]);

  const filteredAppointments = appointments.filter(a => {
    const matchesSearch = a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.specialty.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesDoctor = doctorFilter === 'All' || a.doctorId === doctorFilter;
    const matchesBranch = branchFilter === 'all' || a.branchId === branchFilter;
    const matchesDate = dateFilter === 'All' || (dateFilter === 'Today' && a.date === '2026-10-26');

    return matchesSearch && matchesStatus && matchesDoctor && matchesBranch && matchesDate;
  });

  const handleOpenBookModal = () => {
    setBookPatientId(patients[0]?.id || '');
    setBookDoctorId(doctors[0]?.id || '');
    setBookBranchId(branches[0]?.id || 'branch-1');
    setBookDate('2026-10-26');
    setBookTimeSlot('11:00 AM - 11:30 AM');
    setBookType('In-Clinic Consultation');
    setBookSymptoms('Routine ambulatory health review');
    setIsBookModalOpen(true);
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === bookPatientId) || patients[0];
    const doctor = doctors.find(d => d.id === bookDoctorId) || doctors[0];
    const branch = branches.find(b => b.id === bookBranchId) || branches[0];

    const newAppointment: ClinicAppointment = {
      id: `APT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId: patient.id,
      patientName: patient.name,
      patientPhone: patient.phone,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      branchId: branch.id,
      branchName: branch.name,
      date: bookDate,
      timeSlot: bookTimeSlot,
      type: bookType,
      status: 'Confirmed',
      fee: doctor.consultationFee,
      paymentStatus: 'Pending',
      symptoms: bookSymptoms
    };

    onBookAppointment(newAppointment);
    setIsBookModalOpen(false);
    showToast('success', 'Appointment Booked', `Confirmed slot for ${patient.name} with ${doctor.name}.`);
  };

  const handleSaveReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reschedulingAppointment) return;

    handleRescheduleAppointment?.(reschedulingAppointment.id, rescheduleDate, rescheduleSlot, rescheduleBranchId);
    setReschedulingAppointment(null);
    showToast('success', 'Appointment Rescheduled', `Updated to ${rescheduleDate} at ${rescheduleSlot}.`);
  };

  const handleSaveReassign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reassigningAppointment) return;

    const doc = doctors.find(d => d.id === newDoctorId);
    if (!doc) return;

    onReassignDoctor?.(reassigningAppointment.id, doc.id, doc.name, doc.specialty);
    setReassigningAppointment(null);
    showToast('success', 'Physician Reassigned', `Consultation assigned to ${doc.name}.`);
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
                Centralized Appointment Management Queue
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Live ambulatory consultations across all clinic branches with instant status transitions & check-in
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700">
              <Clock className="w-3.5 h-3.5 text-sky-600" />
              <span className="font-medium">Slot Duration:</span>
              <span className="font-black text-slate-900">{activeSlotConfig.defaultSlotDuration}m</span>
              {activeSlotConfig.bufferDuration > 0 && (
                <span className="text-slate-400 font-normal">(+{activeSlotConfig.bufferDuration}m buf)</span>
              )}
            </div>

            <button
              onClick={handleOpenBookModal}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patient, doctor, ID..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Checked In">Checked In</option>
              <option value="In Consultation">In Consultation</option>
              <option value="Completed">Completed</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Cancelled">Cancelled</option>
              <option value="No Show">No Show</option>
            </select>
          </div>

          <div>
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              <option value="All">All Physicians</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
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
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
            >
              <option value="All">All Dates</option>
              <option value="Today">Today Only (26 Oct)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appointment Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/75 border-b border-slate-200/80 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4 font-bold">Appt ID & Date</th>
                <th className="py-3.5 px-4 font-bold">Patient Details</th>
                <th className="py-3.5 px-4 font-bold">Doctor & Specialty</th>
                <th className="py-3.5 px-4 font-bold">Branch & Mode</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold">Fee / Billing</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 text-xs">
                    No appointments match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map(apt => (
                  <tr key={apt.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-sky-700">{apt.id}</span>
                      <p className="font-semibold text-slate-900 mt-0.5">{apt.date}</p>
                      <p className="text-[10px] text-slate-400">{apt.timeSlot}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900">{apt.patientName}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{apt.patientPhone}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">{apt.doctorName}</p>
                      <p className="text-[11px] text-sky-700">{apt.specialty}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-slate-800 truncate max-w-[150px]">{apt.branchName}</p>
                      <span className="text-[10px] text-slate-400 block">{apt.type}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        apt.status === 'In Consultation'
                          ? 'bg-sky-50 text-sky-700 border-sky-200 animate-pulse'
                          : apt.status === 'Checked In'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : apt.status === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : apt.status === 'Completed'
                          ? 'bg-slate-100 text-slate-700 border-slate-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {apt.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 text-sm">₹{apt.fee}</span>
                      <p className={`text-[10px] font-semibold ${apt.paymentStatus === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {apt.paymentStatus}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setViewingAppointment(apt)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {apt.status === 'Confirmed' && (
                          <button
                            onClick={() => {
                              handleUpdateAppointmentStatus?.(apt.id, 'Checked In');
                              showToast('success', 'Patient Checked In', `${apt.patientName} has arrived at ${apt.branchName}.`);
                            }}
                            className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-bold cursor-pointer"
                            title="Check In"
                          >
                            Check In
                          </button>
                        )}

                        {apt.status === 'Checked In' && (
                          <button
                            onClick={() => {
                              handleUpdateAppointmentStatus?.(apt.id, 'In Consultation');
                              showToast('info', 'Consultation Started', `${apt.patientName} entered doctor chamber.`);
                            }}
                            className="px-2 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold cursor-pointer shadow-2xs"
                            title="Start Consultation"
                          >
                            Start
                          </button>
                        )}

                        {apt.status === 'In Consultation' && (
                          <button
                            onClick={() => {
                              handleUpdateAppointmentStatus?.(apt.id, 'Completed');
                              showToast('success', 'Consultation Finished', `Consultation for ${apt.patientName} marked completed.`);
                            }}
                            className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer shadow-2xs"
                            title="Mark Completed"
                          >
                            Complete
                          </button>
                        )}

                        <button
                          onClick={() => setReschedulingAppointment(apt)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          title="Reschedule"
                        >
                          <Clock className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* APPOINTMENT DETAILS MODAL */}
      {viewingAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                  {viewingAppointment.id}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">Appointment Details</h3>
              </div>
              <button
                onClick={() => setViewingAppointment(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 mt-4">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Patient:</span>
                  <span className="font-bold text-slate-900">{viewingAppointment.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Physician:</span>
                  <span className="font-semibold text-sky-700">{viewingAppointment.doctorName} ({viewingAppointment.specialty})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Branch Center:</span>
                  <span className="text-slate-800">{viewingAppointment.branchName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Time:</span>
                  <span className="font-semibold text-slate-900">{viewingAppointment.date} • {viewingAppointment.timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Appointment Mode:</span>
                  <span className="text-slate-800">{viewingAppointment.type}</span>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-500 text-[10px] uppercase block mb-1">Chief Complaints / Clinical Notes</span>
                <p className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-slate-700 leading-relaxed">
                  {viewingAppointment.symptoms}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 flex justify-between items-center">
                <div>
                  <span className="text-[11px] text-sky-700 font-semibold">Consultation Tariff</span>
                  <p className="text-lg font-black text-slate-900">₹{viewingAppointment.fee}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                  viewingAppointment.paymentStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  Payment: {viewingAppointment.paymentStatus}
                </span>
              </div>
            </div>

            {/* Quick Transition Buttons */}
            <div className="mt-5 pt-3 border-t border-slate-100 flex flex-wrap gap-2 justify-end">
              <button
                onClick={() => {
                  const pat = patients.find(p => p.id === viewingAppointment.patientId);
                  if (pat && onOpenPatientDossier) onOpenPatientDossier(pat);
                  setViewingAppointment(null);
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Patient Dossier
              </button>

              <button
                onClick={() => {
                  onOpenCreatePrescriptionForAppointment?.(viewingAppointment);
                  setViewingAppointment(null);
                }}
                className="px-3 py-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold hover:bg-sky-100"
              >
                Issue e-Rx
              </button>

              <button
                onClick={() => {
                  onOpenCreateInvoiceForAppointment?.(viewingAppointment);
                  setViewingAppointment(null);
                }}
                className="px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100"
              >
                Generate Invoice
              </button>

              <button
                onClick={() => {
                  setReassigningAppointment(viewingAppointment);
                  setViewingAppointment(null);
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
              >
                Reassign Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOOK APPOINTMENT MODAL */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">Book Patient Appointment</h3>
              </div>
              <button
                onClick={() => setIsBookModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBook} className="space-y-3.5 text-xs mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Registered Patient</label>
                <select
                  value={bookPatientId}
                  onChange={(e) => setBookPatientId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  required
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id}) - {p.phone}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Select Clinic Branch</label>
                  <select
                    value={bookBranchId}
                    onChange={(e) => setBookBranchId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Select Physician</label>
                  <select
                    value={bookDoctorId}
                    onChange={(e) => setBookDoctorId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Appointment Date</label>
                  <input
                    type="date"
                    value={bookDate}
                    onChange={(e) => setBookDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={bookTimeSlot}
                    onChange={(e) => setBookTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                  >
                    {dynamicBookSlots.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Consultation Mode / Type</label>
                <select
                  value={bookType}
                  onChange={(e) => setBookType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                >
                  <option value="In-Clinic Consultation">In-Clinic Consultation</option>
                  <option value="Follow-up Visit">Follow-up Visit</option>
                  <option value="Diagnostic Review">Diagnostic Review</option>
                  <option value="Telehealth">Telehealth (Remote)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Symptoms / Purpose</label>
                <textarea
                  rows={2}
                  value={bookSymptoms}
                  onChange={(e) => setBookSymptoms(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  required
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm"
                >
                  Confirm & Reserve Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RESCHEDULE MODAL */}
      {reschedulingAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Reschedule Consultation</h3>
              <button
                onClick={() => setReschedulingAppointment(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReschedule} className="space-y-3 text-xs mt-4">
              <p className="text-slate-600">
                Rescheduling appointment for <strong>{reschedulingAppointment.patientName}</strong> with <strong>{reschedulingAppointment.doctorName}</strong>.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">New Date</label>
                <input
                  type="date"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">New Slot</label>
                <select
                  value={rescheduleSlot}
                  onChange={(e) => setRescheduleSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                >
                  {dynamicRescheduleSlots.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Branch</label>
                <select
                  value={rescheduleBranchId}
                  onChange={(e) => setRescheduleBranchId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                >
                  {branches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReschedulingAppointment(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold"
                >
                  Save Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REASSIGN DOCTOR MODAL */}
      {reassigningAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Reassign Physician</h3>
              <button
                onClick={() => setReassigningAppointment(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReassign} className="space-y-3 text-xs mt-4">
              <p className="text-slate-600">
                Reassign patient <strong>{reassigningAppointment.patientName}</strong> ({reassigningAppointment.timeSlot}) to another available physician.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Physician</label>
                <select
                  value={newDoctorId}
                  onChange={(e) => setNewDoctorId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReassigningAppointment(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold"
                >
                  Confirm Reassignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
