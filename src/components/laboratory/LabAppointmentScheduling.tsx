import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { labService } from '../../services/labService';
import { LabAppointment, LabPackage } from '../../types/laboratory';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Truck,
  Building,
  UserCheck,
  ChevronRight,
  Filter,
  Check,
  X,
  CreditCard,
  Sparkles
} from 'lucide-react';

export const LabAppointmentScheduling: React.FC = () => {
  const { showToast } = usePlatform();
  const [appointments, setAppointments] = useState<LabAppointment[]>(labService.getAppointments());
  const [packages] = useState<LabPackage[]>(labService.getPackages());

  // Filter states
  const [typeFilter, setTypeFilter] = useState<'all' | 'home_collection' | 'center_visit'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'phlebotomist_assigned' | 'sample_collected' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Assign phlebotomist modal
  const [assigningApt, setAssigningApt] = useState<LabAppointment | null>(null);
  const [selectedPhlebotomist, setSelectedPhlebotomist] = useState('Ramesh Chander (Senior Phlebotomist)');
  const [phlebPhone, setPhlebPhone] = useState('+91 98110 55432');

  // Book appointment modal
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState<number>(32);
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState('+91 ');
  const [bookType, setBookType] = useState<'home_collection' | 'center_visit'>('home_collection');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('110045');
  const [slotDate, setSlotDate] = useState('2026-10-22');
  const [timeSlot, setTimeSlot] = useState('07:30 AM - 08:30 AM');
  const [selectedPackageName, setSelectedPackageName] = useState(packages[0]?.title || 'Executive Full Body Health Check');
  const [specialNote, setSpecialNote] = useState('');

  const refreshData = () => {
    setAppointments(
      labService.getAppointments({
        type: typeFilter,
        status: statusFilter
      })
    );
  };

  useEffect(() => {
    refreshData();
    const unsub = labService.subscribe(refreshData);
    return () => unsub();
  }, [typeFilter, statusFilter]);

  const filteredAppointments = appointments.filter((apt) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      apt.patientName.toLowerCase().includes(q) ||
      apt.bookingRef.toLowerCase().includes(q) ||
      apt.packageOrTestNames.some((p) => p.toLowerCase().includes(q)) ||
      (apt.phlebotomistName && apt.phlebotomistName.toLowerCase().includes(q))
    );
  });

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningApt) return;

    labService.assignPhlebotomist(assigningApt.id, selectedPhlebotomist, phlebPhone);
    setAssigningApt(null);
    refreshData();
    showToast('success', 'Phlebotomist Dispatched', `Assigned ${selectedPhlebotomist} for ${assigningApt.patientName}.`);
  };

  const handleStatusChange = (id: string, nextStatus: LabAppointment['status']) => {
    labService.updateAppointmentStatus(id, nextStatus);
    refreshData();
    showToast('info', 'Status Updated', `Appointment marked as ${nextStatus.replace('_', ' ')}.`);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      showToast('warning', 'Patient Name Required', 'Please enter patient name.');
      return;
    }

    const pkg = packages.find((p) => p.title === selectedPackageName);
    const fee = pkg ? pkg.price : 999;

    labService.createAppointment({
      patientId: `pat-${Date.now()}`,
      patientName: patientName.trim(),
      patientAge: Number(patientAge),
      patientGender,
      patientPhone: patientPhone.trim(),
      patientAddress: bookType === 'home_collection' ? address.trim() : undefined,
      patientPincode: bookType === 'home_collection' ? pincode.trim() : undefined,
      type: bookType,
      slotDate,
      timeSlot,
      packageOrTestNames: [selectedPackageName],
      sampleType: 'Whole Blood (Venous EDTA & Serum)',
      paymentStatus: 'paid',
      totalFee: fee,
      specialInstructions: specialNote.trim()
    });

    setIsBookModalOpen(false);
    refreshData();
    showToast('success', 'Appointment Scheduled', `Booked for ${patientName} on ${slotDate} (${timeSlot}).`);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-100 text-teal-800">
              Phlebotomy Operations
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Home Collection & Walk-In Desk</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Appointment & Sample Collection Dispatch
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Coordinate mobile phlebotomist field dispatches, walk-in laboratory appointments, and cold-chain sample intake.
          </p>
        </div>

        <button
          onClick={() => setIsBookModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Book Sample Collection</span>
        </button>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Home Pickups Today</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              {appointments.filter((a) => a.type === 'home_collection').length}
            </span>
            <span className="text-[10px] text-teal-600 font-bold">Mobile Units</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Walk-In Center Visits</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              {appointments.filter((a) => a.type === 'center_visit').length}
            </span>
            <span className="text-[10px] text-sky-600 font-bold">Phlebotomy Booth</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Samples Collected</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-700">
              {appointments.filter((a) => a.status === 'sample_collected' || a.status === 'completed').length}
            </span>
            <span className="text-[10px] text-emerald-600 font-bold">En Route to Lab</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Pending Phlebotomists</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-700">
              {appointments.filter((a) => a.status === 'confirmed').length}
            </span>
            <span className="text-[10px] text-amber-600 font-bold">Needs Assignment</span>
          </div>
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
            placeholder="Search appointments by Patient Name, Booking Ref, or Phlebotomist..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs">
          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Modes</option>
            <option value="home_collection">🏠 Home Phlebotomy</option>
            <option value="center_visit">🏥 Center Visit</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed (Pending Assignment)</option>
            <option value="phlebotomist_assigned">Phlebotomist Assigned</option>
            <option value="sample_collected">Sample Collected</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Appointments List Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
        {filteredAppointments.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-700">No scheduled sample collections match your filter</h4>
            <p className="text-[11px] text-slate-400">Click &ldquo;Book Sample Collection&rdquo; to schedule a new home visit or center appointment.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Patient Details</th>
                  <th className="py-3 px-4">Mode & Address</th>
                  <th className="py-3 px-4">Slot Time</th>
                  <th className="py-3 px-4">Package / Tests</th>
                  <th className="py-3 px-4">Phlebotomist</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Booking Ref */}
                    <td className="py-3 px-4 font-mono font-bold text-teal-700">
                      {apt.bookingRef}
                    </td>

                    {/* Patient */}
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block">{apt.patientName}</span>
                      <span className="text-[10px] text-slate-500 block">
                        {apt.patientAge}y • {apt.patientGender} • {apt.patientPhone}
                      </span>
                    </td>

                    {/* Mode & Address */}
                    <td className="py-3 px-4">
                      {apt.type === 'home_collection' ? (
                        <div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                            <Truck className="w-3 h-3" />
                            <span>Home Pickup</span>
                          </span>
                          <span className="text-[10px] text-slate-500 block mt-0.5 truncate max-w-xs">
                            {apt.patientAddress} (PIN: {apt.patientPincode})
                          </span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                          <Building className="w-3 h-3" />
                          <span>Center Visit</span>
                        </span>
                      )}
                    </td>

                    {/* Slot */}
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-900 block">{apt.slotDate}</span>
                      <span className="text-[10px] text-slate-500 block">{apt.timeSlot}</span>
                    </td>

                    {/* Tests */}
                    <td className="py-3 px-4">
                      <span className="font-medium text-slate-800 block truncate max-w-xs">
                        {apt.packageOrTestNames.join(', ')}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600">
                        ₹{apt.totalFee} • {apt.paymentStatus === 'paid' ? 'Paid Online' : 'Pay on Collection'}
                      </span>
                    </td>

                    {/* Phlebotomist */}
                    <td className="py-3 px-4">
                      {apt.phlebotomistName ? (
                        <div>
                          <span className="font-bold text-slate-900 block">{apt.phlebotomistName}</span>
                          <span className="text-[10px] text-slate-400 block">{apt.phlebotomistPhone}</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAssigningApt(apt)}
                          className="px-2.5 py-1 text-[11px] font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg border border-amber-200 transition-colors cursor-pointer"
                        >
                          + Assign Staff
                        </button>
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                          apt.status === 'sample_collected'
                            ? 'bg-indigo-100 text-indigo-900'
                            : apt.status === 'phlebotomist_assigned'
                            ? 'bg-sky-100 text-sky-900'
                            : apt.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {apt.status.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      {apt.status === 'confirmed' ? (
                        <button
                          onClick={() => setAssigningApt(apt)}
                          className="px-2.5 py-1 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer transition-colors"
                        >
                          Dispatch
                        </button>
                      ) : apt.status === 'phlebotomist_assigned' ? (
                        <button
                          onClick={() => handleStatusChange(apt.id, 'sample_collected')}
                          className="px-2.5 py-1 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer transition-colors"
                        >
                          Mark Collected
                        </button>
                      ) : apt.status === 'sample_collected' ? (
                        <button
                          onClick={() => handleStatusChange(apt.id, 'completed')}
                          className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg cursor-pointer transition-colors"
                        >
                          Intake to Lab
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium">Completed</span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ASSIGN PHLEBOTOMIST MODAL */}
      {assigningApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Dispatch Mobile Phlebotomist
              </h3>
              <button onClick={() => setAssigningApt(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAssignSubmit} className="mt-4 space-y-4">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="font-bold text-slate-900">{assigningApt.patientName}</div>
                <div className="text-slate-500">Ref: {assigningApt.bookingRef} • Slot: {assigningApt.timeSlot}</div>
                {assigningApt.patientAddress && (
                  <div className="text-slate-600 pt-1 border-t border-slate-200">
                    📍 {assigningApt.patientAddress} (PIN: {assigningApt.patientPincode})
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Select Certified Phlebotomist
                </label>
                <select
                  value={selectedPhlebotomist}
                  onChange={(e) => setSelectedPhlebotomist(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                >
                  <option value="Ramesh Chander (Senior Phlebotomist)">Ramesh Chander (Senior Phlebotomist) • North Zone</option>
                  <option value="Deepak Verma (Mobile Phlebotomist)">Deepak Verma (Mobile Phlebotomist) • Central Zone</option>
                  <option value="Kavita Sen (Phlebotomist Lead)">Kavita Sen (Phlebotomist Lead) • South Zone</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Phlebotomist Contact Phone
                </label>
                <input
                  type="text"
                  value={phlebPhone}
                  onChange={(e) => setPhlebPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAssigningApt(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs cursor-pointer"
                >
                  Confirm Dispatch & Send SMS
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BOOK APPOINTMENT MODAL */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Book Diagnostic Sample Collection
              </h3>
              <button onClick={() => setIsBookModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBookSubmit} className="mt-4 space-y-3.5">
              
              {/* Type Switcher */}
              <div className="flex bg-slate-100 p-1 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setBookType('home_collection')}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    bookType === 'home_collection' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  🏠 Home Sample Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setBookType('center_visit')}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    bookType === 'center_visit' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  🏥 Walk-In Center Visit
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Patient Full Name</label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Meera Saxena"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-teal-500/20"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={patientAge}
                    onChange={(e) => setPatientAge(Number(e.target.value))}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value as any)}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile</label>
                  <input
                    type="text"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Health Package or Test</label>
                <select
                  value={selectedPackageName}
                  onChange={(e) => setSelectedPackageName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title} (₹{p.price} • {p.testCount} tests)
                    </option>
                  ))}
                </select>
              </div>

              {bookType === 'home_collection' && (
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Address & Landmark</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House No, Apartment, Street"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Pincode</label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={slotDate}
                    onChange={(e) => setSlotDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="06:30 AM - 07:30 AM">06:30 AM - 07:30 AM (Fasting)</option>
                    <option value="07:30 AM - 08:30 AM">07:30 AM - 08:30 AM (Fasting)</option>
                    <option value="08:30 AM - 09:30 AM">08:30 AM - 09:30 AM</option>
                    <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Special Clinical Instructions (Optional)</label>
                <input
                  type="text"
                  value={specialNote}
                  onChange={(e) => setSpecialNote(e.target.value)}
                  placeholder="e.g. Ring intercom 402, patient observing 10h fast"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs cursor-pointer"
                >
                  Confirm & Schedule Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
