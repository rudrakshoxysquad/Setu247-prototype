import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Search,
  Stethoscope,
  FlaskConical,
  Pill,
  Siren,
  Droplet,
  Sparkles,
  Calendar,
  Video,
  Building2,
  Activity,
  HeartPulse,
  ChevronRight,
  ShieldCheck,
  Clock,
  ArrowUpRight,
  FileText,
  UserCheck,
  CreditCard,
  Star,
  Gift
} from 'lucide-react';
import { DoctorAdCarousel } from './DoctorAdCarousel';
import { UniversalSearchBar } from '../common/UniversalSearchBar';

export const PatientHome: React.FC = () => {
  const {
    setPatientScreen,
    setSelectedDoctorId,
    appointments,
    setIsAiDrawerOpen,
    setSelectedAppointmentId,
    patientAuth,
    doctors,
    patientRewardPoints
  } = usePlatform();

  // Find next upcoming appointment
  const nextAppointment = appointments.find(a => a.status === 'confirmed');

  const categories = [
    { id: 'doctors', name: 'Doctors', icon: Stethoscope, color: 'from-sky-500 to-blue-600', screen: 'doctors' as const },
    { id: 'clinics', name: 'Clinics', icon: Building2, color: 'from-cyan-500 to-teal-600', screen: 'clinics' as const },
    { id: 'labs', name: 'Lab Tests', icon: FlaskConical, color: 'from-teal-500 to-emerald-600', screen: 'lab-radiology' as const },
    { id: 'pharmacy', name: 'Pharmacy', icon: Pill, color: 'from-blue-500 to-indigo-600', screen: 'pharmacy' as const },
    { id: 'emergency', name: 'Ambulance', icon: Siren, color: 'from-rose-500 to-red-600', screen: 'emergency' as const },
    { id: 'blood', name: 'Blood Bank', icon: Droplet, color: 'from-red-500 to-rose-600', screen: 'blood-bank' as const },
    { id: 'homecare', name: 'Home Care', icon: Activity, color: 'from-violet-500 to-purple-600', screen: 'paramedical' as const },
    { id: 'insurance', name: 'Insurance', icon: ShieldCheck, color: 'from-amber-500 to-orange-600', screen: 'insurance' as const },
  ];

  return (
    <div className="space-y-4 pb-20">

      {/* Patient Greeting & Status Bar */}
      <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-card border border-slate-200/80 relative z-30">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full border-2 border-sky-200 overflow-hidden bg-sky-50">
                <img
                  src={patientAuth.user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                  alt={patientAuth.user?.name || "Arjun Sharma"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Welcome Back</p>
                <h3 className="font-bold text-base text-slate-900 leading-tight">{patientAuth.user?.name || 'Arjun Sharma'}</h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-[11px] font-semibold border border-rose-200 text-rose-700">
              <Droplet className="w-3 h-3 text-rose-500 fill-rose-500" />
              <span>Blood Group: O+</span>
            </div>
          </div>

          <h2 className="text-lg font-bold tracking-tight text-slate-900 mt-2">
            How can Prancura help you today?
          </h2>

          {/* Common Universal Search Bar across entire application */}
          <div className="mt-3 relative z-30">
            <UniversalSearchBar
              placeholder="Search doctors, symptoms, lab tests, medicines, or any section..."
            />
          </div>
        </div>
      </div>

      {/* Featured Doctor Advertisements Slideshow */}
      <DoctorAdCarousel />

      {/* Categories Grid */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Healthcare Services
          </h3>
          <button
            onClick={() => setPatientScreen('doctors')}
            className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-0.5"
          >
            Explore all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setPatientScreen(cat.screen)}
                className="flex flex-col items-center p-2.5 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-card transition-all group text-center"
              >
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${cat.color} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-[11px] font-semibold text-slate-800 mt-2 line-clamp-1 group-hover:text-sky-700">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Patient Data Sharing & Consent Banner */}
      <div
        id="home-consent-banner"
        onClick={() => setPatientScreen('share-settings')}
        className="bg-white text-slate-900 rounded-2xl p-3.5 shadow-card hover:border-sky-300 transition-all cursor-pointer flex items-center justify-between border border-slate-200/80"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-bold flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-sky-600" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold text-slate-900">Data Sharing &amp; Consent Controls</span>
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                ABDM Level 4
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Control exactly which medical records are visible to doctors &amp; hospitals.
            </p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold border border-slate-200 flex-shrink-0 flex items-center gap-1">
          <span>Manage</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* AI Assistant Banner (Slide 23) */}
      <div
        onClick={() => setIsAiDrawerOpen(true)}
        className="cursor-pointer bg-white text-slate-900 rounded-2xl p-4 shadow-card hover:border-sky-300 transition-all flex items-center justify-between border border-slate-200/80"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-black flex-shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">Ask Prancura AI</span>
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-sky-50 text-sky-700 border border-sky-200">
                Healthcare Navigator
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Explain symptoms, find matching specialists, or clarify lab results.
            </p>
          </div>
        </div>
        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Refer Friends & Earn Rewards Promo Banner */}
      <div
        id="home-refer-earn-banner"
        onClick={() => setPatientScreen('referrals')}
        className="bg-white text-slate-900 rounded-2xl p-3.5 shadow-card hover:border-amber-300 transition-all cursor-pointer flex items-center justify-between border border-amber-200 relative overflow-hidden"
      >
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-black flex-shrink-0">
            <Gift className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold text-slate-900">Refer Friends &amp; Earn Points</span>
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-50 text-amber-800 border border-amber-200">
                {patientRewardPoints} pts
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Give ₹150 OFF, get <strong>200 Points</strong> per signup. Redeem on consultations!
            </p>
          </div>
        </div>
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white flex-shrink-0 ml-2">
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>

      {/* Upcoming Appointment Card */}
      {nextAppointment && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Upcoming Appointment
              </span>
            </div>
            <span className="text-[11px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
              {nextAppointment.type === 'video' ? 'Telehealth Video' : 'In-Clinic Visit'}
            </span>
          </div>

          <div className="flex items-start gap-3 mt-3">
            <img
              src={nextAppointment.doctorAvatar}
              alt={nextAppointment.doctorName}
              className="w-12 h-12 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-slate-900 truncate">{nextAppointment.doctorName}</h4>
              <p className="text-xs text-sky-700 font-medium">{nextAppointment.doctorSpecialty}</p>
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {nextAppointment.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {nextAppointment.timeSlot}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              onClick={() => {
                setSelectedAppointmentId(nextAppointment.id);
                setPatientScreen('appointments');
              }}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
            >
              View Details
            </button>

            {nextAppointment.type === 'video' ? (
              <button
                onClick={() => {
                  setSelectedAppointmentId(nextAppointment.id);
                  setPatientScreen('telehealth');
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm shadow-sky-600/20 transition-all"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Join Video Room</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setSelectedAppointmentId(nextAppointment.id);
                  setPatientScreen('appointments');
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Get Clinic Pass</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Featured Doctors Section */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Top Verified Specialists
          </h3>
          <button
            onClick={() => setPatientScreen('doctors')}
            className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-0.5"
          >
            View all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {doctors.slice(0, 3).map((doc) => (
            <div
              key={doc.id}
              onClick={() => {
                setSelectedDoctorId(doc.id);
                setPatientScreen('doctor-detail');
              }}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 hover:shadow-card transition-all cursor-pointer flex items-center gap-3.5 group"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={doc.avatar}
                  alt={doc.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400';
                  }}
                  className="w-14 h-14 min-w-[56px] min-h-[56px] rounded-2xl object-cover border border-slate-200 shadow-2xs"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white shadow-2xs">
                  <ShieldCheck className="w-2.5 h-2.5" />
                </span>
              </div>

              <div className="flex-1 min-w-0 pr-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate group-hover:text-sky-600 transition-colors">
                    {doc.name}
                  </h4>
                </div>

                <p className="text-[11px] text-sky-700 font-semibold truncate mt-0.5">
                  {doc.specialty} • {doc.hospitalAffiliation}
                </p>

                <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1 flex-wrap">
                  <span className="font-extrabold text-amber-600 flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
                    {doc.rating}
                    <span className="font-normal text-slate-400">({doc.reviewCount})</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span>{doc.experienceYears} yrs</span>
                  <span className="text-slate-300">•</span>
                  <span className="font-bold text-slate-900">₹{doc.consultationFee}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDoctorId(doc.id);
                  setPatientScreen('doctor-detail');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 hover:border-sky-600 text-xs font-bold transition-all shadow-2xs flex-shrink-0 cursor-pointer"
              >
                Book
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Wellness & Preventive Care Banner */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-4 border border-teal-200/70 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-tealbrand-600 text-white flex items-center justify-center flex-shrink-0">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-tealbrand-950">Full Body Screening (78 Tests)</h4>
            <p className="text-[11px] text-tealbrand-700 mt-0.5">Free home sample collection available</p>
          </div>
        </div>
        <button
          onClick={() => setPatientScreen('lab-radiology')}
          className="px-3 py-1.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white text-xs font-bold shadow-xs transition-colors"
        >
          ₹1,499
        </button>
      </div>

    </div>
  );
};
