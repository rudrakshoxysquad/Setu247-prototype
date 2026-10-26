import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  User,
  Users,
  ShieldCheck,
  Shield,
  Phone,
  Heart,
  FileText,
  Sparkles,
  ChevronRight,
  Plus,
  CreditCard,
  Droplet,
  ArrowLeft,
  LogOut,
  Gift,
  LifeBuoy
} from 'lucide-react';

export const PatientProfile: React.FC = () => {
  const { setPatientScreen, showToast, paymentRecords, patientAuth, logoutPatient, patientRewardPoints } = usePlatform();

  const [familyMembers, setFamilyMembers] = useState([
    { id: 'fm-1', name: 'Arjun Sharma', relation: 'Self', age: 34, gender: 'Male', bloodGroup: 'O+' },
    { id: 'fm-2', name: 'Pooja Sharma', relation: 'Spouse', age: 29, gender: 'Female', bloodGroup: 'B+' },
    { id: 'fm-3', name: 'Kabir Sharma', relation: 'Child', age: 4, gender: 'Male', bloodGroup: 'O+' },
  ]);

  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRel, setNewMemberRel] = useState('Parent');

  const handleAddMember = () => {
    if (!newMemberName.trim()) return;
    setFamilyMembers(prev => [
      ...prev,
      {
        id: 'fm-' + Date.now(),
        name: newMemberName,
        relation: newMemberRel,
        age: 62,
        gender: 'Female',
        bloodGroup: 'B+'
      }
    ]);
    setNewMemberName('');
    setShowAddMember(false);
    showToast('success', 'Family Member Added', `${newMemberName} added to your healthcare dependents.`);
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
          <h2 className="text-base font-bold text-slate-900">Profile & Family</h2>
        </div>
      </div>

      {/* Main Profile Info Card */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={patientAuth.user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
              alt={patientAuth.user?.name || "Patient Profile"}
              className="w-16 h-16 rounded-3xl object-cover border-2 border-sky-100 shadow-sm"
            />
            <div className="absolute -bottom-1 -right-1 p-0.5 bg-white rounded-full">
              <ShieldCheck className="w-4 h-4 text-emerald-600 fill-emerald-100" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {patientAuth.user?.name || 'Arjun Sharma'}
            </h3>
            <p className="text-[11px] text-slate-500">
              {patientAuth.user?.email || 'arjun.sharma@prancura.in'}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                Blood: {patientAuth.user?.bloodGroup || 'O+'}
              </span>
              <span className="text-[10px] text-slate-500">
                ABHA: {patientAuth.user?.abhaId || '91-8849-2011'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Records & Tax Invoices Quick Card */}
      <div
        id="btn-profile-payment-records"
        onClick={() => setPatientScreen('payments')}
        className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card hover:border-emerald-300 hover:shadow-elevated transition-all cursor-pointer flex items-center justify-between"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">Payment Records & Invoices</h3>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {paymentRecords.length} Records
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Consultation fees, lab test receipts & tax invoices
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-sky-600">
          <span>View</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>

      {/* Refer & Earn Health Rewards Card */}
      <div
        id="btn-profile-referrals"
        onClick={() => setPatientScreen('referrals')}
        className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 rounded-3xl p-4 sm:p-5 border border-amber-200/80 shadow-card hover:border-amber-400 hover:shadow-elevated transition-all cursor-pointer flex items-center justify-between"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">Refer & Earn Rewards</h3>
              <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                {patientRewardPoints} pts (₹{patientRewardPoints})
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Invite friends & family, earn 200 points per signup
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-amber-700">
          <span>Invite</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>

      {/* Data Sharing & Privacy Settings Card */}
      <div
        id="btn-profile-data-sharing"
        onClick={() => setPatientScreen('share-settings')}
        className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card hover:border-sky-300 hover:shadow-elevated transition-all cursor-pointer flex items-center justify-between"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200 flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">Data Sharing & Consent Controls</h3>
              <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                ABDM Privacy
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Decide which doctors or hospitals can see your health records
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-sky-600">
          <span>Manage</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>

      {/* Family Members (Slide 4) */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-sky-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Family Members & Dependents
            </h3>
          </div>
          <button
            onClick={() => setShowAddMember(true)}
            className="flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Member</span>
          </button>
        </div>

        <div className="space-y-2">
          {familyMembers.map((fm) => (
            <div key={fm.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900">{fm.name}</p>
                <p className="text-[10px] text-slate-500">{fm.relation} • {fm.age} yrs • Blood {fm.bloodGroup}</p>
              </div>
              <span className="text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                Active Member
              </span>
            </div>
          ))}
        </div>

        {/* Add Member inline form */}
        {showAddMember && (
          <div className="mt-3 p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 text-xs space-y-2">
            <p className="font-bold text-sky-900">Add New Family Dependent</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Full Name"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                className="p-2 rounded-xl bg-white border border-slate-200"
              />
              <select
                value={newMemberRel}
                onChange={(e) => setNewMemberRel(e.target.value)}
                className="p-2 rounded-xl bg-white border border-slate-200"
              >
                <option value="Parent">Parent</option>
                <option value="Sibling">Sibling</option>
                <option value="Child">Child</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                onClick={() => setShowAddMember(false)}
                className="px-3 py-1 rounded-lg text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMember}
                className="px-3 py-1 rounded-lg bg-sky-600 text-white font-bold"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Help & Support Desk Card */}
      <div 
        onClick={() => setPatientScreen('support')}
        className="bg-white rounded-3xl p-4.5 border border-slate-200 shadow-card hover:border-sky-300 hover:shadow-md transition-all cursor-pointer flex items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <LifeBuoy className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900 group-hover:text-sky-600 transition-colors">Help &amp; Support Helpdesk</h4>
            <p className="text-[11px] text-slate-500">Billing disputes, SLA escalations &amp; FAQs</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">
            24/7 SLA
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 transition-colors" />
        </div>
      </div>

      {/* Account Sign Out Action */}
      <div className="pt-2">
        <button
          id="profile-signout-btn"
          onClick={() => {
            logoutPatient();
          }}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 shadow-2xs transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>User Logout</span>
        </button>
      </div>

    </div>
  );
};
