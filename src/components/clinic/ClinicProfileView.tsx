import React, { useState } from 'react';
import {
  Building,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Clock,
  Award,
  Layers,
  Edit2,
  Check,
  X,
  FileText,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { ClinicProfile, ClinicBranch } from '../../types/clinic';
import { usePlatform } from '../../context/PlatformContext';

interface ClinicProfileViewProps {
  profile: ClinicProfile;
  branches?: ClinicBranch[];
  branchesCount?: number;
  doctorsCount?: number;
  onUpdateProfile: (updated: ClinicProfile) => void;
}

export const ClinicProfileView: React.FC<ClinicProfileViewProps> = ({
  profile,
  branches = [],
  branchesCount,
  doctorsCount,
  onUpdateProfile
}) => {
  const { showToast } = usePlatform();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<ClinicProfile>({ ...profile });

  const handleSave = () => {
    onUpdateProfile(form);
    setIsEditing(false);
    showToast('success', 'Profile Updated', 'CarePlus clinic organization profile details saved successfully.');
  };

  const handleCancel = () => {
    setForm({ ...profile });
    setIsEditing(false);
  };

  const handleToggleSpecialty = (sp: string) => {
    if (!isEditing) return;
    setForm(prev => ({
      ...prev,
      specialties: prev.specialties.includes(sp)
        ? prev.specialties.filter(s => s !== sp)
        : [...prev.specialties, sp]
    }));
  };

  const allSpecialtiesCatalog = [
    'Cardiology & Vascular Medicine',
    'Internal Medicine & Diabetology',
    'Pediatrics & Neonatal Care',
    'Orthopedics & Sports Medicine',
    'Dermatology & Cosmetology',
    'Obstetrics & Gynecology',
    'ENT & Audiology',
    'Neurology & Spine Care',
    'Psychiatry & Behavioral Health',
    'Dental & Maxillofacial Surgery'
  ];

  return (
    <div className="space-y-6">
      
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center font-black text-xl shadow-md shadow-sky-500/20 flex-shrink-0">
              CP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  {profile.name}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1 ${
                  profile.verificationStatus === 'Verified'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{profile.verificationStatus}</span>
                </span>
              </div>
              <p className="text-xs text-sky-700 font-semibold mt-0.5">
                {profile.category} • License: {profile.licenseNumber}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {profile.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Cancel</span>
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Form Body / View Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          
          {/* General Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              General Organization Details
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Clinic Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              ) : (
                <p className="text-xs font-bold text-slate-800">{profile.name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Tagline</label>
              {isEditing ? (
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              ) : (
                <p className="text-xs text-slate-700">{profile.tagline}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Description</label>
              {isEditing ? (
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              ) : (
                <p className="text-xs text-slate-600 leading-relaxed">{profile.description}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Medical Director</label>
              {isEditing ? (
                <input
                  type="text"
                  value={form.contactPerson}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              ) : (
                <p className="text-xs font-bold text-slate-800">{profile.contactPerson}</p>
              )}
            </div>
          </div>

          {/* Contact, License & Hours */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Contact, License & Hours
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                ) : (
                  <p className="text-xs font-medium text-slate-800">{profile.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Direct Phone</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                ) : (
                  <p className="text-xs font-medium text-slate-800">{profile.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Emergency Triage Line</label>
              {isEditing ? (
                <input
                  type="text"
                  value={form.emergencyLine}
                  onChange={(e) => setForm({ ...form, emergencyLine: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 font-mono"
                />
              ) : (
                <p className="text-xs font-bold text-rose-600 font-mono">{profile.emergencyLine}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Operating Hours</label>
              {isEditing ? (
                <input
                  type="text"
                  value={form.operatingHours}
                  onChange={(e) => setForm({ ...form, operatingHours: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              ) : (
                <p className="text-xs text-slate-700">{profile.operatingHours}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Consultation Fees Range</label>
              {isEditing ? (
                <input
                  type="text"
                  value={form.consultationFeesRange}
                  onChange={(e) => setForm({ ...form, consultationFeesRange: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              ) : (
                <p className="text-xs font-bold text-slate-900">{profile.consultationFeesRange}</p>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Specialties & Accreditations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Clinical Specialties */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Clinical Specializations Offered
            </h3>
            {isEditing && (
              <span className="text-[10px] text-sky-600 font-semibold">Click to toggle</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {(isEditing ? allSpecialtiesCatalog : profile.specialties).map(sp => {
              const isSelected = form.specialties.includes(sp);
              return (
                <button
                  type="button"
                  key={sp}
                  onClick={() => handleToggleSpecialty(sp)}
                  disabled={!isEditing}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-sky-50 text-sky-800 border-sky-300 shadow-2xs'
                      : isEditing
                      ? 'bg-slate-50 text-slate-400 border-slate-200 hover:border-slate-300'
                      : 'hidden'
                  }`}
                >
                  {sp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accreditations & Facilities */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-3 border-b border-slate-100">
            Accreditations & Diagnostic Equipment
          </h3>

          <div className="space-y-2">
            {profile.accreditations.map(acc => (
              <div key={acc} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Award className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{acc}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Ambulatory Facilities
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {profile.facilities.map(fac => (
                <span key={fac} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium">
                  {fac}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Network Branches Overview */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-3 border-b border-slate-100">
          Clinic Branches Under This License ({branches?.length || branchesCount || 0} Registered Centers)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {(branches || []).map(br => (
            <div key={br.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">{br.name}</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  {br.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-mono">{br.code} • {br.city}</p>
              <p className="text-xs text-slate-600">{br.address}</p>
              <div className="pt-2 border-t border-slate-200/60 flex justify-between text-[11px]">
                <span className="text-slate-500">Assigned Doctors:</span>
                <span className="font-bold text-slate-900">{br.assignedDoctorIds?.length || 0}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
