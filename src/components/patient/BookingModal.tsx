import React, { useState } from 'react';
import { Doctor, Appointment } from '../../types';
import { usePlatform } from '../../context/PlatformContext';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  CreditCard, 
  CheckCircle2, 
  Video, 
  Building2, 
  ShieldCheck,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: Doctor;
  initialType: 'video' | 'in-clinic';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  doctor,
  initialType
}) => {
  const { bookAppointment, setPatientScreen, setSelectedAppointmentId, patientAuth } = usePlatform();

  const [step, setStep] = useState<number>(1);
  const [consultType, setConsultType] = useState<'video' | 'in-clinic'>(initialType);
  const [selectedDate, setSelectedDate] = useState<string>('2026-10-15');
  const [selectedSlot, setSelectedSlot] = useState<string>('03:30 PM');
  const [patientRelation, setPatientRelation] = useState<'Self' | 'Spouse' | 'Child' | 'Parent'>('Self');
  const [symptoms, setSymptoms] = useState<string>('Mild palpitations and periodic fatigue.');
  const [paymentMethod, setPaymentMethod] = useState<string>('UPI (arjun@okhdfc)');
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  if (!isOpen) return null;

  const dates = [
    { label: 'Today', date: '2026-10-15', day: 'Thu' },
    { label: 'Tomorrow', date: '2026-10-16', day: 'Fri' },
    { label: '17 Oct', date: '2026-10-17', day: 'Sat' },
  ];

  const slots = [
    '10:00 AM',
    '11:30 AM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM'
  ];

  const handleConfirmBooking = () => {
    const fee = consultType === 'video' ? doctor.consultationFee : doctor.consultationFee + 150;
    const newApt = bookAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      doctorAvatar: doctor.avatar,
      patientId: 'pat-1',
      patientName: patientRelation === 'Self' ? (patientAuth.user?.name || 'Arjun Sharma') : patientRelation === 'Spouse' ? 'Pooja Sharma' : 'Kabir Sharma',
      patientAge: patientRelation === 'Self' ? 34 : patientRelation === 'Spouse' ? 29 : 4,
      patientGender: patientRelation === 'Self' ? 'Male' : patientRelation === 'Spouse' ? 'Female' : 'Male',
      patientRelation,
      date: selectedDate,
      timeSlot: selectedSlot,
      type: consultType,
      status: 'confirmed',
      fee,
      paymentStatus: 'paid',
      paymentMethod,
      symptoms,
      notes: 'Consultation confirmed via Prancura Booking Engine.'
    });

    setConfirmedApt(newApt);
    setStep(4); // Success step
  };

  const handleFinish = (action: 'appointments' | 'telehealth') => {
    if (confirmedApt) {
      setSelectedAppointmentId(confirmedApt.id);
    }
    onClose();
    setPatientScreen(action);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            {step > 1 && step < 4 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h3 className="font-bold text-slate-900 text-sm">
              {step === 1 && 'Select Slot & Mode'}
              {step === 2 && 'Patient Details'}
              {step === 3 && 'Review & Payment'}
              {step === 4 && 'Appointment Confirmed'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Doctor Summary banner */}
        {step < 4 && (
          <div className="my-3 p-3 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center gap-3">
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="w-11 h-11 rounded-xl object-cover border border-sky-200"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate">{doctor.name}</h4>
              <p className="text-[11px] text-sky-700 font-semibold">{doctor.specialty}</p>
              <p className="text-[10px] text-slate-500">{doctor.hospitalAffiliation}</p>
            </div>
            <span className="text-xs font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-sky-200">
              ₹{consultType === 'video' ? doctor.consultationFee : doctor.consultationFee + 150}
            </span>
          </div>
        )}

        {/* STEP 1: Slot and Mode */}
        {step === 1 && (
          <div className="space-y-4 text-xs">
            {/* Consultation Type Toggle */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Consultation Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConsultType('video')}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                    consultType === 'video'
                      ? 'border-sky-500 bg-sky-50 text-sky-900 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Video className="w-4 h-4 text-sky-600" />
                  <span>Video Consult</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConsultType('in-clinic')}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                    consultType === 'in-clinic'
                      ? 'border-tealbrand-500 bg-tealbrand-50 text-tealbrand-900 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-tealbrand-600" />
                  <span>Clinic Visit</span>
                </button>
              </div>
            </div>

            {/* Date selection */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Select Date
              </label>
              <div className="grid grid-cols-3 gap-2">
                {dates.map((d) => (
                  <button
                    key={d.date}
                    type="button"
                    onClick={() => setSelectedDate(d.date)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      selectedDate === d.date
                        ? 'border-sky-500 bg-sky-600 text-white font-bold shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <p className="text-[10px] opacity-80">{d.day}</p>
                    <p className="text-xs font-semibold">{d.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot selection */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Available Time Slots
              </label>
              <div className="grid grid-cols-3 gap-2">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSlot(s)}
                    className={`py-2 px-1 rounded-xl border text-center text-xs transition-all ${
                      selectedSlot === s
                        ? 'border-sky-500 bg-sky-50 text-sky-800 font-bold ring-2 ring-sky-500/20'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full mt-4 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <span>Continue to Patient Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Patient Details */}
        {step === 2 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Appointment For
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { rel: 'Self' as const, name: `${patientAuth.user?.name ? patientAuth.user.name.split(' ')[0] : 'Arjun'} (Self, 34/M)` },
                  { rel: 'Spouse' as const, name: 'Pooja (29/F)' },
                  { rel: 'Child' as const, name: 'Kabir (4/M)' },
                ].map((p) => (
                  <button
                    key={p.rel}
                    type="button"
                    onClick={() => setPatientRelation(p.rel)}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      patientRelation === p.rel
                        ? 'border-sky-500 bg-sky-50 text-sky-900 font-bold'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <User className="w-3.5 h-3.5 text-sky-600 mb-1" />
                    <p className="text-[11px] font-bold">{p.rel}</p>
                    <p className="text-[9px] text-slate-500 truncate">{p.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Symptoms / Reason for Visit
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={3}
                placeholder="Briefly describe symptoms, onset, or medical history..."
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>

            <button
              onClick={() => setStep(3)}
              className="w-full mt-4 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <span>Proceed to Review & Payment</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 3: Review and Payment */}
        {step === 3 && (
          <div className="space-y-4 text-xs">
            {/* Summary card */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between text-slate-600">
                <span>Date & Time:</span>
                <span className="font-semibold text-slate-900">{selectedDate} at {selectedSlot}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Mode:</span>
                <span className="font-semibold text-slate-900 capitalize">{consultType} Consultation</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Patient:</span>
                <span className="font-semibold text-slate-900">
                  {patientRelation === 'Self' ? `${patientAuth.user?.name || 'Arjun Sharma'} (Self)` : patientRelation}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-900 font-bold text-sm">
                <span>Total Payable:</span>
                <span>₹{consultType === 'video' ? doctor.consultationFee : doctor.consultationFee + 150}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Select Payment Mode
              </label>
              <div className="space-y-2">
                {[
                  'UPI (Google Pay / PhonePe / Paytm)',
                  'HDFC Credit Card ending 4819',
                  'Health Insurance Pre-Authorization (Cashless)'
                ].map((pm) => (
                  <label
                    key={pm}
                    onClick={() => setPaymentMethod(pm)}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === pm
                        ? 'border-sky-500 bg-sky-50/70 text-sky-950 font-semibold'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === pm}
                      onChange={() => setPaymentMethod(pm)}
                      className="text-sky-600 focus:ring-sky-500"
                    />
                    <CreditCard className="w-4 h-4 text-slate-500" />
                    <span className="text-xs">{pm}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handleConfirmBooking}
              className="w-full mt-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & Pay ₹{consultType === 'video' ? doctor.consultationFee : doctor.consultationFee + 150}</span>
            </button>
          </div>
        )}

        {/* STEP 4: Success confirmation */}
        {step === 4 && confirmedApt && (
          <div className="py-4 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Booking ID: {confirmedApt.id.toUpperCase()}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">
                Appointment Successfully Booked!
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Your consultation with {confirmedApt.doctorName} is confirmed for {confirmedApt.date} at {confirmedApt.timeSlot}.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-left space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Facility / Mode:</span>
                <span className="font-semibold text-slate-800 capitalize">{confirmedApt.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Patient:</span>
                <span className="font-semibold text-slate-800">{confirmedApt.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Status:</span>
                <span className="font-semibold text-emerald-600">Paid (₹{confirmedApt.fee})</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => handleFinish('appointments')}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors"
              >
                View in Appointments
              </button>

              {confirmedApt.type === 'video' && (
                <button
                  onClick={() => handleFinish('telehealth')}
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <Video className="w-4 h-4" />
                  <span>Join Video Room</span>
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
