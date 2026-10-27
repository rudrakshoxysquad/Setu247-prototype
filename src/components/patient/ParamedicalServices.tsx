import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Activity, 
  ArrowLeft, 
  Phone, 
  Search, 
  Clock, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar, 
  UserCheck, 
  Sparkles, 
  ChevronRight, 
  X, 
  Heart, 
  Smile, 
  Award, 
  Zap, 
  FileText,
  BadgeCheck,
  Stethoscope
} from 'lucide-react';

interface ParamedicalServiceItem {
  id: string;
  name: string;
  category: 'nursing' | 'physio' | 'elder' | 'maternity' | 'procedures' | 'wellness';
  categoryLabel: string;
  roleTitle: string;
  image: string;
  rating: number;
  reviewCount: number;
  pricePerShift: number;
  shiftType: string;
  monthlyPackage?: number;
  badge: string;
  keySkills: string[];
  description: string;
}

export const ParamedicalServices: React.FC = () => {
  const { setPatientScreen, addPaymentRecord, showToast, bookService, patientAuth } = usePlatform();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedService, setSelectedService] = useState<ParamedicalServiceItem | null>(null);

  // Booking Modal State
  const [patientName, setPatientName] = useState('Arjun Sharma (Self)');
  const [shiftDuration, setShiftDuration] = useState<'single' | '12h-day' | '12h-night' | '24h' | '7day'>('12h-day');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [clinicalNotes, setClinicalNotes] = useState('Post-surgical recovery observation and mobility assistance.');
  const [bookingConfirmed, setBookingConfirmed] = useState<{
    service: ParamedicalServiceItem;
    assignedStaff: string;
    bookingId: string;
    total: number;
  } | null>(null);

  const services: ParamedicalServiceItem[] = [
    {
      id: 'pm-1',
      name: 'Post-Operative Clinical Home Nursing',
      category: 'nursing',
      categoryLabel: 'Clinical Nursing',
      roleTitle: 'Registered GNM / B.Sc Clinical Nurse',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400',
      rating: 4.92,
      reviewCount: 184,
      pricePerShift: 1499,
      shiftType: '12-Hour Shift',
      monthlyPackage: 38000,
      badge: 'Hospital-Trained • Verified BLS',
      keySkills: [
        'Vital signs & cardiac rhythm tracking',
        'Sterile wound dressing & suture care',
        'IV cannulation, infusion & injectable medications',
        'Catheter care & Foley management',
        'Daily digital clinical charting synced to EHR'
      ],
      description: 'Comprehensive clinical bedside nursing for post-surgical, cardiology, oncology, or chronic disease patients recovering at home.'
    },
    {
      id: 'pm-2',
      name: 'Ortho & Neuro Physiotherapy at Home',
      category: 'physio',
      categoryLabel: 'Physiotherapy',
      roleTitle: 'Senior Consultant Physiotherapist (MPT)',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400',
      rating: 4.96,
      reviewCount: 242,
      pricePerShift: 850,
      shiftType: '60-Minute Intensive Session',
      monthlyPackage: 16000,
      badge: 'Includes Portable Electrotherapy Kit',
      keySkills: [
        'Post-fracture & joint replacement rehabilitation',
        'Stroke recovery & hemiplegic motor re-education',
        'Chronic cervical & lumbar radiculopathy relief',
        'TENS, Ultrasound & neuromuscular stimulation',
        'Personalized gait training & mobility exercises'
      ],
      description: 'Master of Physiotherapy (MPT) specialists bringing advanced electrotherapy and manual rehabilitation straight to your bedside.'
    },
    {
      id: 'pm-3',
      name: 'Trained General Duty Attendant (GDA)',
      category: 'elder',
      categoryLabel: 'Attendant & Elder Care',
      roleTitle: 'Certified Caregiver / Attendant',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=400',
      rating: 4.86,
      reviewCount: 312,
      pricePerShift: 950,
      shiftType: '12-Hour Shift',
      monthlyPackage: 24000,
      badge: 'Police Verified • Elderly Compassion Certified',
      keySkills: [
        'Bedside sponge bath, grooming & personal hygiene',
        'Oral feeding & Ryle’s tube assistance',
        'Bed turnings & pressure sore prevention',
        'Assisted wheelchair transfer & walking support',
        'Compassionate companionship and mental engagement'
      ],
      description: 'Dedicated, empathetic caregivers supporting elderly parents and bedridden family members with daily living activities.'
    },
    {
      id: 'pm-4',
      name: 'Critical Care ICU at Home',
      category: 'nursing',
      categoryLabel: 'Critical Care',
      roleTitle: 'ICU-Trained Specialist Nurse (ACLS Certified)',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400',
      rating: 4.98,
      reviewCount: 78,
      pricePerShift: 3200,
      shiftType: '12-Hour Critical Shift',
      monthlyPackage: 85000,
      badge: 'Tele-Intensivist Doctor Backup 24/7',
      keySkills: [
        'Tracheostomy care & suctioning protocols',
        'Mechanical ventilator & BiPAP settings management',
        'Arterial lines & central venous catheter dressing',
        'Emergency resuscitation & ACLS protocols',
        'Real-time vitals telemetry to supervising intensivist'
      ],
      description: 'Complete hospital-grade ICU setup and continuous critical care nursing under the active supervision of our tele-intensivists.'
    },
    {
      id: 'pm-5',
      name: 'Mother & Newborn Postnatal Care',
      category: 'maternity',
      categoryLabel: 'Maternity & Infant',
      roleTitle: 'Pediatric & Lactation Specialist Nurse',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400',
      rating: 4.94,
      reviewCount: 156,
      pricePerShift: 1200,
      shiftType: 'Per Visit / Session',
      monthlyPackage: 28000,
      badge: 'Postnatal & Lactation Certified',
      keySkills: [
        'Newborn therapeutic massage & gentle bath',
        'Umbilical cord antiseptic care & jaundice checks',
        'Lactation counseling & latching assistance',
        'Maternal episiotomy / C-section wound dressing',
        'Postpartum maternal nutrition & mental wellbeing'
      ],
      description: 'Expert, loving support for new mothers and their newborns during the critical first 40 days following childbirth.'
    },
    {
      id: 'pm-6',
      name: 'On-Demand Clinical Procedures at Doorstep',
      category: 'procedures',
      categoryLabel: 'Clinical Procedures',
      roleTitle: 'Certified Clinical Nurse Technician',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
      rating: 4.88,
      reviewCount: 220,
      pricePerShift: 450,
      shiftType: 'Per Procedure Visit',
      badge: 'Arrival in 60-90 Mins',
      keySkills: [
        'IV Cannulation & Saline / Electrolyte Drip setup',
        'Sterile surgical dressing & stitches removal',
        'Urinary Foley Catheterization insertion/replacement',
        'Ryle’s Tube / Nasogastric insertion',
        'Nebulization & vitals check kit included'
      ],
      description: 'Quick doorstep visits for singular clinical procedures without requiring hospital visits or emergency room waits.'
    },
    {
      id: 'pm-7',
      name: 'Therapeutic Yoga & Holistic Healing at Home',
      category: 'wellness',
      categoryLabel: 'Yoga & Wellness',
      roleTitle: 'Certified AYUSH Medical Yoga Therapist',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400',
      rating: 4.91,
      reviewCount: 112,
      pricePerShift: 650,
      shiftType: '45-Minute Session',
      monthlyPackage: 6500,
      badge: 'AYUSH Certified • Custom Disease Protocol',
      keySkills: [
        'Therapeutic asanas for hypertension & diabetes',
        'Pranayama breathwork for respiratory recovery',
        'Spine alignment, sciatica & postural correction',
        'Mindfulness meditation for stress & sleep disorders',
        'Senior citizen gentle chair yoga routines'
      ],
      description: 'Certified medical yoga practitioners tailoring holistic healing, breath therapy, and guided meditation to your clinical recovery.'
    }
  ];

  const filteredServices = services.filter(s => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.roleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.keySkills.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleConfirmBooking = () => {
    if (!selectedService) return;

    let total = selectedService.pricePerShift;
    let label = selectedService.shiftType;

    if (shiftDuration === 'single') {
      total = selectedService.pricePerShift;
      label = 'Single Visit';
    } else if (shiftDuration === '12h-day') {
      total = selectedService.pricePerShift;
      label = '12-Hour Day Shift';
    } else if (shiftDuration === '12h-night') {
      total = Math.round(selectedService.pricePerShift * 1.15);
      label = '12-Hour Night Shift';
    } else if (shiftDuration === '24h') {
      total = Math.round(selectedService.pricePerShift * 1.85);
      label = '24-Hour Live-in Care';
    } else if (shiftDuration === '7day') {
      total = Math.round(selectedService.pricePerShift * 6);
      label = '7-Day Care Package (1 Day Free)';
    }

    const bookingId = `PRAN-CARE-${Math.floor(100000 + Math.random() * 900000)}`;

    addPaymentRecord({
      category: 'Doctor Consultation',
      serviceTitle: `${selectedService.name} (${label})`,
      providerName: 'Prancura Home Healthcare Network',
      date: startDate,
      time: '08:30 AM',
      amount: total,
      paymentMethod: 'UPI / Online Health Card',
      status: 'Successful',
      breakdown: {
        serviceFee: total,
        platformFee: 0,
        taxes: 0
      }
    });

    const staffNames = [
      'Sister Priya Joseph (GNM, 8 yrs exp)',
      'Dr. Anand Kulkarni (MPT, 10 yrs exp)',
      'Caregiver Ramesh Gowda (Certified GDA)',
      'Sister Mary Thomas (ICU Specialist)'
    ];
    const assignedStaff = staffNames[Math.floor(Math.random() * staffNames.length)];

    bookService({
      category: 'paramedical',
      categoryTitle: 'Home Care / Paramedic',
      title: `${selectedService.name} (${label})`,
      providerName: assignedStaff,
      date: startDate,
      timeSlot: '08:30 AM Shift',
      status: 'confirmed',
      fee: total,
      paymentStatus: 'paid',
      paymentMethod: 'UPI / Online Health Card',
      mode: 'Home Visit',
      patientName: patientAuth.user?.name || patientName || 'Arjun Sharma',
      patientRelation: 'Self',
      notes: clinicalNotes || 'Routine clinical bedside observation and vitals charting.'
    });

    setBookingConfirmed({
      service: selectedService,
      assignedStaff,
      bookingId,
      total
    });

    setSelectedService(null);
    showToast('success', 'Paramedical Care Confirmed', `${selectedService.name} scheduled for ${startDate}. ${assignedStaff} assigned.`);
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            id="btn-back-from-paramedical"
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <Activity className="w-5 h-5 text-violet-600" />
              <h2 className="text-base font-bold text-slate-900">
                Paramedical & Home Care
              </h2>
            </div>
            <p className="text-[11px] text-slate-500">Certified Nurses, Physiotherapists & Caregivers at Home</p>
          </div>
        </div>

        {/* 24/7 Helpline */}
        <a
          href="tel:18009900"
          className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-violet-50 border border-violet-200 text-violet-800 text-xs font-bold hover:bg-violet-100 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-violet-600" />
          <span>Care Desk</span>
        </a>
      </div>

      {/* Hero Banner: Clinical Standards Guarantee */}
      <div className="bg-gradient-to-br from-violet-600 via-indigo-700 to-purple-800 text-white rounded-3xl p-5 shadow-elevated relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm">
              Prancura Clinical Assurance
            </span>
            <BadgeCheck className="w-5 h-5 text-amber-300" />
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white">
              Hospital-Grade Clinical Care in the Comfort of Home
            </h3>
            <p className="text-xs text-violet-100 mt-0.5">
              All nurses, therapists & attendants are background-verified, BLS-certified, and supervised by our Chief Medical Officer.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/15">
              <p className="text-xs font-black text-white">100%</p>
              <p className="text-[9px] text-violet-200">Police Verified</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/15">
              <p className="text-xs font-black text-white">&lt; 2 Hours</p>
              <p className="text-[9px] text-violet-200">Fast Replacement</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/15">
              <p className="text-xs font-black text-white">Digital</p>
              <p className="text-[9px] text-violet-200">Vitals Charting</p>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Confirmation Banner if active */}
      {bookingConfirmed && (
        <div className="p-4 rounded-3xl bg-emerald-50 border border-emerald-200 text-slate-800 shadow-card space-y-2 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Care Shift Confirmed: {bookingConfirmed.bookingId}</span>
            </div>
            <button
              onClick={() => setBookingConfirmed(null)}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs font-bold text-slate-900">
            {bookingConfirmed.service.name}
          </p>
          <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-emerald-200/60">
            <span>Staff Assigned: <strong>{bookingConfirmed.assignedStaff}</strong></span>
            <span className="font-bold text-emerald-700">₹{bookingConfirmed.total.toLocaleString()} Paid</span>
          </div>
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setPatientScreen('appointments')}
              className="text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-3 py-1 rounded-xl transition-colors cursor-pointer"
            >
              View in My Bookings →
            </button>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search nursing, physiotherapy, elder care, procedures..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 shadow-xs"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        {[
          { id: 'all', label: 'All Services' },
          { id: 'nursing', label: 'Clinical Nursing' },
          { id: 'physio', label: 'Physiotherapy' },
          { id: 'elder', label: 'Elder & Attendant' },
          { id: 'maternity', label: 'Mother & Baby' },
          { id: 'procedures', label: 'Clinical Procedures' },
          { id: 'wellness', label: 'Yoga & Wellness' }
        ].map((chip) => (
          <button
            key={chip.id}
            onClick={() => setActiveCategory(chip.id)}
            className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeCategory === chip.id
                ? 'bg-violet-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Services List Cards */}
      <div className="space-y-3.5">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card hover:border-violet-300 transition-all flex flex-col sm:flex-row gap-4"
          >
            {/* Image Thumbnail */}
            <div className="w-full sm:w-32 h-32 rounded-2xl bg-slate-100 overflow-hidden relative flex-shrink-0">
              <img 
                src={service.image} 
                alt={service.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 text-[9px] font-bold bg-white/95 text-slate-800 px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>{service.rating} ({service.reviewCount})</span>
              </span>
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded border border-violet-200">
                    {service.categoryLabel}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    ✓ {service.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mt-1">
                  {service.name}
                </h3>
                <p className="text-[11px] font-semibold text-slate-600 mt-0.5">
                  {service.roleTitle}
                </p>

                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                  {service.description}
                </p>

                {/* Key clinical capabilities */}
                <div className="mt-2 space-y-1">
                  {service.keySkills.slice(0, 3).map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <CheckCircle2 className="w-3 h-3 text-violet-600 flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-extrabold text-slate-900">
                      ₹{service.pricePerShift.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-400">/ {service.shiftType}</span>
                  </div>
                  {service.monthlyPackage && (
                    <span className="text-[10px] text-emerald-600 font-semibold block">
                      or ₹{service.monthlyPackage.toLocaleString()} / month package
                    </span>
                  )}
                </div>

                <button
                  id={`btn-book-${service.id}`}
                  onClick={() => setSelectedService(service)}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Book Service
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ============================================================ */}
      {/* MODAL: BOOKING PARAMEDICAL SERVICE */}
      {/* ============================================================ */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-violet-600" />
                <h3 className="text-sm font-bold text-slate-900">Schedule Paramedical Service</h3>
              </div>
              <button 
                onClick={() => setSelectedService(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-900">{selectedService.name}</p>
              <p className="text-[11px] text-slate-500">{selectedService.roleTitle} • Verified Professional</p>
            </div>

            {/* Select Patient */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Patient / Beneficiary
              </label>
              <select
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 font-semibold focus:outline-none"
              >
                <option value="Arjun Sharma (Self)">Arjun Sharma (Self - Age 32)</option>
                <option value="Pooja Sharma (Spouse)">Pooja Sharma (Spouse - Age 30)</option>
                <option value="Senior Parents (Father/Mother)">Senior Parents (Home Visit)</option>
                <option value="Kabir Sharma (Child)">Kabir Sharma (Child - Age 4)</option>
              </select>
            </div>

            {/* Shift Type Selector */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Select Care Duration / Shift
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'single', label: 'Single Visit', price: `₹${selectedService.pricePerShift.toLocaleString()}` },
                  { id: '12h-day', label: '12h Day Shift', price: `₹${selectedService.pricePerShift.toLocaleString()}` },
                  { id: '12h-night', label: '12h Night Shift', price: `₹${Math.round(selectedService.pricePerShift * 1.15).toLocaleString()}` },
                  { id: '24h', label: '24h Live-in Shift', price: `₹${Math.round(selectedService.pricePerShift * 1.85).toLocaleString()}` },
                  { id: '7day', label: '7-Day Care Package', price: `₹${Math.round(selectedService.pricePerShift * 6).toLocaleString()}` }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setShiftDuration(s.id as any)}
                    className={`p-2.5 rounded-2xl border text-left transition-all ${
                      shiftDuration === s.id
                        ? 'border-violet-500 bg-violet-50/70 ring-2 ring-violet-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="font-bold text-slate-900">{s.label}</p>
                    <p className="text-[11px] font-bold text-violet-600 mt-0.5">{s.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Start Date & Address */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Visit Location
                </label>
                <input
                  type="text"
                  readOnly
                  value="12th Main, Indiranagar"
                  className="w-full p-2 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 focus:outline-none"
                />
              </div>
            </div>

            {/* Clinical Condition / Instructions */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Clinical Condition / Instructions for Nurse / Therapist
              </label>
              <textarea
                rows={2}
                value={clinicalNotes}
                onChange={(e) => setClinicalNotes(e.target.value)}
                placeholder="e.g. Post-discharge from Apollo, need daily wound dressing & vitals charting..."
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none"
              />
            </div>

            {/* Total Payable Box */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-violet-50 border border-violet-100">
              <div>
                <span className="text-[10px] text-violet-700 font-bold uppercase">Estimated Total</span>
                <p className="text-base font-extrabold text-violet-950">
                  ₹{shiftDuration === 'single'
                    ? selectedService.pricePerShift.toLocaleString()
                    : shiftDuration === '12h-day'
                    ? selectedService.pricePerShift.toLocaleString()
                    : shiftDuration === '12h-night'
                    ? Math.round(selectedService.pricePerShift * 1.15).toLocaleString()
                    : shiftDuration === '24h'
                    ? Math.round(selectedService.pricePerShift * 1.85).toLocaleString()
                    : Math.round(selectedService.pricePerShift * 6).toLocaleString()}
                </p>
              </div>
              <span className="text-[10px] text-violet-700 bg-violet-100 px-2 py-0.5 rounded font-bold">
                Tax Invoice & EHR Vitals Log Included
              </span>
            </div>

            {/* Confirm button */}
            <button
              id="btn-confirm-paramedical-booking"
              onClick={handleConfirmBooking}
              className="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4" />
              <span>Confirm & Dispatch Certified Staff</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
