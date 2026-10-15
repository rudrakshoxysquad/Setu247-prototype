import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Building2, 
  Award, 
  Gift, 
  Share2, 
  Copy, 
  Check, 
  Plus, 
  Search, 
  MapPin, 
  Clock, 
  Star, 
  Send, 
  FileText, 
  ArrowUpRight, 
  ShieldCheck, 
  CreditCard, 
  Sparkles,
  Phone,
  CheckCircle2,
  X,
  ExternalLink
} from 'lucide-react';
import { PharmacyPartner } from '../../types';

export const DoctorPharmacyReferrals: React.FC = () => {
  const { 
    doctorRewardPoints, 
    pharmacyPartners, 
    pharmacyReferrals, 
    referPharmacyPrescription, 
    onboardNewPharmacy, 
    redeemDoctorPoints, 
    doctorReferralCode, 
    appointments, 
    showToast 
  } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [showOnboardModal, setShowOnboardModal] = useState(false);
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [showRouteRxModal, setShowRouteRxModal] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState<PharmacyPartner | null>(null);
  const [selectedPatientApt, setSelectedPatientApt] = useState(appointments[0]?.id || '');

  // Form states for onboarding a new pharmacy
  const [newPharmaName, setNewPharmaName] = useState('');
  const [newPharmaBrand, setNewPharmaBrand] = useState('');
  const [newPharmaCity, setNewPharmaCity] = useState('Gurugram, NCR');
  const [newPharmaAddress, setNewPharmaAddress] = useState('');
  const [newPharmaPhone, setNewPharmaPhone] = useState('');

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(doctorReferralCode);
    setCopiedCode(true);
    showToast('info', 'Referral Code Copied', `Copied ${doctorReferralCode} to clipboard.`);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = `Join Prancura Doctor-Pharmacy Network! Use my referral code ${doctorReferralCode} to register your retail pharmacy and receive digital prescription routing: https://prancura.health/pharmacy-partner`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPharmaName.trim() || !newPharmaAddress.trim()) {
      showToast('error', 'Incomplete Form', 'Please enter the pharmacy name and address.');
      return;
    }

    onboardNewPharmacy({
      name: newPharmaName.trim(),
      brand: newPharmaBrand.trim() || newPharmaName.trim(),
      city: newPharmaCity,
      address: newPharmaAddress.trim(),
      phone: newPharmaPhone.trim() || '+91 98110 00000'
    });

    setNewPharmaName('');
    setNewPharmaBrand('');
    setNewPharmaAddress('');
    setNewPharmaPhone('');
    setShowOnboardModal(false);
  };

  const handleConfirmRxRoute = () => {
    if (!selectedPharmacy) return;
    const targetApt = appointments.find(a => a.id === selectedPatientApt) || appointments[0];
    referPharmacyPrescription(selectedPharmacy.id, targetApt.patientName);
    setShowRouteRxModal(false);
  };

  const filteredPharmacies = pharmacyPartners.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner: Doctor Points Wallet & Overview */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30">
                <Building2 className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Doctor-Pharmacy Referral & Rewards Program
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Refer Partner Pharmacies & Earn Doctor Points
            </h1>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Route digital prescriptions to accredited pharmacies for rapid patient delivery. Earn <strong>+150 to +200 Points</strong> per fulfilled prescription and <strong>+500 Points</strong> for onboarding new local chemists!
            </p>
          </div>

          {/* Points Wallet Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col items-center md:items-end justify-center min-w-[200px]">
            <span className="text-[11px] font-bold text-sky-200 uppercase tracking-wider">
              Doctor Reward Balance
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-3xl font-black text-white">{doctorRewardPoints.toLocaleString()}</span>
              <span className="text-sm font-bold text-amber-400">pts</span>
            </div>
            <span className="text-[10px] text-emerald-300 font-semibold mt-0.5">
              ≈ ₹{doctorRewardPoints.toLocaleString()} Payout Value / 48 CME Credits
            </span>
            
            <div className="flex items-center gap-2 mt-3 w-full">
              <button
                onClick={() => setShowRedeemModal(true)}
                className="flex-1 py-1.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Redeem Points</span>
              </button>
            </div>
          </div>
        </div>

        {/* Doctor Referral Code & Invite Bar */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Your Pharmacy Partner Code:</span>
            <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-xl border border-white/20 font-mono font-bold text-amber-300">
              <span>{doctorReferralCode}</span>
              <button 
                onClick={handleCopyCode} 
                className="hover:text-white cursor-pointer ml-1 p-0.5" 
                title="Copy code"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShareWhatsApp}
              className="py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Invite via WhatsApp</span>
            </button>
            <button
              onClick={() => setShowOnboardModal(true)}
              className="py-1.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Onboard New Chemist (+500 pts)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Partner Pharmacies Directory & Recent Referral Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Accredited Partner Pharmacies Directory */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">Network Partner Pharmacies</h2>
              <p className="text-xs text-slate-500">Route patient e-prescriptions for doorstep medicine dispatch</p>
            </div>
            
            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by chemist name, DLF, Apollo..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredPharmacies.map((pharma) => (
              <div 
                key={pharma.id}
                className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm hover:border-sky-300 hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                        {pharma.brand}
                      </span>
                      <h3 className="text-xs font-extrabold text-slate-900 mt-1 line-clamp-1">
                        {pharma.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded text-[11px] font-bold border border-amber-200 flex-shrink-0">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{pharma.rating}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{pharma.address}, {pharma.city}</span>
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-slate-600 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-600" />
                      <strong>{pharma.deliveryTimeMins}m</strong> express delivery
                    </span>
                    <span className="font-mono text-slate-500">{pharma.distanceKm} km away</span>
                  </div>

                  <div className="mt-2 text-[10px] text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-100 space-y-0.5">
                    <p><strong>Lead Pharmacist:</strong> {pharma.licensedPharmacist}</p>
                    <p className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>{pharma.stockStatus} • NMC & DCGI Verified</span>
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px]">
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">Doctor Reward</span>
                    <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      +{pharma.pointsPerReferral} Points
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedPharmacy(pharma);
                      setShowRouteRxModal(true);
                    }}
                    className="py-1.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3 h-3" />
                    <span>Route e-Rx</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Referral Audit Trail & Points History */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Referral Points Ledger
                </h3>
                <p className="text-[11px] text-slate-500">Recent prescriptions dispensed</p>
              </div>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                {pharmacyReferrals.length} Referrals
              </span>
            </div>

            <div className="space-y-2.5">
              {pharmacyReferrals.map((ref) => (
                <div 
                  key={ref.id}
                  className="p-3 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900 line-clamp-1">{ref.pharmacyName}</p>
                    <span className="text-emerald-700 font-extrabold bg-emerald-100/80 px-1.5 py-0.2 rounded text-[11px] flex-shrink-0">
                      +{ref.pointsEarned} pts
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Patient: <strong>{ref.patientName}</strong></span>
                    <span className="font-mono">{ref.rxId}</span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-[10px]">
                    <span className="text-slate-400">{ref.date} • {ref.time}</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{ref.status}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Program Tiers Card */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 text-xs space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                ⭐ Doctor Referral Tier: Gold Partner
              </span>
              <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                You are 550 points away from <strong>Platinum Tier</strong> (+20% point multiplier and complimentary international medical journal access).
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Modal 1: Route e-Rx to Selected Pharmacy */}
      {showRouteRxModal && selectedPharmacy && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Route Prescription</h3>
                  <p className="text-xs text-slate-500">Earn +{selectedPharmacy.pointsPerReferral} Doctor Points</p>
                </div>
              </div>
              <button 
                onClick={() => setShowRouteRxModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <p className="font-bold text-slate-900">{selectedPharmacy.name}</p>
              <p className="text-slate-500">{selectedPharmacy.address}, {selectedPharmacy.city}</p>
              <p className="text-emerald-700 font-semibold pt-1">Doorstep fulfillment within {selectedPharmacy.deliveryTimeMins} mins</p>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-700">Select Patient Appointment:</label>
              <select
                value={selectedPatientApt}
                onChange={(e) => setSelectedPatientApt(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-medium text-xs focus:ring-2 focus:ring-sky-500"
              >
                {appointments.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.patientName} ({a.patientRelation || 'Self'}, {a.patientAge}y) — Ref: {a.id.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-1">
              <div className="flex items-center justify-between font-bold">
                <span>Doctor Incentive Reward:</span>
                <span className="text-sm font-extrabold text-emerald-900">+{selectedPharmacy.pointsPerReferral} Points</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                Points will be instantly credited to your wallet upon routing confirmation.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowRouteRxModal(false)}
                className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRxRoute}
                className="flex-1 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Confirm & Route e-Rx
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Modal 2: Onboard a New Retail Chemist / Pharmacy */}
      {showOnboardModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Onboard Partner Pharmacy</h3>
                  <p className="text-xs text-emerald-600 font-bold">Earn +500 Doctor Reward Points</p>
                </div>
              </div>
              <button 
                onClick={() => setShowOnboardModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleOnboardSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Pharmacy / Chemist Name *</label>
                <input
                  type="text"
                  required
                  value={newPharmaName}
                  onChange={(e) => setNewPharmaName(e.target.value)}
                  placeholder="e.g., Sanjeevani Medicos & Retail Chemist"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Chain / Brand</label>
                  <input
                    type="text"
                    value={newPharmaBrand}
                    onChange={(e) => setNewPharmaBrand(e.target.value)}
                    placeholder="e.g., Independent Retail Chemist"
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">City / Region</label>
                  <input
                    type="text"
                    value={newPharmaCity}
                    onChange={(e) => setNewPharmaCity(e.target.value)}
                    placeholder="e.g., Gurugram, NCR"
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Store Address *</label>
                <input
                  type="text"
                  required
                  value={newPharmaAddress}
                  onChange={(e) => setNewPharmaAddress(e.target.value)}
                  placeholder="e.g., Shop 8, Huda Market, Sector 15"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Pharmacist Phone / WhatsApp</label>
                <input
                  type="tel"
                  value={newPharmaPhone}
                  onChange={(e) => setNewPharmaPhone(e.target.value)}
                  placeholder="+91 98112 00000"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-slate-700 space-y-1">
                <span className="font-bold text-sky-900 block">Doctor Referral Credit:</span>
                <p className="text-[11px] text-slate-600">
                  Upon submission, your referral code <strong>{doctorReferralCode}</strong> is linked to this pharmacy. You receive <strong>+500 Points</strong> immediately.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOnboardModal(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  Invite & Collect 500 Pts
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Modal 3: Doctor Points Redemption */}
      {showRedeemModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Redeem Doctor Points</h3>
                  <p className="text-xs text-slate-500">Balance: {doctorRewardPoints.toLocaleString()} Points</p>
                </div>
              </div>
              <button 
                onClick={() => setShowRedeemModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { title: 'Direct Bank / UPI Cashout (₹2,000)', pts: 2000, desc: 'Instant transfer to verified doctor bank account' },
                { title: 'National Cardiology Conclave 2026 Pass', pts: 1500, desc: 'Full delegate entry + 10 CME accreditation points' },
                { title: 'Prancura Pro Suite 1-Month Fee Waiver', pts: 1000, desc: 'Zero commission on next 30 telehealth consultations' },
                { title: '₹500 Medical Equipment & Stethoscope Voucher', pts: 500, desc: 'Redeemable on 3M Littmann, Omron & Welch Allyn' }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900">{item.title}</p>
                    <p className="text-[10px] text-slate-500">{item.desc}</p>
                    <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100/80 px-1.5 py-0.2 rounded inline-block">
                      {item.pts} pts required
                    </span>
                  </div>

                  <button
                    disabled={doctorRewardPoints < item.pts}
                    onClick={() => {
                      redeemDoctorPoints(item.pts, item.title);
                      setShowRedeemModal(false);
                    }}
                    className="py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-white font-bold text-xs flex-shrink-0 cursor-pointer"
                  >
                    Redeem
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => setShowRedeemModal(false)}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
