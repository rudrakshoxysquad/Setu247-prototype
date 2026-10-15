import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ShieldCheck, 
  ArrowLeft, 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  Plus, 
  Building2, 
  Phone, 
  Search, 
  ChevronRight, 
  Users, 
  CreditCard, 
  QrCode, 
  X, 
  Sparkles, 
  Check, 
  ExternalLink,
  Shield,
  HelpCircle,
  Activity,
  Award
} from 'lucide-react';
import { MOCK_CLAIMS } from '../../mock/mockData';
import { InsuranceClaim } from '../../types';

export const PatientInsurance: React.FC = () => {
  const { setPatientScreen, insurance, showToast } = usePlatform();

  const [activeTab, setActiveTab] = useState<'claims' | 'hospitals' | 'benefits'>('claims');
  const [claimsList, setClaimsList] = useState<InsuranceClaim[]>(MOCK_CLAIMS);
  const [claimFilter, setClaimFilter] = useState<string>('all');
  
  // Modals
  const [showECardModal, setShowECardModal] = useState<boolean>(false);
  const [showNewClaimModal, setShowNewClaimModal] = useState<boolean>(false);
  const [selectedClaimDetail, setSelectedClaimDetail] = useState<InsuranceClaim | null>(null);

  // New Claim Form State
  const [newClaimPatient, setNewClaimPatient] = useState('Arjun Sharma (Self)');
  const [newClaimType, setNewClaimType] = useState<'Cashless Hospitalization' | 'OPD Diagnostics' | 'Emergency Inpatient'>('Cashless Hospitalization');
  const [newClaimHospital, setNewClaimHospital] = useState('Apollo Speciality Hospital');
  const [newClaimAmount, setNewClaimAmount] = useState('45000');
  const [newClaimDesc, setNewClaimDesc] = useState('Diagnostic endoscopy and 24-hr day care procedure.');

  const filteredClaims = claimsList.filter(c => {
    if (claimFilter === 'all') return true;
    if (claimFilter === 'settled') return c.status === 'Settled';
    if (claimFilter === 'review') return c.status === 'Under Review' || c.status === 'Pre-Auth Approved';
    if (claimFilter === 'cashless') return c.type.includes('Cashless');
    return true;
  });

  const handleDownloadECard = () => {
    showToast('success', 'E-Card Downloaded', 'Your HDFC ERGO Digital Health Insurance Card was saved to your device.');
  };

  const handleDownloadPolicySchedule = () => {
    showToast('info', 'Downloading Policy Schedule', 'Policy Schedule #HDFC-ERGO-MED-8492019 generated with full benefits annexure.');
  };

  const handleSubmitNewClaim = (e: React.FormEvent) => {
    e.preventDefault();
    const newClaim: InsuranceClaim = {
      id: `clm-${Date.now()}`,
      claimNumber: `CLM-HDFC-${Math.floor(100000 + Math.random() * 900000)}`,
      type: newClaimType,
      patientName: newClaimPatient,
      hospitalName: newClaimHospital,
      date: new Date().toISOString().split('T')[0],
      claimedAmount: parseFloat(newClaimAmount) || 25000,
      approvedAmount: (parseFloat(newClaimAmount) || 25000) * 0.95,
      status: 'Under Review',
      description: newClaimDesc
    };

    setClaimsList([newClaim, ...claimsList]);
    setShowNewClaimModal(false);
    showToast('success', 'Claim / Pre-Auth Submitted', `Claim #${newClaim.claimNumber} initiated. Medi Assist TPA approval expected within 2 to 4 hours.`);
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            id="btn-back-from-insurance"
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-tealbrand-600" />
              <h2 className="text-base font-bold text-slate-900">
                Health Insurance & Claims
              </h2>
            </div>
            <p className="text-[11px] text-slate-500">Cashless TPA Desk, Active Policies & Settlement History</p>
          </div>
        </div>

        {/* 24/7 TPA Helpline */}
        <a
          href="tel:18002666"
          className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-tealbrand-600" />
          <span>TPA Desk</span>
        </a>
      </div>

      {/* Primary Insurance Card (Visual Physical Health Card) */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-5 shadow-elevated relative overflow-hidden border border-slate-700/60">
        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-tealbrand-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Shield className="w-32 h-32 text-white" />
        </div>

        <div className="relative z-10 space-y-4">
          
          {/* Card Top: Provider & Status */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-tealbrand-400">
                  Cashless Family Floater
                </span>
                <span className="px-2 py-0.2 rounded-full text-[9px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ● {insurance.status}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-1">
                {insurance.provider}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-tealbrand-400" />
            </div>
          </div>

          {/* Policy Numbers */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Policy Number</span>
              <p className="font-mono font-bold text-white tracking-wide mt-0.5">{insurance.policyNo}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Primary Insured</span>
              <p className="font-bold text-white mt-0.5">{insurance.policyHolder}</p>
            </div>
          </div>

          {/* Coverage Bar */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 text-[11px]">Sum Insured: ₹{(insurance.coverageAmount / 100000).toFixed(1)} Lakhs</span>
              <span className="font-bold text-tealbrand-300 text-xs">
                ₹{(insurance.claimRemaining / 100000).toFixed(2)} Lakhs Available
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-700/80 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-tealbrand-400 to-emerald-400 rounded-full"
                style={{ width: `${(insurance.claimRemaining / insurance.coverageAmount) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Settled Claims: ₹{((insurance.coverageAmount - insurance.claimRemaining) / 1000).toFixed(0)}k</span>
              <span>Valid Till: {insurance.validTill}</span>
            </div>
          </div>

          {/* Quick Card Action Buttons */}
          <div className="flex items-center gap-2 pt-1">
            <button
              id="btn-view-digital-ecard"
              onClick={() => setShowECardModal(true)}
              className="flex-1 py-2.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-[0.99]"
            >
              <QrCode className="w-4 h-4" />
              <span>View Digital Health E-Card</span>
            </button>

            <button
              onClick={handleDownloadPolicySchedule}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/15"
              title="Download Policy Schedule"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Segmented Navigation Tabs */}
      <div className="bg-slate-200/80 p-1 rounded-2xl grid grid-cols-3 gap-1 text-center font-bold text-xs">
        <button
          id="tab-insurance-claims"
          onClick={() => setActiveTab('claims')}
          className={`py-2 px-2 rounded-xl transition-all ${
            activeTab === 'claims'
              ? 'bg-white text-tealbrand-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Claims & Pre-Auth ({claimsList.length})
        </button>

        <button
          id="tab-insurance-hospitals"
          onClick={() => setActiveTab('hospitals')}
          className={`py-2 px-2 rounded-xl transition-all ${
            activeTab === 'hospitals'
              ? 'bg-white text-tealbrand-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Network Hospitals
        </button>

        <button
          id="tab-insurance-benefits"
          onClick={() => setActiveTab('benefits')}
          className={`py-2 px-2 rounded-xl transition-all ${
            activeTab === 'benefits'
              ? 'bg-white text-tealbrand-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Benefits & Coverage
        </button>
      </div>

      {/* ============================================================ */}
      {/* TAB 1: CLAIMS & PRE-AUTH */}
      {/* ============================================================ */}
      {activeTab === 'claims' && (
        <div className="space-y-3">
          
          {/* Header Action Bar */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
              {[
                { id: 'all', label: 'All' },
                { id: 'settled', label: 'Settled' },
                { id: 'review', label: 'Under Review' },
                { id: 'cashless', label: 'Cashless' }
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setClaimFilter(pill.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                    claimFilter === pill.id
                      ? 'bg-tealbrand-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <button
              id="btn-file-new-claim"
              onClick={() => setShowNewClaimModal(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>File Claim / Pre-Auth</span>
            </button>
          </div>

          {/* Claims List */}
          <div className="space-y-2.5">
            {filteredClaims.map((claim) => (
              <div
                key={claim.id}
                className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card hover:border-teal-300 transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-slate-900">
                        {claim.claimNumber}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full border ${
                        claim.status === 'Settled'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                      }`}>
                        {claim.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">{claim.patientName} • {claim.hospitalName}</p>
                    <p className="text-[11px] text-slate-500">{claim.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">Claimed</span>
                    <p className="text-xs font-extrabold text-slate-900">₹{claim.claimedAmount.toLocaleString()}</p>
                    {claim.approvedAmount > 0 && (
                      <p className="text-[10px] font-bold text-emerald-600">
                        Approved: ₹{claim.approvedAmount.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Initiated on {claim.date}</span>
                  </div>

                  <button
                    onClick={() => setSelectedClaimDetail(claim)}
                    className="font-bold text-tealbrand-600 hover:text-tealbrand-700 flex items-center gap-0.5"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: NETWORK HOSPITALS */}
      {/* ============================================================ */}
      {activeTab === 'hospitals' && (
        <div className="space-y-3">
          
          <div className="p-3 rounded-2xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center justify-between">
            <div>
              <p className="font-bold">8,400+ Cashless Network Hospitals Across India</p>
              <p className="text-[11px] text-teal-700">100% cashless pre-authorization with zero out-of-pocket deposit</p>
            </div>
            <ShieldCheck className="w-5 h-5 text-tealbrand-600 flex-shrink-0" />
          </div>

          {/* Hospitals List */}
          <div className="space-y-2.5">
            {[
              {
                name: 'Apollo Hospital & Heart Institute',
                location: '154/11, Opp IIM, Bannerghatta Road, Bengaluru (2.1 km)',
                features: ['100% Cashless TPA Desk', 'Instant Pre-Auth in 30 mins', 'Single Private A/C Room Approved'],
                deskContact: '+91 80 2630 4050'
              },
              {
                name: 'Manipal Comprehensive Hospital',
                location: '98, HAL Airport Road, Kodihalli, Bengaluru (3.8 km)',
                features: ['Green Channel Insurance Counter', 'Dedicated TPA Coordinator', 'Daycare Surgery Covered'],
                deskContact: '+91 80 2502 4444'
              },
              {
                name: 'Fortis Hospital & Emergency Trauma',
                location: 'Cunningham Road, Vasanth Nagar, Bengaluru (4.5 km)',
                features: ['Zero Security Deposit on Admission', 'Direct Medi Assist Desk', 'ICU Full Coverage'],
                deskContact: '+91 80 4199 4444'
              },
              {
                name: 'Narayana Health City',
                location: '258/A, Bommasandra Industrial Area, Anekal, Bengaluru (8.2 km)',
                features: ['Super Speciality Cashless Desk', 'Pediatric & Oncology Fast Track'],
                deskContact: '+91 80 7122 2222'
              }
            ].map((hosp, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-teal-50 text-tealbrand-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{hosp.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{hosp.location}</p>
                    </div>
                  </div>
                  <a
                    href={`tel:${hosp.deskContact}`}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-tealbrand-700 transition-colors"
                    title="Call Cashless Helpdesk"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hosp.features.map((feat, fIdx) => (
                    <span key={fIdx} className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: BENEFITS & COVERAGE HIGHLIGHTS */}
      {/* ============================================================ */}
      {activeTab === 'benefits' && (
        <div className="space-y-3">
          
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Room Rent Limit</span>
              <p className="text-sm font-extrabold text-slate-900">No Capping</p>
              <p className="text-[11px] text-slate-500">Single private A/C room covered without co-pay</p>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pre & Post Hospitalization</span>
              <p className="text-sm font-extrabold text-slate-900">60 / 180 Days</p>
              <p className="text-[11px] text-slate-500">Diagnostic tests & follow-up medicines covered</p>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Daycare Treatments</span>
              <p className="text-sm font-extrabold text-slate-900">586 Procedures</p>
              <p className="text-[11px] text-slate-500">Dialysis, chemotherapy, eye surgeries without 24h stay</p>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">No Claim Bonus (NCB)</span>
              <p className="text-sm font-extrabold text-emerald-600">+50% Accrued</p>
              <p className="text-[11px] text-slate-500">₹7.5 Lakhs cumulative bonus added to sum insured</p>
            </div>
          </div>

          {/* Complimentary Free Health Checkup Coupon */}
          <div className="p-4 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-card flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.2 rounded-full">
                Annual Benefit
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white mt-1">
                Free Comprehensive Full Body Health Checkup
              </h4>
              <p className="text-[11px] text-emerald-100 mt-0.5">
                Eligible for Arjun Sharma & Pooja Sharma (Includes 64 blood parameters & ECG)
              </p>
            </div>
            <button
              onClick={() => {
                setPatientScreen('lab-radiology');
                showToast('success', 'Coupon Applied', 'Complimentary insurance checkup coupon unlocked in Diagnostics.');
              }}
              className="px-3 py-2 rounded-xl bg-white text-emerald-800 text-xs font-bold shadow-xs whitespace-nowrap hover:bg-emerald-50"
            >
              Book Free
            </button>
          </div>

        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: DIGITAL HEALTH INSURANCE E-CARD */}
      {/* ============================================================ */}
      {showECardModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-tealbrand-600" />
                <h3 className="text-sm font-bold text-slate-900">Digital Health Insurance E-Card</h3>
              </div>
              <button 
                onClick={() => setShowECardModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Virtual Card Front */}
            <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-tealbrand-900 text-white p-4 rounded-2xl shadow-elevated border border-slate-700/60 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-extrabold uppercase text-tealbrand-300">Prancura TPA Health Pass</span>
                  <p className="text-xs font-bold text-white">HDFC ERGO Platinum</p>
                </div>
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>

              <div className="pt-2">
                <span className="text-[9px] text-slate-400 uppercase">Policyholder Name</span>
                <p className="text-sm font-extrabold text-white">Arjun Sharma</p>
                <p className="text-[10px] font-mono text-tealbrand-300">Policy: {insurance.policyNo}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] pt-1 border-t border-white/10">
                <div>
                  <span className="text-slate-400">Sum Insured</span>
                  <p className="font-bold text-white">₹15,00,000</p>
                </div>
                <div>
                  <span className="text-slate-400">TPA Partner</span>
                  <p className="font-bold text-white">Medi Assist TPA</p>
                </div>
              </div>

              {/* Barcode & QR Code Simulator */}
              <div className="bg-white p-2 rounded-xl flex items-center justify-between text-slate-900">
                <div className="space-y-0.5">
                  <div className="h-6 w-32 bg-slate-900 flex items-center justify-around px-1">
                    {[2, 4, 1, 3, 2, 5, 1, 4, 2, 3, 1, 4].map((w, i) => (
                      <span key={i} className="bg-white h-4 inline-block" style={{ width: `${w}px` }} />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 block text-center">8492-0192-3301</span>
                </div>
                <div className="w-10 h-10 border border-slate-300 rounded flex items-center justify-center font-mono text-[8px] font-bold bg-slate-50">
                  QR SCAN
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              Show this digital card at the hospital TPA desk for immediate cashless admission verification.
            </p>

            <button
              onClick={() => {
                setShowECardModal(false);
                handleDownloadECard();
              }}
              className="w-full py-2.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download E-Card (PDF / Apple Wallet)</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: FILE NEW CLAIM / PRE-AUTH */}
      {/* ============================================================ */}
      {showNewClaimModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-tealbrand-600" />
                <h3 className="text-sm font-bold text-slate-900">Initiate Claim / Cashless Pre-Auth</h3>
              </div>
              <button 
                onClick={() => setShowNewClaimModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitNewClaim} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Select Patient / Beneficiary
                </label>
                <select
                  value={newClaimPatient}
                  onChange={(e) => setNewClaimPatient(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-tealbrand-500/30"
                >
                  <option value="Arjun Sharma (Self)">Arjun Sharma (Self - Age 32)</option>
                  <option value="Pooja Sharma (Spouse)">Pooja Sharma (Spouse - Age 30)</option>
                  <option value="Kabir Sharma (Son)">Kabir Sharma (Son - Age 4)</option>
                  <option value="Aanya Sharma (Daughter)">Aanya Sharma (Daughter - Age 2)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Claim Channel Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'Cashless Hospitalization', label: 'Cashless Hospital' },
                    { id: 'OPD Diagnostics', label: 'OPD Reimbursement' }
                  ].map((ct) => (
                    <button
                      type="button"
                      key={ct.id}
                      onClick={() => setNewClaimType(ct.id as any)}
                      className={`p-2 rounded-xl border font-bold text-center transition-all ${
                        newClaimType === ct.id
                          ? 'border-tealbrand-500 bg-teal-50 text-tealbrand-800'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {ct.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Hospital / Diagnostic Center Name
                </label>
                <input
                  type="text"
                  required
                  value={newClaimHospital}
                  onChange={(e) => setNewClaimHospital(e.target.value)}
                  placeholder="e.g. Apollo Speciality Hospital"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Estimated Claim Amount (₹)
                </label>
                <input
                  type="number"
                  required
                  value={newClaimAmount}
                  onChange={(e) => setNewClaimAmount(e.target.value)}
                  placeholder="e.g. 45000"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Treatment / Diagnosis Notes
                </label>
                <textarea
                  rows={2}
                  value={newClaimDesc}
                  onChange={(e) => setNewClaimDesc(e.target.value)}
                  placeholder="Details of procedure or medical advice..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <span className="font-bold text-slate-800 block">Supporting Documents</span>
                <p>Digital medical prescriptions & doctor referral from Prancura will be attached automatically.</p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Submit Pre-Auth to Medi Assist TPA
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: CLAIM DETAIL / SETTLEMENT BREAKDOWN */}
      {/* ============================================================ */}
      {selectedClaimDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <span className="font-mono text-xs font-bold text-tealbrand-700">{selectedClaimDetail.claimNumber}</span>
                <h3 className="text-sm font-bold text-slate-900">Settlement Breakdown</h3>
              </div>
              <button 
                onClick={() => setSelectedClaimDetail(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Patient</span>
                  <span className="font-bold text-slate-900">{selectedClaimDetail.patientName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Provider</span>
                  <span className="font-bold text-slate-900">{selectedClaimDetail.hospitalName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Procedure</span>
                  <span className="font-bold text-slate-800 text-right">{selectedClaimDetail.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Settlement Status</span>
                  <span className="font-bold text-emerald-700">{selectedClaimDetail.status}</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Total Billed</span>
                  <span className="font-bold text-slate-900">₹{selectedClaimDetail.claimedAmount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-emerald-800 font-bold">
                  <span>TPA Approved (Cashless)</span>
                  <span>₹{selectedClaimDetail.approvedAmount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-slate-500 text-[11px] pt-1 border-t border-emerald-200">
                  <span>Co-pay / Non-Medical Deductibles</span>
                  <span>₹{(selectedClaimDetail.claimedAmount - selectedClaimDetail.approvedAmount).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedClaimDetail(null);
                showToast('success', 'Explanation of Benefits (EOB) Downloaded', 'Settlement voucher saved to downloads.');
              }}
              className="w-full py-2.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Settlement Letter (EOB)</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
