import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Siren, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowLeft, 
  Radio, 
  Navigation,
  AlertTriangle,
  X
} from 'lucide-react';

export const EmergencyAmbulance: React.FC = () => {
  const { 
    setPatientScreen, 
    emergencyDispatch, 
    triggerEmergencyAmbulance, 
    cancelEmergencyAmbulance,
    showToast 
  } = usePlatform();

  const [ambulanceType, setAmbulanceType] = useState('Advanced Cardiac Life Support (ACLS)');
  const [hospital, setHospital] = useState('Apollo Emergency Trauma Center (2.1 km)');
  const [location] = useState('12th Main, 100ft Road, Indiranagar, Bengaluru');

  const handleTriggerSOS = () => {
    triggerEmergencyAmbulance(ambulanceType, hospital, location);
  };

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
          <div>
            <h2 className="text-base font-bold text-rose-950 flex items-center gap-1.5">
              <Siren className="w-5 h-5 text-rose-600 animate-pulse" />
              <span>Emergency Ambulance SOS</span>
            </h2>
            <p className="text-[11px] text-slate-500">24/7 Rapid Response Network (Slide 14 & 19)</p>
          </div>
        </div>
      </div>

      {/* Safety Legal Notice (From PDF Slide 14 & 19) */}
      <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-[11px]">
          <strong>Notice:</strong> For life-threatening emergencies, you can also dial 112 / 108 directly. Platform integrates licensed emergency service providers.
        </p>
      </div>

      {!emergencyDispatch?.isActive ? (
        /* Configuration & Request Screen */
        <div className="space-y-4">
          
          {/* Current GPS location card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Pickup GPS Coordinates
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

          {/* Ambulance Type Selection */}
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
                desc: 'Wheelchair access & stable non-critical transfer',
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
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">{amb.type}</p>
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded-full">
                      {amb.eta}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{amb.desc}</p>
                </div>
              </label>
            ))}
          </div>

          {/* Destination Hospital */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Destination Hospital (Pre-Triage Link)
            </h3>
            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            >
              <option>Apollo Emergency Trauma Center (2.1 km away • 8 ICU beds free)</option>
              <option>Manipal Hospital Emergency (3.8 km away • 5 ICU beds free)</option>
              <option>Fortis Memorial Emergency Center (4.5 km away)</option>
            </select>
          </div>

          {/* 1-Tap Trigger Button */}
          <button
            onClick={handleTriggerSOS}
            className="w-full py-4 rounded-3xl bg-rose-600 hover:bg-rose-700 active:scale-98 text-white font-extrabold text-sm shadow-floating shadow-rose-600/30 flex items-center justify-center gap-2 transition-all"
          >
            <Siren className="w-5 h-5 animate-bounce" />
            <span>CONFIRM EMERGENCY DISPATCH</span>
          </button>
        </div>
      ) : (
        /* Live Dispatch & Tracking Simulation */
        <div className="space-y-4">
          <div className="bg-white text-slate-800 rounded-3xl p-5 shadow-card border border-slate-200 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                <span className="text-xs font-bold tracking-wider uppercase text-rose-600">
                  Ambulance En Route
                </span>
              </div>
              <span className="text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-1 rounded-full">
                ETA: {emergencyDispatch.etaMinutes} mins
              </span>
            </div>

            {/* Radar Simulation */}
            <div className="my-5 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 rounded-full border-2 border-rose-200 flex items-center justify-center animate-pulse bg-rose-50/50">
                <div className="w-20 h-20 rounded-full border border-rose-300 flex items-center justify-center">
                  <Navigation className="w-8 h-8 text-rose-600 animate-spin" />
                </div>
              </div>
              <p className="text-xs font-bold text-slate-900 mt-3">Distance: 1.8 km and closing</p>
              <p className="text-[11px] text-slate-500">Route: via Outer Ring Road (Clear traffic)</p>
            </div>

            {/* Driver & Vehicle info */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-900">{emergencyDispatch.driverName}</p>
                  <p className="text-[10px] text-slate-500">Vehicle: {emergencyDispatch.vehicleNumber}</p>
                </div>
                <a
                  href={`tel:${emergencyDispatch.driverPhone}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Crew</span>
                </a>
              </div>
              <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600">
                <span>Destination: <strong>{emergencyDispatch.hospital}</strong></span>
              </div>
            </div>
          </div>

          {/* Stand Down / Cancel Button */}
          <button
            onClick={cancelEmergencyAmbulance}
            className="w-full py-2.5 rounded-2xl border border-slate-300 text-slate-600 hover:text-slate-900 font-semibold text-xs transition-colors"
          >
            Stand Down / Cancel Request
          </button>
        </div>
      )}

    </div>
  );
};
