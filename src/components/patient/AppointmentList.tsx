import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Calendar, 
  Clock, 
  Video, 
  Building2, 
  FileText, 
  RotateCcw, 
  XCircle, 
  Star, 
  CheckCircle2, 
  ArrowLeft,
  Download,
  AlertCircle
} from 'lucide-react';
import { Prescription } from '../../types';

export const AppointmentList: React.FC = () => {
  const { 
    appointments, 
    cancelAppointment, 
    setPatientScreen, 
    setSelectedAppointmentId,
    setSelectedDoctorId
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const upcomingAppointments = appointments.filter(a => a.status === 'confirmed' || a.status === 'in-progress');
  const pastAppointments = appointments.filter(a => a.status === 'completed');
  const cancelledAppointments = appointments.filter(a => a.status === 'cancelled');

  const currentList = 
    activeTab === 'upcoming' 
      ? upcomingAppointments 
      : activeTab === 'past' 
      ? pastAppointments 
      : cancelledAppointments;

  return (
    <div className="space-y-4 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('home')}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-base font-bold text-slate-900">My Appointments</h2>
        </div>
        <span className="text-xs text-slate-500 font-medium">
          {appointments.length} Total
        </span>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-200/70 p-1 rounded-2xl">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'upcoming'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Upcoming ({upcomingAppointments.length})
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'past'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Completed ({pastAppointments.length})
        </button>
        <button
          onClick={() => setActiveTab('cancelled')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'cancelled'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Cancelled ({cancelledAppointments.length})
        </button>
      </div>

      {/* List */}
      {currentList.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200/80">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h4 className="text-xs font-bold text-slate-700">No {activeTab} appointments</h4>
          <p className="text-[11px] text-slate-500 mt-1">
            Browse our top healthcare providers to schedule a consultation.
          </p>
          <button
            onClick={() => setPatientScreen('doctors')}
            className="mt-4 px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs"
          >
            Find a Doctor
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {currentList.map((apt) => (
            <div
              key={apt.id}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card transition-all"
            >
              {/* Doctor header */}
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <img
                    src={apt.doctorAvatar}
                    alt={apt.doctorName}
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{apt.doctorName}</h3>
                    <p className="text-[11px] text-sky-700 font-semibold">{apt.doctorSpecialty}</p>
                    <span className="text-[10px] text-slate-500">
                      Patient: {apt.patientName} ({apt.patientRelation})
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      apt.status === 'confirmed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : apt.status === 'completed'
                        ? 'bg-sky-50 text-sky-700 border border-sky-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {apt.status}
                  </span>
                  <p className="text-[11px] font-bold text-slate-700 mt-1">₹{apt.fee}</p>
                </div>
              </div>

              {/* Slot & Type Details */}
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {apt.date}
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {apt.timeSlot}
                  </span>
                </div>

                <span className="flex items-center gap-1 font-semibold text-slate-800">
                  {apt.type === 'video' ? (
                    <>
                      <Video className="w-3.5 h-3.5 text-sky-600" />
                      <span>Video Call</span>
                    </>
                  ) : (
                    <>
                      <Building2 className="w-3.5 h-3.5 text-tealbrand-600" />
                      <span>Clinic Visit</span>
                    </>
                  )}
                </span>
              </div>

              {apt.symptoms && (
                <p className="text-[11px] text-slate-500 mt-2 bg-slate-50 p-2 rounded-xl">
                  <strong>Notes:</strong> {apt.symptoms}
                </p>
              )}

              {/* Action buttons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                {apt.status === 'confirmed' && (
                  <>
                    <button
                      onClick={() => cancelAppointment(apt.id)}
                      className="text-xs font-semibold text-rose-600 hover:text-rose-800 px-3 py-1.5 rounded-xl hover:bg-rose-50 transition-colors"
                    >
                      Cancel Slot
                    </button>

                    {apt.type === 'video' ? (
                      <button
                        onClick={() => {
                          setSelectedAppointmentId(apt.id);
                          setPatientScreen('telehealth');
                        }}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Join Video Room</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => alert(`Clinic Pass: Token #B-14. Present this at ${apt.doctorName}'s front desk on ${apt.date}.`)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-sm transition-all"
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        <span>View Clinic Pass</span>
                      </button>
                    )}
                  </>
                )}

                {apt.status === 'completed' && (
                  <>
                    {apt.prescription ? (
                      <button
                        onClick={() => setSelectedPrescription(apt.prescription!)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold hover:bg-sky-100 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Digital Prescription</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">Prescription processing</span>
                    )}

                    <button
                      onClick={() => {
                        setSelectedDoctorId(apt.doctorId);
                        setPatientScreen('doctor-detail');
                      }}
                      className="text-xs font-semibold text-sky-600 hover:text-sky-800 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                    >
                      Book Follow-up
                    </button>
                  </>
                )}

                {apt.status === 'cancelled' && (
                  <div className="flex items-center justify-between w-full text-xs text-slate-500">
                    <span className="text-[11px] text-rose-600">Refund completed to original payment method.</span>
                    <button
                      onClick={() => {
                        setSelectedDoctorId(apt.doctorId);
                        setPatientScreen('doctor-detail');
                      }}
                      className="font-bold text-sky-600 hover:underline"
                    >
                      Rebook
                    </button>
                  </div>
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
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700"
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
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
