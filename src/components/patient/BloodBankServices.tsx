import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Droplet, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  ArrowLeft, 
  AlertCircle, 
  Search, 
  Building2, 
  ShieldCheck,
  Send
} from 'lucide-react';
import { MOCK_BLOOD_BANKS, MOCK_BLOOD_DONORS } from '../../mock/mockData';

export const BloodBankServices: React.FC = () => {
  const { setPatientScreen, bloodRequestActive, createBloodRequest, clearBloodRequest, showToast } = usePlatform();

  const [selectedGroup, setSelectedGroup] = useState<string>('O+');
  const [requestedUnits, setRequestedUnits] = useState<number>(2);
  const [hospitalName, setHospitalName] = useState<string>('Apollo Hospital Blood Bank & ICU');

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const filteredDonors = MOCK_BLOOD_DONORS.filter(d => 
    selectedGroup === 'all' || d.bloodGroup === selectedGroup
  );

  const handleBroadcast = () => {
    createBloodRequest(selectedGroup, requestedUnits, hospitalName);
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
            <h2 className="text-base font-bold text-red-950 flex items-center gap-1.5">
              <Droplet className="w-5 h-5 text-red-600 fill-red-600" />
              <span>Blood Services & Donor Network</span>
            </h2>
            <p className="text-[11px] text-slate-500">Certified Blood Banks & Community Donors (Slide 14 & 15)</p>
          </div>
        </div>
      </div>

      {/* Active Broadcast Alert */}
      {bloodRequestActive && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-sm">
              {bloodRequestActive.bloodGroup}
            </div>
            <div>
              <p className="text-xs font-bold leading-tight">Emergency Blood Request Active</p>
              <p className="text-[11px] text-red-100">
                {bloodRequestActive.units} Units requested at {bloodRequestActive.hospital}
              </p>
            </div>
          </div>
          <button
            onClick={clearBloodRequest}
            className="px-2.5 py-1 rounded-lg bg-white text-red-700 text-xs font-bold shadow-xs hover:bg-red-50"
          >
            Withdraw
          </button>
        </div>
      )}

      {/* Blood Group Filter Chips */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          Select Target Blood Group
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {bloodGroups.map((bg) => (
            <button
              key={bg}
              onClick={() => setSelectedGroup(bg)}
              className={`py-2 rounded-xl text-xs font-bold transition-all ${
                selectedGroup === bg
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {bg}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Request Broadcast Box */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Broadcast Urgent Blood Request
          </h3>
          <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
            Group: {selectedGroup}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block text-slate-500 text-[10px] uppercase font-bold mb-1">Units Required</label>
            <input
              type="number"
              min={1}
              max={10}
              value={requestedUnits}
              onChange={(e) => setRequestedUnits(Number(e.target.value))}
              className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            />
          </div>
          <div>
            <label className="block text-slate-500 text-[10px] uppercase font-bold mb-1">Hospital / Patient Bed</label>
            <input
              type="text"
              value={hospitalName}
              onChange={(e) => setHospitalName(e.target.value)}
              className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
        </div>

        <button
          onClick={handleBroadcast}
          className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-all"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Broadcast Urgent Alert to {selectedGroup} Donors</span>
        </button>
      </div>

      {/* Verified Blood Banks Inventory */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
          Verified Blood Banks Nearby
        </h3>
        <div className="space-y-3">
          {MOCK_BLOOD_BANKS.map((bank) => (
            <div key={bank.id} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{bank.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{bank.address}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{bank.operatingHours}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Govt Certified
                </span>
              </div>

              {/* Units available for selected group */}
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-800">{selectedGroup} Units Available:</span>
                  <span className="font-extrabold text-red-600 bg-red-50 px-2 py-0.5 rounded-lg border border-red-200">
                    {bank.inventory[selectedGroup] ?? 0} Units
                  </span>
                </div>
                <a
                  href={`tel:${bank.contactNumber}`}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-600" />
                  <span>Call Hotline</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community Donors */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
          Matching Registered Donors ({filteredDonors.length})
        </h3>
        <div className="space-y-2.5">
          {filteredDonors.map((donor) => (
            <div key={donor.id} className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 font-black text-xs flex items-center justify-center border border-red-200">
                  {donor.bloodGroup}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{donor.name}</h4>
                  <p className="text-[10px] text-slate-500">{donor.location} • Last donated {donor.lastDonationDate}</p>
                </div>
              </div>
              <button
                onClick={() => showToast('success', 'Coordination Alert Sent', `SMS alert dispatched to donor ${donor.name} via privacy proxy.`)}
                className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 font-bold text-xs"
              >
                Request
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
