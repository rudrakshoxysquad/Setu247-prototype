import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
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
  Star,
  Gift,
  CheckCircle2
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
    serviceBookings,
    patientRewardPoints
  } = usePlatform();

  const [activeBookingCategoryTab, setActiveBookingCategoryTab] = useState<'all' | 'doctors' | 'services'>('all');

  const upcomingDoctorAppointments = appointments.filter(a => a.status === 'confirmed' || a.status === 'in-progress');
  const activeServicesList = serviceBookings.filter(b => b.status === 'confirmed' || b.status === 'in-progress');
  const totalActiveBookings = upcomingDoctorAppointments.length + activeServicesList.length;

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
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Healthcare Services
            </h3>
           
          </div>
          <button
            id="btn-explore-more-services"
            onClick={() => setPatientScreen('services')}
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer bg-sky-50 hover:bg-sky-100 px-2.5 py-1 rounded-xl border border-sky-200 transition-colors"
          >
            <span>Explore More</span>
            <ChevronRight className="w-3.5 h-3.5" />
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

      {/* My Bookings Section - Immediately Visible in User Interface */}
      <div id="patient-home-bookings-section" className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              My Bookings
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {totalActiveBookings} Active
            </span>
          </div>

          <button
            id="btn-view-all-bookings"
            onClick={() => setPatientScreen('appointments')}
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer bg-sky-50 hover:bg-sky-100 px-2.5 py-1 rounded-xl border border-sky-200 transition-colors"
          >
            <span>View All ({appointments.length + serviceBookings.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Tabs: All | Doctor Visits | Diagnostic & Services */}
        {totalActiveBookings > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveBookingCategoryTab('all')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                activeBookingCategoryTab === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Active ({totalActiveBookings})
            </button>
            <button
              onClick={() => setActiveBookingCategoryTab('doctors')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                activeBookingCategoryTab === 'doctors'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Doctor Consults ({upcomingDoctorAppointments.length})
            </button>
            <button
              onClick={() => setActiveBookingCategoryTab('services')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                activeBookingCategoryTab === 'services'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Labs & Home Care ({activeServicesList.length})
            </button>
          </div>
        )}

        {totalActiveBookings === 0 ? (
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-card text-center">
            <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-1.5" />
            <h4 className="text-xs font-bold text-slate-800">No active bookings right now</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Explore our verified healthcare services to schedule consultations or lab tests.
            </p>
            <button
              onClick={() => setPatientScreen('services')}
              className="mt-3 px-3.5 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              Explore Services
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* 1. Doctor Appointments Cards */}
            {(activeBookingCategoryTab === 'all' || activeBookingCategoryTab === 'doctors') &&
              upcomingDoctorAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-card hover:border-sky-300 transition-all"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-extrabold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                        REF #{apt.id.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                        Doctor Consultation
                      </span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      {apt.status}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mt-3">
                    <img
                      src={apt.doctorAvatar}
                      alt={apt.doctorName}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{apt.doctorName}</h4>
                      <p className="text-xs text-sky-700 font-semibold">{apt.doctorSpecialty}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {apt.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {apt.timeSlot}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {apt.type === 'video' ? 'Telehealth Video' : 'In-Clinic Pass'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-[11px] text-slate-600">
                      <span>Fee: <strong>₹{apt.fee}</strong></span>
                      <span className="text-emerald-600 font-semibold ml-1.5">(Paid via {apt.paymentMethod})</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedAppointmentId(apt.id);
                          setPatientScreen('appointments');
                        }}
                        className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-xl hover:bg-slate-100 transition-colors"
                      >
                        Details
                      </button>

                      {apt.type === 'video' ? (
                        <button
                          onClick={() => {
                            setSelectedAppointmentId(apt.id);
                            setPatientScreen('telehealth');
                          }}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-2xs transition-all cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Join Video Room</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setSelectedAppointmentId(apt.id);
                            setPatientScreen('appointments');
                          }}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white text-xs font-bold shadow-2xs transition-all cursor-pointer"
                        >
                          <Building2 className="w-3.5 h-3.5" />
                          <span>View Clinic Pass</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

            {/* 2. Service Bookings (Diagnostic Labs, Paramedic, Equipment) Cards */}
            {(activeBookingCategoryTab === 'all' || activeBookingCategoryTab === 'services') &&
              activeServicesList.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-card hover:border-teal-300 transition-all"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-extrabold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                        REF #{service.bookingRef}
                      </span>
                      <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                        {service.categoryTitle}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      {service.status}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mt-3">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold flex-shrink-0">
                      {service.category === 'laboratory' && <FlaskConical className="w-6 h-6 text-teal-600" />}
                      {service.category === 'paramedical' && <Activity className="w-6 h-6 text-purple-600" />}
                      {service.category === 'equipment' && <HeartPulse className="w-6 h-6 text-amber-600" />}
                      {service.category === 'ambulance' && <Siren className="w-6 h-6 text-rose-600" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{service.title}</h4>
                      <p className="text-xs text-teal-700 font-semibold">{service.providerName}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {service.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {service.timeSlot}
                        </span>
                        <span className="font-semibold text-slate-700">
                          {service.mode}
                        </span>
                      </div>
                    </div>
                  </div>

                  {service.notes && (
                    <p className="text-[11px] text-slate-500 mt-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <strong>Instructions:</strong> {service.notes}
                    </p>
                  )}

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-[11px] text-slate-600">
                      <span>Total: <strong>₹{service.fee}</strong></span>
                      <span className="text-emerald-600 font-semibold ml-1.5">({service.paymentStatus === 'paid' ? 'Paid' : 'Pending'})</span>
                    </div>

                    <button
                      onClick={() => setPatientScreen('appointments')}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
                    >
                      <span>Manage Booking</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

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
            <p className="text-[11px] text-tealbrand-700 mt-0.5">home sample collection available</p>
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
