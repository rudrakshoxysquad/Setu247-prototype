import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Calendar, 
  Clock, 
  Video, 
  Building2, 
  FileText, 
  XCircle, 
  ArrowLeft,
  Download,
  FlaskConical,
  Activity,
  HeartPulse,
  Siren,
  PlusCircle,
  ShieldCheck,
  Search
} from 'lucide-react';
import { Prescription, PatientServiceBooking } from '../../types';

export const AppointmentList: React.FC = () => {
  const { 
    appointments, 
    serviceBookings,
    cancelAppointment, 
    cancelServiceBooking,
    setPatientScreen, 
    setSelectedAppointmentId,
    setSelectedDoctorId
  } = usePlatform();

  const [activeStatusTab, setActiveStatusTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'doctor' | 'laboratory' | 'paramedical' | 'equipment'>('all');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [selectedServiceSlip, setSelectedServiceSlip] = useState<PatientServiceBooking | null>(null);
  const [searchFilter, setSearchFilter] = useState('');

  // Unify Doctor Appointments into unified booking shape for list filtering
  interface DisplayBooking {
    id: string;
    bookingRef: string;
    kind: 'doctor' | 'service';
    category: 'doctor' | 'laboratory' | 'paramedical' | 'equipment' | 'ambulance';
    categoryTitle: string;
    title: string;
    providerName: string;
    providerAvatar?: string;
    patientName: string;
    patientRelation?: string;
    date: string;
    timeSlot: string;
    mode: string;
    type?: 'video' | 'in-clinic';
    status: 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
    fee: number;
    paymentStatus: string;
    paymentMethod: string;
    symptoms?: string;
    notes?: string;
    prescription?: Prescription;
    doctorId?: string;
    rawService?: PatientServiceBooking;
  }

  const doctorBookings: DisplayBooking[] = appointments.map(apt => ({
    id: apt.id,
    bookingRef: `PRAN-DOC-${apt.id.replace('apt-', '')}`,
    kind: 'doctor',
    category: 'doctor',
    categoryTitle: 'Doctor Consultation',
    title: `${apt.doctorSpecialty} Consultation`,
    providerName: apt.doctorName,
    providerAvatar: apt.doctorAvatar,
    patientName: apt.patientName,
    patientRelation: apt.patientRelation,
    date: apt.date,
    timeSlot: apt.timeSlot,
    mode: apt.type === 'video' ? 'Telehealth Video' : 'In-Clinic Pass',
    type: apt.type,
    status: apt.status,
    fee: apt.fee,
    paymentStatus: apt.paymentStatus,
    paymentMethod: apt.paymentMethod,
    symptoms: apt.symptoms,
    prescription: apt.prescription,
    doctorId: apt.doctorId
  }));

  const otherBookings: DisplayBooking[] = serviceBookings.map(sb => ({
    id: sb.id,
    bookingRef: sb.bookingRef,
    kind: 'service',
    category: sb.category,
    categoryTitle: sb.categoryTitle,
    title: sb.title,
    providerName: sb.providerName,
    providerAvatar: sb.providerAvatar,
    patientName: sb.patientName,
    patientRelation: sb.patientRelation,
    date: sb.date,
    timeSlot: sb.timeSlot,
    mode: sb.mode,
    status: sb.status,
    fee: sb.fee,
    paymentStatus: sb.paymentStatus,
    paymentMethod: sb.paymentMethod,
    notes: sb.notes,
    rawService: sb
  }));

  const allCombinedBookings = [...doctorBookings, ...otherBookings];

  // Counts by status
  const upcomingCount = allCombinedBookings.filter(b => b.status === 'confirmed' || b.status === 'in-progress').length;
  const completedCount = allCombinedBookings.filter(b => b.status === 'completed').length;
  const cancelledCount = allCombinedBookings.filter(b => b.status === 'cancelled').length;

  // Filter by status tab
  const statusFiltered = allCombinedBookings.filter(b => {
    if (activeStatusTab === 'upcoming') {
      return b.status === 'confirmed' || b.status === 'in-progress';
    }
    if (activeStatusTab === 'past') {
      return b.status === 'completed';
    }
    return b.status === 'cancelled';
  });

  // Filter by category tab
  const categoryFiltered = statusFiltered.filter(b => {
    if (activeCategoryTab === 'all') return true;
    return b.category === activeCategoryTab;
  });

  // Filter by search
  const currentList = categoryFiltered.filter(b => {
    if (!searchFilter.trim()) return true;
    const q = searchFilter.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.providerName.toLowerCase().includes(q) ||
      b.bookingRef.toLowerCase().includes(q) ||
      b.categoryTitle.toLowerCase().includes(q) ||
      b.patientName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">
              My Bookings & Consultations
            </h2>
            <p className="text-[11px] text-slate-500">
              Track scheduled doctor visits, home lab tests, and care shifts
            </p>
          </div>
        </div>

        <button
          onClick={() => setPatientScreen('services')}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>New Booking</span>
        </button>
      </div>

      {/* Status Tabs: Upcoming / Completed / Cancelled */}
      <div className="flex bg-slate-200/80 p-1 rounded-2xl">
        <button
          onClick={() => setActiveStatusTab('upcoming')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeStatusTab === 'upcoming'
              ? 'bg-white text-sky-700 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>Upcoming / Active</span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
            activeStatusTab === 'upcoming' ? 'bg-sky-100 text-sky-700' : 'bg-slate-300/70 text-slate-700'
          }`}>
            {upcomingCount}
          </span>
        </button>
        <button
          onClick={() => setActiveStatusTab('past')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeStatusTab === 'past'
              ? 'bg-white text-sky-700 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>Completed</span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
            activeStatusTab === 'past' ? 'bg-sky-100 text-sky-700' : 'bg-slate-300/70 text-slate-700'
          }`}>
            {completedCount}
          </span>
        </button>
        <button
          onClick={() => setActiveStatusTab('cancelled')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeStatusTab === 'cancelled'
              ? 'bg-white text-sky-700 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>Cancelled</span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
            activeStatusTab === 'cancelled' ? 'bg-sky-100 text-sky-700' : 'bg-slate-300/70 text-slate-700'
          }`}>
            {cancelledCount}
          </span>
        </button>
      </div>

      {/* Category Filter Pills & Search */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setActiveCategoryTab('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategoryTab === 'all'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Bookings ({statusFiltered.length})
          </button>
          <button
            onClick={() => setActiveCategoryTab('doctor')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategoryTab === 'doctor'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Doctor Visits ({statusFiltered.filter(b => b.category === 'doctor').length})
          </button>
          <button
            onClick={() => setActiveCategoryTab('laboratory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategoryTab === 'laboratory'
                ? 'bg-tealbrand-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Diagnostic & Labs ({statusFiltered.filter(b => b.category === 'laboratory').length})
          </button>
          <button
            onClick={() => setActiveCategoryTab('paramedical')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategoryTab === 'paramedical'
                ? 'bg-purple-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Home Care ({statusFiltered.filter(b => b.category === 'paramedical').length})
          </button>
          <button
            onClick={() => setActiveCategoryTab('equipment')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategoryTab === 'equipment'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Equipment & SOS ({statusFiltered.filter(b => b.category === 'equipment' || b.category === 'ambulance').length})
          </button>
        </div>

        {/* Search within bookings */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search booking by ref ID, doctor, lab, or test..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Bookings List */}
      {currentList.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200/80">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h4 className="text-xs font-bold text-slate-700">No {activeStatusTab} bookings found</h4>
          <p className="text-[11px] text-slate-500 mt-1">
            {activeStatusTab === 'upcoming' 
              ? 'You do not have any active bookings under this filter. Browse our services to schedule a consultation or test.' 
              : 'No past booking records match the selected category.'}
          </p>
          <button
            onClick={() => setPatientScreen('services')}
            className="mt-4 px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-700 transition-colors cursor-pointer"
          >
            Explore Services Provided by Us
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {currentList.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card hover:border-sky-300 transition-all"
            >
              {/* Header row: ID, Category & Status */}
              <div className="flex items-start justify-between pb-3 border-b border-slate-100 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 font-mono">
                    {booking.bookingRef}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                    booking.category === 'doctor'
                      ? 'bg-sky-50 text-sky-700 border-sky-200'
                      : booking.category === 'laboratory'
                      ? 'bg-teal-50 text-teal-700 border-teal-200'
                      : booking.category === 'paramedical'
                      ? 'bg-purple-50 text-purple-700 border-purple-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {booking.categoryTitle}
                  </span>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      booking.status === 'confirmed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : booking.status === 'in-progress'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : booking.status === 'completed'
                        ? 'bg-sky-50 text-sky-700 border border-sky-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
              </div>

              {/* Booking Body: Avatar, Name, Slot */}
              <div className="flex items-start gap-3 mt-3">
                {booking.providerAvatar ? (
                  <img
                    src={booking.providerAvatar}
                    alt={booking.providerName}
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 font-bold flex-shrink-0">
                    {booking.category === 'laboratory' && <FlaskConical className="w-6 h-6 text-teal-600" />}
                    {booking.category === 'paramedical' && <Activity className="w-6 h-6 text-purple-600" />}
                    {booking.category === 'equipment' && <HeartPulse className="w-6 h-6 text-amber-600" />}
                    {booking.category === 'ambulance' && <Siren className="w-6 h-6 text-rose-600" />}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {booking.title}
                  </h3>
                  <p className="text-[11px] text-sky-700 font-semibold truncate">
                    {booking.providerName}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Patient: <strong>{booking.patientName}</strong> {booking.patientRelation ? `(${booking.patientRelation})` : ''}
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-extrabold text-slate-900">₹{booking.fee}</p>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {booking.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                  </span>
                </div>
              </div>

              {/* Slot & Delivery Mode */}
              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs text-slate-600 flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-medium text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {booking.date}
                  </span>
                  <span className="flex items-center gap-1 font-medium text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {booking.timeSlot}
                  </span>
                </div>

                <span className="text-[11px] font-bold text-slate-800 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                  {booking.mode}
                </span>
              </div>

              {/* Notes or Symptoms */}
              {(booking.notes || booking.symptoms) && (
                <p className="text-[11px] text-slate-500 mt-2 bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                  <strong>Notes:</strong> {booking.notes || booking.symptoms}
                </p>
              )}

              {/* Action Buttons */}
              <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                {/* Doctor Consultations Actions */}
                {booking.kind === 'doctor' && (
                  <>
                    {booking.status === 'confirmed' && (
                      <>
                        <button
                          onClick={() => cancelAppointment(booking.id)}
                          className="text-xs font-semibold text-rose-600 hover:text-rose-800 px-3 py-1.5 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          Cancel Slot
                        </button>

                        {booking.type === 'video' ? (
                          <button
                            onClick={() => {
                              setSelectedAppointmentId(booking.id);
                              setPatientScreen('telehealth');
                            }}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-2xs transition-all cursor-pointer"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Join Video Room</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => alert(`Official Clinic Pass\nToken: #TOKEN-B14\nDoctor: ${booking.providerName}\nDate: ${booking.date} at ${booking.timeSlot}\nPlease present this token at the front clinic reception.`)}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-2xs transition-all cursor-pointer"
                          >
                            <Building2 className="w-3.5 h-3.5" />
                            <span>View Clinic Pass</span>
                          </button>
                        )}
                      </>
                    )}

                    {booking.status === 'completed' && (
                      <>
                        {booking.prescription ? (
                          <button
                            onClick={() => setSelectedPrescription(booking.prescription!)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold hover:bg-sky-100 transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>View Digital Prescription</span>
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400">Prescription processing</span>
                        )}

                        <button
                          onClick={() => {
                            if (booking.doctorId) setSelectedDoctorId(booking.doctorId);
                            setPatientScreen('doctor-detail');
                          }}
                          className="text-xs font-semibold text-sky-600 hover:text-sky-800 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          Book Follow-up
                        </button>
                      </>
                    )}

                    {booking.status === 'cancelled' && (
                      <div className="flex items-center justify-between w-full text-xs text-slate-500">
                        <span className="text-[11px] text-rose-600">Refund completed to original payment method.</span>
                        <button
                          onClick={() => {
                            if (booking.doctorId) setSelectedDoctorId(booking.doctorId);
                            setPatientScreen('doctor-detail');
                          }}
                          className="font-bold text-sky-600 hover:underline cursor-pointer"
                        >
                          Rebook
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* Service Bookings Actions (Labs, Paramedical, Equipment) */}
                {booking.kind === 'service' && booking.rawService && (
                  <>
                    {(booking.status === 'confirmed' || booking.status === 'in-progress') && (
                      <>
                        <button
                          onClick={() => cancelServiceBooking(booking.id)}
                          className="text-xs font-semibold text-rose-600 hover:text-rose-800 px-3 py-1.5 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          Cancel Booking
                        </button>

                        <button
                          onClick={() => setSelectedServiceSlip(booking.rawService!)}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-2xs transition-all cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Booking Slip</span>
                        </button>
                      </>
                    )}

                    {booking.status === 'completed' && (
                      <>
                        <button
                          onClick={() => setSelectedServiceSlip(booking.rawService!)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 text-teal-700 border border-teal-200 text-xs font-bold hover:bg-teal-100 transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Official Report / Receipt</span>
                        </button>

                        <button
                          onClick={() => setPatientScreen('services')}
                          className="text-xs font-semibold text-sky-600 hover:text-sky-800 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          Re-Order Service
                        </button>
                      </>
                    )}

                    {booking.status === 'cancelled' && (
                      <div className="flex items-center justify-between w-full text-xs text-slate-500">
                        <span className="text-[11px] text-rose-600">Refund credited to original payment method.</span>
                        <button
                          onClick={() => setPatientScreen('services')}
                          className="font-bold text-sky-600 hover:underline cursor-pointer"
                        >
                          Re-Book Service
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Prescription Viewer Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                  e-Prescription #{selectedPrescription.id}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Issued by {selectedPrescription.doctorName}
                </h3>
                <p className="text-[10px] text-slate-400">Date: {selectedPrescription.issuedAt}</p>
              </div>
              <button
                onClick={() => setSelectedPrescription(null)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-700 text-[11px]">Diagnosis:</span>
                <p className="text-slate-900 font-semibold mt-0.5">{selectedPrescription.diagnosis}</p>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Prescribed Medications
                </h4>
                <div className="space-y-2">
                  {selectedPrescription.medications.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-slate-900">{m.name}</span>
                        <span className="text-sky-700 font-semibold">{m.dosage}</span>
                      </div>
                      <div className="flex gap-4 text-[11px] text-slate-500 mt-1">
                        <span>Freq: {m.frequency}</span>
                        <span>Duration: {m.duration}</span>
                      </div>
                      {m.instructions && (
                        <p className="text-[10px] text-slate-600 mt-1 italic">
                          Instruction: {m.instructions}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900">
                <span className="font-bold text-[11px]">Doctor Advice & Precautions:</span>
                <p className="text-[11px] mt-0.5">{selectedPrescription.advice}</p>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => {
                  alert('Prescription exported as PDF to patient downloads.');
                  setSelectedPrescription(null);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Service Booking Slip Viewer Modal */}
      {selectedServiceSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                  REF #{selectedServiceSlip.bookingRef}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {selectedServiceSlip.title}
                </h3>
                <p className="text-[11px] text-teal-700 font-semibold">{selectedServiceSlip.providerName}</p>
              </div>
              <button
                onClick={() => setSelectedServiceSlip(null)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Service Category:</span>
                  <span className="font-semibold text-slate-800">{selectedServiceSlip.categoryTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Delivery Mode:</span>
                  <span className="font-semibold text-slate-800">{selectedServiceSlip.mode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Date:</span>
                  <span className="font-semibold text-slate-800">{selectedServiceSlip.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Time Slot:</span>
                  <span className="font-semibold text-slate-800">{selectedServiceSlip.timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Patient:</span>
                  <span className="font-semibold text-slate-800">{selectedServiceSlip.patientName}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold text-slate-900">
                  <span>Amount Paid:</span>
                  <span className="text-emerald-700">₹{selectedServiceSlip.fee} ({selectedServiceSlip.paymentMethod})</span>
                </div>
              </div>

              {selectedServiceSlip.notes && (
                <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sky-900">
                  <span className="font-bold text-[11px] block mb-1">Service Instructions:</span>
                  <p className="text-[11px] leading-relaxed">{selectedServiceSlip.notes}</p>
                </div>
              )}

              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <div className="text-[11px]">
                  <p className="font-bold">Verified Provider Network</p>
                  <p className="text-emerald-700 text-[10px]">
                    This service is verified under Prancura's healthcare quality standards and ABDM guidelines.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => {
                  alert(`Official Booking Slip #${selectedServiceSlip.bookingRef} downloaded as PDF.`);
                  setSelectedServiceSlip(null);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Slip PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
