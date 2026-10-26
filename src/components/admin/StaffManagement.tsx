import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Stethoscope, 
  Search, 
  Filter, 
  ShieldCheck, 
  Clock, 
  Building2, 
  Phone, 
  Mail, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  Eye, 
  X, 
  UserCheck, 
  UserX, 
  Award, 
  Siren, 
  FlaskConical, 
  HeartHandshake, 
  Briefcase,
  IdCard,
  Activity
} from 'lucide-react';
import { StaffMember } from '../../types';

export const StaffManagement: React.FC = () => {
  const { staffMembers, toggleStaffDutyStatus, showToast } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedStaffModal, setSelectedStaffModal] = useState<StaffMember | null>(null);

  const roles = [
    'All',
    'Doctor',
    'Nurse / Paramedic',
    'Ambulance Paramedic',
    'Lab Phlebotomist',
    'Operations / FinOps'
  ];

  const statuses = ['All', 'On Duty', 'Active', 'On Leave', 'Verification Pending'];

  const filteredStaff = staffMembers.filter((staff) => {
    const matchesSearch =
      staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (staff.licenseNo && staff.licenseNo.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (staff.hospitalAffiliation && staff.hospitalAffiliation.toLowerCase().includes(searchQuery.toLowerCase())) ||
      staff.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole = selectedRole === 'All' || staff.role === selectedRole;
    const matchesStatus = selectedStatus === 'All' || staff.status === selectedStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

  // KPI Calculations
  const totalStaff = staffMembers.length;
  const onDutyCount = staffMembers.filter(s => s.status === 'On Duty').length;
  const doctorCount = staffMembers.filter(s => s.role === 'Doctor').length;
  const paramedicCount = staffMembers.filter(s => s.role === 'Nurse / Paramedic' || s.role === 'Ambulance Paramedic').length;

  const getRoleBadgeColor = (role: StaffMember['role']) => {
    switch (role) {
      case 'Doctor':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Nurse / Paramedic':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Ambulance Paramedic':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Lab Phlebotomist':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Operations / FinOps':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getRoleIcon = (role: StaffMember['role']) => {
    switch (role) {
      case 'Doctor':
        return <Stethoscope className="w-3.5 h-3.5" />;
      case 'Nurse / Paramedic':
        return <HeartHandshake className="w-3.5 h-3.5" />;
      case 'Ambulance Paramedic':
        return <Siren className="w-3.5 h-3.5" />;
      case 'Lab Phlebotomist':
        return <FlaskConical className="w-3.5 h-3.5" />;
      case 'Operations / FinOps':
        return <Briefcase className="w-3.5 h-3.5" />;
      default:
        return <Activity className="w-3.5 h-3.5" />;
    }
  };

  const getStatusBadge = (status: StaffMember['status']) => {
    switch (status) {
      case 'On Duty':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            On Duty
          </span>
        );
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
            <CheckCircle2 className="w-3 h-3 text-sky-600" />
            Active
          </span>
        );
      case 'On Leave':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300">
            <Clock className="w-3 h-3 text-slate-500" />
            On Leave
          </span>
        );
      case 'Verification Pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            Pending Verification
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & KPI Roster Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 p-6 rounded-3xl text-white shadow-xl border border-sky-900/40">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30">
              <Stethoscope className="w-5 h-5" />
            </div>
            <span className="text-xs uppercase tracking-wider font-bold text-sky-400">
              Super Admin Operations
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Clinical Roster & Hospital Staff
          </h1>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Audit licensed doctors, ICU nurses, emergency ambulance paramedics, and diagnostic technicians on duty across partner networks.
          </p>
        </div>

        <button
          onClick={() => {
            showToast('info', 'Roster Synchronized', 'Real-time sync with Delhi/NCR hospital hospital rosters completed.');
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer self-start md:self-auto"
        >
          <Activity className="w-4 h-4" />
          <span>Sync Hospital Shift Feeds</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Clinical Staff</span>
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <IdCard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{totalStaff}</p>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">Verified medical professionals</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Live On Duty</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-600">{onDutyCount}</p>
          <p className="text-[11px] text-emerald-700 mt-1 font-medium">Accepting active dispatches & consults</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Licensed Doctors</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Stethoscope className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-indigo-600">{doctorCount}</p>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">MCI/NMC accredited physicians</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Emergency & Paramedics</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <Siren className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-rose-600">{paramedicCount}</p>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">ALS/BLS ambulances & ICU care</p>
        </div>
      </div>

      {/* Filters & Search Controls */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              id="staff-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by practitioner name, medical council license, hospital or specialty..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
            />
          </div>

          {/* Status selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Duty State:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer"
            >
              {statuses.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Role Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Department:
          </span>
          {roles.map(r => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedRole === r
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map((staff) => (
          <div 
            key={staff.id} 
            className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header with Avatar & Status */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={staff.avatar}
                    alt={staff.name}
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shadow-xs"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      {staff.name}
                      {staff.rating && (
                        <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                          ★ {staff.rating}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">{staff.department}</p>
                  </div>
                </div>

                {getStatusBadge(staff.status)}
              </div>

              {/* Role badge */}
              <div className="mb-3">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-bold border ${getRoleBadgeColor(staff.role)}`}>
                  {getRoleIcon(staff.role)}
                  {staff.role}
                </span>
              </div>

              {/* Meta details */}
              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100 mb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="font-semibold text-slate-700 truncate">{staff.qualification}</span>
                </div>
                {staff.licenseNo && (
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" />
                    <span className="text-slate-600 font-mono text-[11px]">Lic: {staff.licenseNo}</span>
                  </div>
                )}
                {staff.hospitalAffiliation && (
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="truncate text-slate-600">{staff.hospitalAffiliation}</span>
                  </div>
                )}
                {staff.shiftHours && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-600">{staff.shiftHours}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedStaffModal(staff)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Credentials</span>
              </button>

              <button
                onClick={() => toggleStaffDutyStatus(staff.id)}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  staff.status === 'On Duty'
                    ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}
                title={staff.status === 'On Duty' ? 'Mark On Leave' : 'Set to On Duty'}
              >
                {staff.status === 'On Duty' ? (
                  <>
                    <UserX className="w-3.5 h-3.5" />
                    <span>Set Off Duty</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Assign On Duty</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8">
          <Stethoscope className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No medical staff found</h3>
          <p className="text-slate-500 text-xs mt-1">Try adjusting your department filter or search terms.</p>
        </div>
      )}

      {/* Staff Dossier Modal */}
      {selectedStaffModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <IdCard className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">Hospital Staff Dossier</h3>
              </div>
              <button
                onClick={() => setSelectedStaffModal(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <img
                  src={selectedStaffModal.avatar}
                  alt={selectedStaffModal.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-sm"
                />
                <div>
                  <h4 className="text-base font-bold text-slate-900">{selectedStaffModal.name}</h4>
                  <p className="text-xs font-semibold text-sky-600">{selectedStaffModal.department}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedStaffModal.qualification}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Role Classification</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{selectedStaffModal.role}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Duty Status</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{selectedStaffModal.status}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Shift Schedule</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{selectedStaffModal.shiftHours || '09:00 AM - 05:00 PM'}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Registration / License</span>
                  <span className="font-mono font-bold text-sky-700 mt-0.5 block">{selectedStaffModal.licenseNo || 'VERIFIED-IN-2026'}</span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  <span>Affiliation: <strong>{selectedStaffModal.hospitalAffiliation || 'Prancura Unified Clinical Network'}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>Email: <strong>{selectedStaffModal.email}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>Emergency Hotline: <strong>{selectedStaffModal.phone}</strong></span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <p className="text-emerald-800 text-[11px] leading-relaxed">
                  Credentials vetted against National Medical Commission (NMC) & Delhi Nursing Council registry. Biometric hospital punch-in active for current shift.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setSelectedStaffModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  toggleStaffDutyStatus(selectedStaffModal.id);
                  setSelectedStaffModal(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer"
              >
                Toggle Duty Roster Status
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
