import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Siren, 
  MapPin, 
  Phone, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowLeft, 
  Radio, 
  Droplet, 
  Heart, 
  Package, 
  Search, 
  Building2, 
  ShieldCheck, 
  Send, 
  UserCheck, 
  Calendar, 
  Award, 
  Zap, 
  Truck, 
  Wrench, 
  X, 
  Check, 
  ChevronRight,
  Sparkles,
  Info,
  Ban,
  LifeBuoy
} from 'lucide-react';
import { MOCK_BLOOD_BANKS, MOCK_BLOOD_DONORS, MOCK_EQUIPMENTS } from '../../mock/mockData';
import { MedicalEquipment } from '../../types';

interface EmergencyHubProps {
  initialTab?: 'ambulance' | 'blood-need' | 'donate' | 'equipments';
}

export const EmergencyHub: React.FC<EmergencyHubProps> = ({ initialTab = 'ambulance' }) => {
  const { 
    setPatientScreen, 
    emergencyDispatch, 
    triggerEmergencyAmbulance, 
    cancelEmergencyAmbulance,
    bloodRequestActive,
    createBloodRequest,
    clearBloodRequest,
    addPaymentRecord,
    patientAuth,
    bookService,
    showToast 
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<'ambulance' | 'blood-need' | 'donate' | 'equipments'>(initialTab);

  // Ambulance State
  const [ambulanceType, setAmbulanceType] = useState('Advanced Cardiac Life Support (ACLS)');
  const [hospital, setHospital] = useState('Apollo Emergency Trauma Center (2.1 km)');
  const [location] = useState('12th Main, 100ft Road, Indiranagar, Bengaluru');

  // Blood Need State (Statutory Hospital Reference Required - Clinics Prohibited)
  const [selectedGroup, setSelectedGroup] = useState<string>('O+');
  const [requestedUnits, setRequestedUnits] = useState<number>(2);
  const [bloodHospital, setBloodHospital] = useState<string>('Apollo Multispecialty Hospital & ICU');
  const [bloodIpdNumber, setBloodIpdNumber] = useState<string>('IPD-APOLLO-2026-9182');
  const [bloodDoctorName, setBloodDoctorName] = useState<string>('Dr. Vikram Anand');
  const [bloodDoctorReg, setBloodDoctorReg] = useState<string>('MCI-DL-2012-4091');
  const [bloodSlipVerified, setBloodSlipVerified] = useState<boolean>(true);
  const [urgentReason, setUrgentReason] = useState<string>('Emergency Surgery / Trauma');

  // Donate State
  const [hasPledged, setHasPledged] = useState<boolean>(false);
  const [showEligibilityModal, setShowEligibilityModal] = useState<boolean>(false);
  const [eligibilityAnswers, setEligibilityAnswers] = useState({
    age: true,
    weight: true,
    health: true,
    tattoo: false
  });

  // Equipments State
  const [equipmentFilter, setEquipmentFilter] = useState<string>('all');
  const [equipmentSearch, setEquipmentSearch] = useState<string>('');
  const [selectedEquipment, setSelectedEquipment] = useState<MedicalEquipment | null>(null);
  const [rentalDuration, setRentalDuration] = useState<'7days' | '15days' | '1month' | 'buy'>('1month');
  const [equipmentOrderPlaced, setEquipmentOrderPlaced] = useState<{
    equipment: MedicalEquipment;
    orderId: string;
    mode: string;
    total: number;
    trackingEta: string;
  } | null>(null);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const filteredDonors = MOCK_BLOOD_DONORS.filter(d => 
    selectedGroup === 'all' || d.bloodGroup === selectedGroup
  );

  const filteredEquipments = MOCK_EQUIPMENTS.filter(eq => {
    const matchCategory = equipmentFilter === 'all' || eq.category.toLowerCase().includes(equipmentFilter.toLowerCase());
    const matchSearch = equipmentSearch === '' || eq.name.toLowerCase().includes(equipmentSearch.toLowerCase()) || eq.category.toLowerCase().includes(equipmentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleTriggerSOS = () => {
    triggerEmergencyAmbulance(ambulanceType, hospital, location);
    showToast('info', 'Ambulance Dispatched', `Emergency ${ambulanceType} en route to ${location}.`);
  };

  const handleBroadcastBlood = () => {
    createBloodRequest(selectedGroup, requestedUnits, `${bloodHospital} (Ref: ${bloodIpdNumber}, Dr. ${bloodDoctorName})`);
    showToast('warning', 'Hospital-Referred Blood Requisition Broadcasted', `Patient requisition authenticated under ${bloodHospital} reference (${bloodIpdNumber}). Verified blood banks notified.`);
  };

  const handlePledgeDonation = () => {
    setHasPledged(true);
    const donorName = patientAuth.user?.name ? patientAuth.user.name.split(' ')[0] : 'Arjun';
    showToast('success', 'Blood Donation Pledged', `Thank you ${donorName}! Your pledge is active. Slot reserved at Red Cross Indiranagar.`);
  };

  const handleConfirmEquipmentBooking = () => {
    if (!selectedEquipment) return;

    let total = 0;
    let modeText = '';

    if (rentalDuration === '7days') {
      total = (selectedEquipment.rentPerDay * 7) + selectedEquipment.securityDeposit;
      modeText = '7-Day Rental with Setup';
    } else if (rentalDuration === '15days') {
      total = (selectedEquipment.rentPerDay * 15) + selectedEquipment.securityDeposit;
      modeText = '15-Day Rental with Setup';
    } else if (rentalDuration === '1month') {
      total = selectedEquipment.rentPerMonth + selectedEquipment.securityDeposit;
      modeText = '1-Month Rental with Setup';
    } else {
      total = selectedEquipment.buyPrice;
      modeText = 'Outright Purchase & Delivery';
    }

    const orderId = `SETU-EQ-${Math.floor(100000 + Math.random() * 900000)}`;

    addPaymentRecord({
      category: 'Medical Equipment',
      serviceTitle: `${selectedEquipment.name} (${modeText})`,
      providerName: 'Setu247 MedEquip Express Logistics',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      amount: total,
      paymentMethod: 'UPI / Online Health Card',
      status: 'Successful',
      breakdown: {
        serviceFee: total - (rentalDuration === 'buy' ? 0 : selectedEquipment.securityDeposit),
        platformFee: 0,
        taxes: 0
      }
    });

    bookService({
      category: 'equipment',
      categoryTitle: 'Medical Equipment',
      title: `${selectedEquipment.name} (${modeText})`,
      providerName: 'Setu247 MedEquip Express Hub',
      date: new Date().toISOString().split('T')[0],
      timeSlot: '24x7 Active Unit',
      status: 'in-progress',
      fee: total,
      paymentStatus: 'paid',
      paymentMethod: 'UPI / Online Health Card',
      mode: 'Rental Dispatch',
      patientName: patientAuth.user?.name || 'Arjun Sharma',
      patientRelation: 'Self',
      notes: `Order Ref #${orderId}. Emergency doorstep setup with trained technician.`
    });

    setEquipmentOrderPlaced({
      equipment: selectedEquipment,
      orderId,
      mode: modeText,
      total,
      trackingEta: '1 hr 45 mins'
    });

    setSelectedEquipment(null);
    showToast('success', 'Emergency Equipment Dispatched', `${selectedEquipment.name} scheduled for 2-hour doorstep delivery and technician setup.`);
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <h2 className="text-base font-bold text-rose-950">
                Emergency & Critical Care Hub
              </h2>
            </div>
            <p className="text-[11px] text-slate-500">24/7 Rapid Ambulance, Blood Donors & Medical Equipments</p>
          </div>
        </div>

        {/* Emergency Speed Dial & Support Desk */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPatientScreen('support')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-rose-200 text-rose-700 text-xs font-bold shadow-2xs hover:bg-rose-50 transition-colors cursor-pointer"
            title="Open Emergency Support Desk"
          >
            <LifeBuoy className="w-3.5 h-3.5 text-rose-600" />
            <span>Help Desk</span>
          </button>
          <a
            href="tel:108"
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-rose-600 text-white text-xs font-bold shadow-xs hover:bg-rose-700 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call 108</span>
          </a>
        </div>
      </div>

      {/* Quick Status Banners (Ambulance active or Blood active) */}
      {emergencyDispatch?.isActive && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-red-700 text-white shadow-elevated flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center animate-pulse">
              <Siren className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold">Ambulance Dispatched & En Route</p>
              <p className="text-[11px] text-rose-100">ETA {emergencyDispatch.etaMinutes} mins • {emergencyDispatch.driverName} ({emergencyDispatch.vehicleNumber})</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('ambulance')}
            className="px-2.5 py-1 rounded-lg bg-white text-rose-700 text-xs font-bold hover:bg-rose-50"
          >
            Track Live
          </button>
        </div>
      )}

      {bloodRequestActive && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-black text-sm">
              {bloodRequestActive.bloodGroup}
            </div>
            <div>
              <p className="text-xs font-bold">Emergency Blood Broadcast Active</p>
              <p className="text-[11px] text-red-100">{bloodRequestActive.units} Units requested at {bloodRequestActive.hospital}</p>
            </div>
          </div>
          <button
            onClick={clearBloodRequest}
            className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold"
          >
            Withdraw
          </button>
        </div>
      )}

      {/* Main 4-Tab Segmented Navigation */}
      <div className="bg-slate-200/80 p-1 rounded-2xl grid grid-cols-4 gap-1 text-center font-bold text-xs">
        <button
          id="tab-emergency-ambulance"
          onClick={() => setActiveTab('ambulance')}
          className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1 transition-all ${
            activeTab === 'ambulance'
              ? 'bg-white text-rose-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Siren className="w-4 h-4" />
          <span className="text-[11px] sm:text-xs">Ambulance</span>
        </button>

        <button
          id="tab-emergency-blood-need"
          onClick={() => setActiveTab('blood-need')}
          className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1 transition-all ${
            activeTab === 'blood-need'
              ? 'bg-white text-red-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Droplet className="w-4 h-4" />
          <span className="text-[11px] sm:text-xs">Blood Need</span>
        </button>

        <button
          id="tab-emergency-donate"
          onClick={() => setActiveTab('donate')}
          className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1 transition-all ${
            activeTab === 'donate'
              ? 'bg-white text-rose-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span className="text-[11px] sm:text-xs">Donate</span>
        </button>

        <button
          id="tab-emergency-equipments"
          onClick={() => setActiveTab('equipments')}
          className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1 transition-all ${
            activeTab === 'equipments'
              ? 'bg-white text-sky-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Package className="w-4 h-4" />
          <span className="text-[11px] sm:text-xs">Equipments</span>
        </button>
      </div>

      {/* ============================================================ */}
      {/* TAB 1: AMBULANCE SECTION */}
      {/* ============================================================ */}
      {activeTab === 'ambulance' && (
        <div className="space-y-4">
          
          {/* Legal Safety Notice */}
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-[11px]">
              <strong>Official Notice:</strong> In life-threatening emergencies, dial 112 / 108 directly. Platform dispatches verified ACLS & BLS emergency fleets with live GPS telemetry.
            </p>
          </div>

          {!emergencyDispatch?.isActive ? (
            /* Ambulance Configuration & Booking Form */
            <div className="space-y-4">
              
              {/* GPS Coordinates */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Current Pickup GPS Location
                </span>
                <div className="flex items-center gap-2.5 mt-2">
                  <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-xs">
                    <p className="font-bold text-slate-900">{location}</p>
                    <p className="text-[10px] text-emerald-600 font-semibold">● GPS Accuracy: High (±4m)</p>
                  </div>
                </div>
              </div>

              {/* Fleet Selection */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Select Fleet Ambulance Type
                </h3>

                {[
                  {
                    type: 'Advanced Cardiac Life Support (ACLS)',
                    eta: '6 mins ETA',
                    desc: 'Built-in Ventilator, AED Defibrillator, ECG & Paramedic Specialist',
                    badge: 'Recommended for Critical'
                  },
                  {
                    type: 'Basic Life Support (BLS)',
                    eta: '9 mins ETA',
                    desc: 'Continuous Oxygen, Stretcher, First Aid & EMT Assistant',
                    badge: 'Standard Emergency'
                  },
                  {
                    type: 'Patient Transport Ambulance (PTA)',
                    eta: '14 mins ETA',
                    desc: 'Wheelchair access & stable non-critical medical transfer',
                    badge: 'Non-Critical'
                  }
                ].map((amb) => (
                  <label
                    key={amb.type}
                    onClick={() => setAmbulanceType(amb.type)}
                    className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                      ambulanceType === amb.type
                        ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="ambulanceType"
                      checked={ambulanceType === amb.type}
                      onChange={() => setAmbulanceType(amb.type)}
                      className="mt-1 text-rose-600 focus:ring-rose-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{amb.type}</span>
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded-full">
                          {amb.eta}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{amb.desc}</p>
                      <span className="inline-block mt-1 text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                        {amb.badge}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              {/* Target Destination Hospital */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Designated Emergency Hospital / Trauma Center
                </label>
                <select
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500/30"
                >
                  <option value="Apollo Emergency Trauma Center (2.1 km)">Apollo Emergency Trauma Center (2.1 km - Level 1 Trauma)</option>
                  <option value="Fortis Critical Emergency & Heart (3.8 km)">Fortis Critical Emergency & Heart (3.8 km)</option>
                  <option value="Manipal Hospital Comprehensive Trauma (4.5 km)">Manipal Hospital Comprehensive Trauma (4.5 km)</option>
                  <option value="AIIMS Trauma & Burn Center (6.2 km)">AIIMS Trauma & Burn Center (6.2 km)</option>
                </select>
              </div>

              {/* Big Red SOS Button */}
              <button
                id="btn-confirm-ambulance-dispatch"
                onClick={handleTriggerSOS}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-800 text-white font-black text-sm tracking-wide shadow-elevated flex items-center justify-center gap-2.5 transition-all group active:scale-[0.99]"
              >
                <Siren className="w-5 h-5 text-white animate-bounce" />
                <span>CONFIRM 1-TAP EMERGENCY DISPATCH</span>
              </button>
            </div>
          ) : (
            /* Live Tracking Mode */
            <div className="bg-white rounded-3xl p-5 border border-rose-200 shadow-elevated space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-600 animate-ping" />
                  <span className="text-xs font-extrabold text-rose-700 uppercase tracking-wider">
                    Ambulance En Route
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-slate-500">
                  REF #AMB-88210
                </span>
              </div>

              {/* Simulated Map Visual */}
              <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
                
                {/* Ambulance moving dot */}
                <div className="absolute top-1/3 left-1/3 flex flex-col items-center animate-pulse">
                  <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-lg">
                    <Siren className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-rose-700 bg-white/90 px-1.5 py-0.5 rounded shadow mt-1">
                    ETA 6m
                  </span>
                </div>

                {/* Patient Destination Pin */}
                <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shadow-md">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-sky-800 bg-white/90 px-1.5 py-0.5 rounded shadow mt-1">
                    {patientAuth.user?.name ? patientAuth.user.name.split(' ')[0] : 'Arjun'} (Pickup)
                  </span>
                </div>

                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-white/95 text-[10px] font-bold text-slate-700 shadow-xs border border-slate-200">
                  Live Telemetry Active
                </div>
              </div>

              {/* Driver and Vehicle Specs */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Driver / Paramedic</span>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">{emergencyDispatch.driverName}</p>
                  <p className="text-[11px] text-slate-500">ACLS Certified Specialist</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Vehicle Reg & Fleet</span>
                  <p className="text-xs font-bold text-slate-900 mt-0.5 font-mono">{emergencyDispatch.vehicleNumber}</p>
                  <p className="text-[11px] text-emerald-600 font-semibold">{emergencyDispatch.type}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${emergencyDispatch.driverPhone}`}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Driver ({emergencyDispatch.driverPhone})</span>
                </a>
                <button
                  onClick={cancelEmergencyAmbulance}
                  className="px-3 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* National Helplines Directory */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              National Emergency Hotlines
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="tel:112" className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:bg-slate-100">
                <div>
                  <p className="font-bold text-slate-900">112</p>
                  <p className="text-[10px] text-slate-500">National Unified SOS</p>
                </div>
                <Phone className="w-4 h-4 text-rose-600" />
              </a>
              <a href="tel:108" className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:bg-slate-100">
                <div>
                  <p className="font-bold text-slate-900">108</p>
                  <p className="text-[10px] text-slate-500">Medical Ambulance</p>
                </div>
                <Phone className="w-4 h-4 text-rose-600" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: BLOOD NEED SECTION */}
      {/* ============================================================ */}
      {activeTab === 'blood-need' && (
        <div className="space-y-4">
          
          {/* Blood Broadcast Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Broadcast Emergency Blood Need
                </h3>
                <p className="text-[11px] text-slate-500">Notifies verified blood banks & registered volunteer donors</p>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                Hospital-Referred Request
              </span>
            </div>

            {/* Regulatory Protocol Banner: Clinics Strictly Prohibited */}
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-amber-950">
              <Ban className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <div className="text-[11px] space-y-0.5">
                <p className="font-bold text-amber-900">
                  Regulatory Mandate: Clinics Cannot Request Blood
                </p>
                <p className="text-amber-800 leading-relaxed text-[10px]">
                  Under National Blood Transfusion Council (NBTC) regulations, standalone clinics are prohibited from requesting blood. Only accredited hospitals can request blood directly for admitted patients, and patients can request blood with a verified hospital reference.
                </p>
              </div>
            </div>

            {/* Blood Group Select Chips */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">
                Required Blood Group
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {bloodGroups.map((bg) => (
                  <button
                    key={bg}
                    onClick={() => setSelectedGroup(bg)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedGroup === bg
                        ? 'bg-red-600 text-white shadow-xs scale-105'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {bg}
                  </button>
                ))}
              </div>
            </div>

            {/* Units & Reason */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Units Needed
                </label>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setRequestedUnits(Math.max(1, requestedUnits - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-xs text-slate-900 bg-slate-50 py-1.5 rounded-lg border border-slate-200">
                    {requestedUnits} {requestedUnits === 1 ? 'Unit' : 'Units'}
                  </span>
                  <button 
                    onClick={() => setRequestedUnits(Math.min(6, requestedUnits + 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Clinical Indication
                </label>
                <select
                  value={urgentReason}
                  onChange={(e) => setUrgentReason(e.target.value)}
                  className="w-full p-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none"
                >
                  <option value="Emergency Surgery / Trauma">Emergency Surgery / Trauma</option>
                  <option value="ICU Critical Bleeding">ICU Critical Bleeding</option>
                  <option value="Thalassemia Transfusion">Thalassemia Transfusion</option>
                  <option value="Postpartum Hemorrhage">Postpartum Hemorrhage</option>
                </select>
              </div>
            </div>

            {/* MANDATORY HOSPITAL REFERENCE DOSSIER */}
            <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-purple-700" />
                <span className="text-[10px] font-bold text-purple-950 uppercase tracking-wider">
                  Mandatory Treating Hospital Reference
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-700 mb-1">
                    Admitting Hospital & Ward
                  </label>
                  <input
                    type="text"
                    value={bloodHospital}
                    onChange={(e) => setBloodHospital(e.target.value)}
                    placeholder="e.g. Apollo Multispecialty Hospital, ICU Bed 4"
                    className="w-full p-2 rounded-lg border border-purple-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/30 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-700 mb-1">
                    Inpatient / IPD Case File No.
                  </label>
                  <input
                    type="text"
                    value={bloodIpdNumber}
                    onChange={(e) => setBloodIpdNumber(e.target.value)}
                    placeholder="e.g. IPD-APOLLO-2026-9182"
                    className="w-full p-2 rounded-lg border border-purple-200 bg-white text-xs font-mono font-bold text-purple-950 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-700 mb-1">
                    Treating Doctor / Surgeon
                  </label>
                  <input
                    type="text"
                    value={bloodDoctorName}
                    onChange={(e) => setBloodDoctorName(e.target.value)}
                    placeholder="e.g. Dr. Vikram Anand"
                    className="w-full p-2 rounded-lg border border-purple-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/30 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-700 mb-1">
                    Doctor Medical Council Reg No.
                  </label>
                  <input
                    type="text"
                    value={bloodDoctorReg}
                    onChange={(e) => setBloodDoctorReg(e.target.value)}
                    placeholder="e.g. MCI-DL-2012-4091"
                    className="w-full p-2 rounded-lg border border-purple-200 bg-white text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-[11px] font-medium text-purple-950 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bloodSlipVerified}
                  onChange={(e) => setBloodSlipVerified(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-500 w-3.5 h-3.5 cursor-pointer"
                />
                <span>I have an official signed & stamped blood requisition slip from the treating hospital</span>
              </label>
            </div>

            <button
              id="btn-broadcast-blood-need"
              onClick={handleBroadcastBlood}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Emergency Blood Need ({selectedGroup}) with Hospital Reference</span>
            </button>
          </div>

          {/* Real-time Certified Blood Banks Inventory */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Certified Blood Banks (Live Inventory for {selectedGroup})
            </h3>

            {MOCK_BLOOD_BANKS.map((bank) => {
              const unitsAvailable = bank.inventory[selectedGroup] || 0;
              return (
                <div key={bank.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-card flex items-center justify-between">
                  <div className="flex items-start gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-slate-900">{bank.name}</h4>
                        {bank.isGovernmentCertified && (
                          <span title="Government Certified">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{bank.address} • {bank.distanceKm} km</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {unitsAvailable} Units ({selectedGroup}) in Stock
                        </span>
                        <span className="text-[10px] text-slate-400">24/7 Hotline</span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={`tel:${bank.contactNumber}`}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 transition-colors"
                    title="Call Blood Bank"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Volunteer Community Donors */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Matched Community Donors ({filteredDonors.length})
              </h3>
              <span className="text-[11px] text-slate-500">Verified ID & Medical Fit</span>
            </div>

            {filteredDonors.map((donor) => (
              <div key={donor.id} className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 font-black text-xs flex items-center justify-center">
                    {donor.bloodGroup}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-slate-900">{donor.name}</p>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1 rounded">Active</span>
                    </div>
                    <p className="text-[11px] text-slate-500">{donor.location} • Last donated: {donor.lastDonationDate}</p>
                  </div>
                </div>

                <a
                  href={`tel:${donor.phoneMasked}`}
                  className="px-2.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>Contact</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: DONATE SECTION */}
      {/* ============================================================ */}
      {activeTab === 'donate' && (
        <div className="space-y-4">
          
          {/* Hero Blood Donation Pledge Card */}
          <div className="bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 text-white rounded-3xl p-5 shadow-elevated relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none" />
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white uppercase tracking-wider backdrop-blur-sm">
                  Universal Hero Network
                </span>
                <Heart className="w-5 h-5 text-rose-200 fill-rose-200" />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-white">{patientAuth.user?.name || 'Arjun Sharma'}</h3>
                <p className="text-xs text-rose-100 mt-0.5">Blood Type: {patientAuth.user?.bloodGroup || 'O+'} Universal Red Blood Cell Donor</p>
                <p className="text-[11px] text-rose-200 mt-0.5">Donor ID: SETU-DONOR-8821 • ABHA Linked</p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  id="btn-pledge-blood"
                  onClick={handlePledgeDonation}
                  disabled={hasPledged}
                  className={`px-4 py-2 rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 ${
                    hasPledged
                      ? 'bg-emerald-500 text-white cursor-default'
                      : 'bg-white text-rose-700 hover:bg-rose-50 active:scale-95'
                  }`}
                >
                  {hasPledged ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Pledge Confirmed (Slot Reserved)</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 fill-rose-700" />
                      <span>Pledge Blood Donation Today</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setShowEligibilityModal(true)}
                  className="px-3 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-sm"
                >
                  Eligibility Check
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats / Impact */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
              <span className="text-base font-extrabold text-rose-600">3 Lives</span>
              <p className="text-[10px] text-slate-500 font-medium">Saved per donation</p>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
              <span className="text-base font-extrabold text-slate-800">450 ml</span>
              <p className="text-[10px] text-slate-500 font-medium">Standard unit</p>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
              <span className="text-base font-extrabold text-emerald-600">3 Months</span>
              <p className="text-[10px] text-slate-500 font-medium">Interval for men</p>
            </div>
          </div>

          {/* Upcoming Blood Donation Drives */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Nearby Blood Donation Drives & Mobile Vans
              </h3>
              <span className="text-[10px] font-bold text-sky-600">Certified Centers</span>
            </div>

            {[
              {
                title: 'Red Cross Indiranagar Mega Blood Drive',
                time: 'Today • 09:00 AM - 05:00 PM',
                location: 'Indiranagar Community Hall, 100ft Road (1.2 km)',
                slotsAvailable: '18 Slots Open'
              },
              {
                title: 'Rotary Club HSR Layout Mobile Blood Van',
                time: 'Tomorrow • 10:00 AM - 04:00 PM',
                location: 'HSR Club Complex, Sector 2 (3.5 km)',
                slotsAvailable: '24 Slots Open'
              },
              {
                title: 'Apollo Transfusion Center Walk-in',
                time: 'Daily Open 24/7',
                location: 'Apollo Medical Center, Gate 2 (2.1 km)',
                slotsAvailable: 'Walk-ins Accepted'
              }
            ].map((drive, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50/30 transition-all flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{drive.title}</h4>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {drive.time}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {drive.location}
                  </p>
                </div>
                <button
                  onClick={() => {
                    showToast('success', 'Slot Reserved', `Booked donation appointment for ${drive.title}.`);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-xs whitespace-nowrap"
                >
                  Book Slot
                </button>
              </div>
            ))}
          </div>

          {/* National Organ Donation Registry info */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-violet-950">National Organ Donation Registry</h4>
                <p className="text-[11px] text-violet-700">Pledge organs & link with your ABHA Health ID</p>
              </div>
            </div>
            <button
              onClick={() => showToast('info', 'Organ Pledge Registry', 'Pledge portal integrated with NOTTO & Ayushman Bharat ABHA.')}
              className="px-2.5 py-1 rounded-xl bg-violet-600 text-white text-xs font-bold"
            >
              Learn More
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 4: EQUIPMENTS FOR PATIENT */}
      {/* ============================================================ */}
      {activeTab === 'equipments' && (
        <div className="space-y-4">
          
          {/* Express Delivery Banner */}
          <div className="bg-gradient-to-r from-sky-600 to-teal-600 text-white rounded-3xl p-4 shadow-elevated flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.2 rounded-full">
                  Emergency Medical Supply
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-white mt-0.5">
                  ⚡ 2-Hour Express Doorstep Setup
                </h3>
                <p className="text-[11px] text-sky-100">
                  Certified biomedical engineer installation & patient demo included
                </p>
              </div>
            </div>
          </div>

          {/* Active Order Card if just placed */}
          {equipmentOrderPlaced && (
            <div className="p-4 rounded-3xl bg-emerald-50 border border-emerald-200 text-slate-800 shadow-card space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Order Dispatched: {equipmentOrderPlaced.orderId}</span>
                </div>
                <button
                  onClick={() => setEquipmentOrderPlaced(null)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs font-bold text-slate-900">
                {equipmentOrderPlaced.equipment.name}
              </p>
              <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-emerald-200/60">
                <span>Technician: Ramesh Verma (En route)</span>
                <span className="font-bold text-emerald-700">ETA {equipmentOrderPlaced.trackingEta}</span>
              </div>
            </div>
          )}

          {/* Search & Category Filter */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={equipmentSearch}
                onChange={(e) => setEquipmentSearch(e.target.value)}
                placeholder="Search oxygen, BiPAP, hospital beds, wheelchairs..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
              {[
                { id: 'all', label: 'All Equipment' },
                { id: 'oxygen', label: 'Oxygen & Airway' },
                { id: 'beds', label: 'Beds & Mobility' },
                { id: 'monitoring', label: 'Monitors & ICU' },
                { id: 'cardiac', label: 'Cardiac Emergency' }
              ].map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => setEquipmentFilter(chip.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                    equipmentFilter === chip.id
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Equipment Catalog Cards */}
          <div className="space-y-3">
            {filteredEquipments.map((eq) => (
              <div
                key={eq.id}
                className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-card hover:border-sky-300 transition-all flex flex-col sm:flex-row gap-3.5"
              >
                {/* Equipment Thumbnail */}
                <div className="w-full sm:w-28 h-28 rounded-2xl bg-slate-100 overflow-hidden relative flex-shrink-0">
                  <img 
                    src={eq.image} 
                    alt={eq.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1 text-[9px] font-bold bg-white/90 text-slate-800 px-1.5 py-0.5 rounded shadow">
                    ⭐ {eq.rating} ({eq.reviewCount})
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                        {eq.category}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1">
                        <Truck className="w-3 h-3" />
                        {eq.deliveryTime}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 mt-1">
                      {eq.name}
                    </h4>

                    {/* Specs List */}
                    <ul className="mt-1 space-y-0.5">
                      {eq.specifications.slice(0, 3).map((spec, i) => (
                        <li key={i} className="text-[11px] text-slate-500 flex items-start gap-1">
                          <Check className="w-3 h-3 text-sky-600 mt-0.5 flex-shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing and Action */}
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-extrabold text-slate-900">
                          ₹{eq.rentPerMonth.toLocaleString()}
                        </span>
                        <span className="text-[11px] text-slate-400">/ month rent</span>
                      </div>
                      <span className="text-[10px] text-slate-500">
                        or ₹{eq.rentPerDay}/day • Buy ₹{eq.buyPrice.toLocaleString()}
                      </span>
                    </div>

                    <button
                      id={`btn-book-equipment-${eq.id}`}
                      onClick={() => setSelectedEquipment(eq)}
                      className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
                    >
                      Rent / Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: EQUIPMENT BOOKING / RENT MODAL */}
      {/* ============================================================ */}
      {selectedEquipment && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-sky-600" />
                <h3 className="text-sm font-bold text-slate-900">Emergency Equipment Booking</h3>
              </div>
              <button 
                onClick={() => setSelectedEquipment(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-900">{selectedEquipment.name}</p>
              <p className="text-[11px] text-slate-500">{selectedEquipment.category} • Free doorstep technician setup</p>
            </div>

            {/* Rental Duration Selector */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Choose Plan
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: '7days', label: '7-Day Rental', price: `₹${(selectedEquipment.rentPerDay * 7).toLocaleString()}` },
                  { id: '15days', label: '15-Day Rental', price: `₹${(selectedEquipment.rentPerDay * 15).toLocaleString()}` },
                  { id: '1month', label: '1-Month Rental', price: `₹${selectedEquipment.rentPerMonth.toLocaleString()}` },
                  { id: 'buy', label: 'Outright Purchase', price: `₹${selectedEquipment.buyPrice.toLocaleString()}` }
                ].map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setRentalDuration(plan.id as any)}
                    className={`p-2.5 rounded-2xl border text-left transition-all ${
                      rentalDuration === plan.id
                        ? 'border-sky-500 bg-sky-50/70 ring-2 ring-sky-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="font-bold text-slate-900">{plan.label}</p>
                    <p className="text-[11px] font-bold text-sky-600 mt-0.5">{plan.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Details */}
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Delivery Address</span>
                <span className="font-bold text-slate-900">12th Main, Indiranagar, Bengaluru</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Delivery Speed</span>
                <span className="font-bold text-emerald-600">⚡ Within 2 Hours (Priority)</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Technician Installation</span>
                <span className="font-bold text-slate-900">Included (Free of Cost)</span>
              </div>
              {rentalDuration !== 'buy' && (
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200">
                  <span className="text-slate-500">Refundable Security Deposit</span>
                  <span className="font-bold text-slate-900">₹{selectedEquipment.securityDeposit.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-sky-50 border border-sky-100">
              <div>
                <span className="text-[10px] text-sky-700 font-bold uppercase">Estimated Payable</span>
                <p className="text-base font-extrabold text-sky-900">
                  ₹{rentalDuration === '7days' 
                    ? (selectedEquipment.rentPerDay * 7 + selectedEquipment.securityDeposit).toLocaleString()
                    : rentalDuration === '15days'
                    ? (selectedEquipment.rentPerDay * 15 + selectedEquipment.securityDeposit).toLocaleString()
                    : rentalDuration === '1month'
                    ? (selectedEquipment.rentPerMonth + selectedEquipment.securityDeposit).toLocaleString()
                    : selectedEquipment.buyPrice.toLocaleString()}
                </p>
              </div>
              <span className="text-[10px] text-sky-700 bg-sky-100 px-2 py-0.5 rounded font-bold">
                Invoice & Receipt Auto-generated
              </span>
            </div>

            {/* Confirm button */}
            <button
              id="btn-confirm-equipment-order"
              onClick={handleConfirmEquipmentBooking}
              className="w-full py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Confirm Emergency Delivery & Setup</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: DONOR ELIGIBILITY CHECK */}
      {/* ============================================================ */}
      {showEligibilityModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Donor Eligibility Checker</h3>
              </div>
              <button 
                onClick={() => setShowEligibilityModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span>Age between 18 and 65 years?</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Yes (Age 32)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span>Weight above 45 kg?</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Yes (72 kg)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span>Last blood donation &gt; 3 months?</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Yes (5 mos ago)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span>No major surgery / tattoo in 6 mos?</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Verified</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <p className="font-semibold text-[11px]">
                You are 100% medically eligible to donate blood and save lives today!
              </p>
            </div>

            <button
              onClick={() => {
                setShowEligibilityModal(false);
                handlePledgeDonation();
              }}
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs"
            >
              Confirm Donation Pledge
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
