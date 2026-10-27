import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  ArrowLeft,
  Stethoscope,
  Building2,
  FlaskConical,
  Scan,
  Pill,
  Siren,
  Droplet,
  Activity,
  HeartHandshake,
  ShieldCheck,
  CreditCard,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Search,
  Clock,
  Award
} from 'lucide-react';

interface HealthcareServiceItem {
  id: string;
  title: string;
  category: 'consultations' | 'diagnostics' | 'pharmacy' | 'emergency' | 'homecare' | 'equipment' | 'records' | 'insurance';
  categoryLabel: string;
  badge: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  description: string;
  keyFeatures: string[];
  pricingText: string;
  availability: string;
  actionText: string;
  onAction: () => void;
}

export const ServicesProvided: React.FC = () => {
  const { setPatientScreen, setIsAiDrawerOpen } = usePlatform();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const servicesList: HealthcareServiceItem[] = [
    {
      id: 'srv-telehealth',
      title: 'Telehealth Video Consultations',
      category: 'consultations',
      categoryLabel: 'Doctor Consultations',
      badge: '24/7 Available',
      gradient: 'from-sky-500 to-blue-600',
      icon: Stethoscope,
      tagline: 'Connect face-to-face with top specialists anywhere in India within minutes',
      description: 'Consult licensed MD/DM doctors via HD encrypted video. Receive digitally signed e-prescriptions sent directly to your ABHA health locker, with a 7-day free follow-up window.',
      keyFeatures: [
        'Instant or scheduled appointments with certified specialists',
        'ABDM compliant e-prescription with QR authentication',
        'Integrated medical record sharing with doctor consent controls',
        '7-day free follow-up chat with your consulting physician'
      ],
      pricingText: 'Starting ₹399',
      availability: 'Instant 24x7 Connect',
      actionText: 'Book Video Consultation',
      onAction: () => setPatientScreen('doctors')
    },
    {
      id: 'srv-in-clinic',
      title: 'In-Clinic Priority Consultations & OPD',
      category: 'consultations',
      categoryLabel: 'Doctor Consultations',
      badge: 'Zero Wait Pass',
      gradient: 'from-cyan-500 to-teal-600',
      icon: Building2,
      tagline: 'Skip clinic queues with digital fast-track tokens and priority slots',
      description: 'Book confirmed physical appointments at accredited partner clinics and multi-specialty hospitals. Get real-time queue status and a digital gate pass on your phone.',
      keyFeatures: [
        'Confirmed clinic arrival token with live queue telemetry',
        'Over 250+ partner hospitals and super-specialty clinics',
        'Automated front-desk check-in via QR code pass',
        'Digital billing receipts with insurance claim pre-population'
      ],
      pricingText: 'Starting ₹500',
      availability: 'Verified Partner Clinics',
      actionText: 'Book Clinic Visit',
      onAction: () => setPatientScreen('clinics')
    },
    {
      id: 'srv-diagnostics',
      title: 'Diagnostic Labs & Home Pathology Collection',
      category: 'diagnostics',
      categoryLabel: 'Diagnostic Labs',
      badge: 'Free Home Collection',
      gradient: 'from-teal-500 to-emerald-600',
      icon: FlaskConical,
      tagline: '78+ certified diagnostic tests and full body wellness packages at your doorstep',
      description: 'Book blood, urine, or specialized pathology tests. Certified phlebotomists arrive with barcoded sterile vacutainers. View certified lab reports directly on your mobile device.',
      keyFeatures: [
        '100% NABL & CAP certified diagnostic laboratory partners',
        'Free home sample collection by background-verified phlebotomists',
        'Express report turnaround within 6 to 12 hours via ABHA locker',
        'Smart AI lab interpretation that explains results in plain language'
      ],
      pricingText: 'From ₹299 (Packages up to ₹1,499)',
      availability: 'Doorstep Collection 06:30 AM - 08:00 PM',
      actionText: 'Book Diagnostic Test',
      onAction: () => setPatientScreen('lab-radiology')
    },
    {
      id: 'srv-radiology',
      title: 'Radiology & Advanced Imaging Modalities',
      category: 'diagnostics',
      categoryLabel: 'Radiology & Imaging',
      badge: 'High-Field 3T PACS',
      gradient: 'from-blue-600 to-indigo-700',
      icon: Scan,
      tagline: 'High-resolution Digital X-Rays, 3T MRI, Multi-Slice CT, and Ultrasounds',
      description: 'Access top diagnostic imaging centers with discounted negotiated rates. DICOM image storage allows your consulting doctors to view scans without lugging heavy physical films.',
      keyFeatures: [
        'High-field 3T MRI, 128-slice CT Scans, Ultrasound & Digital X-Ray',
        'Cloud DICOM imaging viewer directly accessible by doctors',
        'Radiologist verification and same-day provisional findings',
        'Exclusive negotiated platform discounts up to 40% off'
      ],
      pricingText: 'Up to 40% Savings',
      availability: 'Partner Diagnostic Centers',
      actionText: 'Explore Imaging Centers',
      onAction: () => setPatientScreen('lab-radiology')
    },
    {
      id: 'srv-pharmacy',
      title: 'Doorstep Online Pharmacy & Medicines',
      category: 'pharmacy',
      categoryLabel: 'Pharmacy',
      badge: '100% Genuine',
      gradient: 'from-indigo-500 to-purple-600',
      icon: Pill,
      tagline: 'Genuine prescribed medications and health essentials delivered to your door',
      description: 'One-click prescription fulfillment directly from your telehealth consults. Transparent pricing, temperature-controlled transit, and affordable generic alternatives.',
      keyFeatures: [
        '100% authentic medicines sourced from licensed distributors',
        'Automatic prescription sync from your Prancura doctor appointments',
        'Affordable Jan Aushadhi generic alternatives saving up to 70%',
        'Temperature-controlled safe delivery with real-time tracking'
      ],
      pricingText: 'Free Delivery on ₹499+',
      availability: 'Fast Express Doorstep Delivery',
      actionText: 'Order Medicines',
      onAction: () => setPatientScreen('pharmacy')
    },
    {
      id: 'srv-ambulance',
      title: '24/7 Emergency Ambulance Fleet (108 Integration)',
      category: 'emergency',
      categoryLabel: 'Emergency & Fleet',
      badge: '1-Tap SOS Dispatch',
      gradient: 'from-rose-500 to-red-600',
      icon: Siren,
      tagline: 'Immediate GPS-tracked emergency response with Basic & Advanced Life Support',
      description: 'Instant dispatch of nearest BLS, ALS, or Cardiac Care ICU ambulances. Real-time GPS beaconing shares your live location with the vehicle and alerts the receiving emergency OPD.',
      keyFeatures: [
        'One-tap SOS dispatch with instant GPS triangulation',
        'Trained emergency paramedics on board with oxygen and defibrillator',
        'Pre-hospital vitals transmission to receiving ER trauma center',
        'Zero upfront hassle during acute emergency triage'
      ],
      pricingText: 'Emergency Network Service',
      availability: '24x7 Immediate Response',
      actionText: 'Dispatch SOS Ambulance',
      onAction: () => setPatientScreen('emergency')
    },
    {
      id: 'srv-blood-bank',
      title: 'Centralized Blood Bank & Donor Grid',
      category: 'emergency',
      categoryLabel: 'Blood Bank',
      badge: 'Live Stock Grid',
      gradient: 'from-red-500 to-rose-700',
      icon: Droplet,
      tagline: 'Real-time stock verification across blood groups, plasma, and platelets',
      description: 'Locate verified blood units in government and private blood banks in seconds. Connect with screened emergency voluntary donors when rare groups are critically needed.',
      keyFeatures: [
        'Real-time inventory counter across A+, B+, AB+, O+ and rare groups',
        'Screened voluntary donor emergency broadcast match',
        'Verified compatibility testing and cross-matching coordination',
        'ABDM blood bank registry transparent reserve status'
      ],
      pricingText: '100% Non-Profit Service',
      availability: 'Real-Time Inventory',
      actionText: 'Check Blood Units',
      onAction: () => setPatientScreen('blood-bank')
    },
    {
      id: 'srv-paramedic',
      title: 'Paramedical & In-Home Nursing Care',
      category: 'homecare',
      categoryLabel: 'Home Healthcare',
      badge: 'Certified Clinicians',
      gradient: 'from-emerald-500 to-teal-700',
      icon: Activity,
      tagline: 'Skilled nurses, physiotherapists, and elder care attendants in your home',
      description: 'Professional healthcare delivery at your home. From post-operative wound dressing and IV infusions to comprehensive elderly geriatric care and physiotherapy rehabilitation.',
      keyFeatures: [
        'Registered B.Sc / GNM certified nurses with clinical experience',
        'Customized post-surgical, stroke, and cardiac recovery plans',
        'Flexible 4-hour, 8-hour, 12-hour, or 24-hour shift packages',
        'Daily digital clinical vitals logging shared with your primary doctor'
      ],
      pricingText: 'From ₹499/session or ₹1,200/shift',
      availability: 'Scheduled In-Home Visits',
      actionText: 'Book Home Care',
      onAction: () => setPatientScreen('paramedical')
    },
    {
      id: 'srv-equipment',
      title: 'Emergency Medical Equipment Hub',
      category: 'equipment',
      categoryLabel: 'Medical Equipment',
      badge: 'Rental & Donation',
      gradient: 'from-amber-500 to-orange-600',
      icon: HeartHandshake,
      tagline: 'Rent, buy, or request community donations for critical care home devices',
      description: 'Doorstep installation of certified hospital-grade equipment: Oxygen concentrators, hospital Fowler beds, BiPAP/CPAP breathing units, patient suction units, and wheelchairs.',
      keyFeatures: [
        'Biomedically calibrated and sterilized medical grade equipment',
        'Free technician installation and patient caregiver training at home',
        'Flexible daily, weekly, or monthly transparent rental rates',
        'Community donation pool for underprivileged and low-income patients'
      ],
      pricingText: 'Affordable Daily / Monthly Rentals',
      availability: 'Doorstep Setup & Maintenance',
      actionText: 'Rent Equipment',
      onAction: () => setPatientScreen('emergency')
    },
    {
      id: 'srv-abha-records',
      title: 'Ayushman Bharat ABHA Health Locker',
      category: 'records',
      categoryLabel: 'ABDM Health Records',
      badge: 'Govt. ABDM Level 4',
      gradient: 'from-violet-500 to-purple-700',
      icon: ShieldCheck,
      tagline: 'Lifetime encrypted digital health record repository governed by your consent',
      description: 'Link your 14-digit ABHA ID to automatically aggregate hospital discharge summaries, lab reports, and prescriptions. Control exactly who can view your data with granular OTP consent.',
      keyFeatures: [
        'Unified 14-digit ABHA (Ayushman Bharat Health Account) linking',
        'End-to-end encrypted record vault backed by ABDM specifications',
        'Granular, time-bound consent: revoke doctor access at any time',
        'Export comprehensive health summary for second opinions'
      ],
      pricingText: '100% Free Lifetime Service',
      availability: 'Available on all devices',
      actionText: 'Manage ABHA Locker',
      onAction: () => setPatientScreen('records')
    },
    {
      id: 'srv-insurance',
      title: 'Cashless Health Insurance & Claims Desk',
      category: 'insurance',
      categoryLabel: 'Insurance Desk',
      badge: 'Instant Pre-Auth',
      gradient: 'from-emerald-600 to-cyan-700',
      icon: CreditCard,
      tagline: 'Hassle-free policy linking, cashless approvals, and PM-JAY claim support',
      description: 'Connect corporate, private, or Ayushman Bharat PM-JAY insurance policies. Fast-track cashless hospital admission pre-authorizations and file digital OPD reimbursements in minutes.',
      keyFeatures: [
        'Seamless policy integration across 40+ leading insurance providers',
        'PM-JAY Ayushman Bharat card verification and cashless benefits',
        'Digital pre-authorization submissions with average 45-min approval',
        'Live claims tracking with dedicated insurance desk helpline'
      ],
      pricingText: 'Zero Extra Platform Charge',
      availability: 'Cashless Partner Network',
      actionText: 'View Insurance Desk',
      onAction: () => setPatientScreen('insurance')
    },
    {
      id: 'srv-ai-navigator',
      title: 'Prancura AI Clinical Navigator',
      category: 'consultations',
      categoryLabel: 'AI Healthcare Guide',
      badge: 'AI Powered',
      gradient: 'from-teal-600 to-sky-700',
      icon: Sparkles,
      tagline: 'Instant 24/7 symptom clarification, specialist triage, and report explanation',
      description: 'Intelligent healthcare navigation powered by clinical triage guidelines. Describe your symptoms to find the appropriate medical specialty or clarify complex lab test terms.',
      keyFeatures: [
        '24x7 intelligent symptom assessment and medical risk triage',
        'Simplifies medical jargon in lab tests and radiological reports',
        'Recommends the right clinical specialist based on symptom patterns',
        'Multi-lingual assistance available in English, Hindi, and regional tongues'
      ],
      pricingText: 'Free for All Patients',
      availability: 'Instant 24/7 Assistant',
      actionText: 'Ask Prancura AI',
      onAction: () => setIsAiDrawerOpen(true)
    }
  ];

  const categories = [
    { id: 'all', label: 'All Services', count: servicesList.length },
    { id: 'consultations', label: 'Doctor Consultations', count: servicesList.filter(s => s.category === 'consultations').length },
    { id: 'diagnostics', label: 'Labs & Radiology', count: servicesList.filter(s => s.category === 'diagnostics').length },
    { id: 'pharmacy', label: 'Online Pharmacy', count: servicesList.filter(s => s.category === 'pharmacy').length },
    { id: 'emergency', label: 'Ambulance & Blood', count: servicesList.filter(s => s.category === 'emergency').length },
    { id: 'homecare', label: 'Home Care & Paramedic', count: servicesList.filter(s => s.category === 'homecare').length },
    { id: 'equipment', label: 'Medical Equipment', count: servicesList.filter(s => s.category === 'equipment').length },
    { id: 'records', label: 'ABHA Health Locker', count: servicesList.filter(s => s.category === 'records').length },
    { id: 'insurance', label: 'Health Insurance', count: servicesList.filter(s => s.category === 'insurance').length },
  ];

  const filteredServices = servicesList.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesCategory;

    const matchesQuery =
      service.title.toLowerCase().includes(q) ||
      service.description.toLowerCase().includes(q) ||
      service.tagline.toLowerCase().includes(q) ||
      service.categoryLabel.toLowerCase().includes(q) ||
      service.keyFeatures.some(f => f.toLowerCase().includes(q));

    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-200">
      
      {/* Header with Back Navigation */}
      <div className="bg-white rounded-3xl p-5 shadow-card border border-slate-200/80">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <button
            onClick={() => setPatientScreen('home')}
            className="flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              ABDM Verified
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
              Official Services
            </span>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center font-black shadow-2xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 tracking-tight">
                Services Provided by Us
              </h1>
              <p className="text-xs text-slate-500">
                Prancura's unified 24/7 digital and physical healthcare ecosystem
              </p>
            </div>
          </div>
        </div>

        {/* In-service search */}
        <div className="mt-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search healthcare services, treatments, tests, or care..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all text-slate-800"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Services Count Banner */}
      <div className="flex items-center justify-between px-2 text-xs text-slate-600 font-semibold">
        <span>Showing {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'} provided by Prancura</span>
        {searchQuery && (
          <span className="text-sky-600">Matching "{searchQuery}"</span>
        )}
      </div>

      {/* Services List Grid */}
      <div className="space-y-3.5">
        {filteredServices.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200/80">
            <FlaskConical className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-700">No matching services found</h4>
            <p className="text-xs text-slate-500 mt-1">
              Try searching with a different term or clear filters to view all services provided by us.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-3 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
            >
              View All Services
            </button>
          </div>
        ) : (
          filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-card hover:border-sky-300 transition-all group"
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.gradient} text-white flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                          {service.categoryLabel}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          {service.badge}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-1 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-[11px] text-sky-700 font-medium mt-0.5">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="inline-block text-[11px] font-extrabold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-xl border border-slate-200">
                      {service.pricingText}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {service.description}
                </p>

                {/* Inclusions / What's Included */}
                <div className="mt-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2">
                    Service Capabilities & Guarantees:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {service.keyFeatures.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer with Availability & Action Button */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{service.availability}</span>
                  </div>

                  <button
                    onClick={service.onAction}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs hover:shadow-md shadow-sky-600/20 transition-all cursor-pointer group/btn"
                  >
                    <span>{service.actionText}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Trust & Governance Bottom Banner */}
      <div className="bg-gradient-to-r from-sky-50 to-teal-50 rounded-3xl p-4 border border-sky-200/80 space-y-2">
        <div className="flex items-center gap-2 text-sky-900 font-bold text-xs">
          <Award className="w-4 h-4 text-sky-600" />
          <span>Prancura Standard of Care Guarantee</span>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          All healthcare services, clinicians, and laboratories on Prancura are verified under national medical registration standards and adhere to strict ABDM data privacy protocols.
        </p>
        <div className="pt-2 border-t border-sky-100 flex items-center justify-between text-[11px]">
          <span className="text-slate-500">Need help selecting a service?</span>
          <button
            onClick={() => setIsAiDrawerOpen(true)}
            className="text-sky-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-sky-600" />
            <span>Consult Prancura AI</span>
          </button>
        </div>
      </div>

    </div>
  );
};
