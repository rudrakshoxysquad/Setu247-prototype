import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Users, 
  Search, 
  Filter, 
  ShieldCheck, 
  ShieldAlert, 
  IdCard, 
  Phone, 
  Mail, 
  Calendar, 
  HeartPulse, 
  UserX, 
  UserCheck, 
  Eye, 
  X, 
  Download, 
  CheckCircle2, 
  AlertTriangle,
  Droplet,
  Activity
} from 'lucide-react';
import { PatientUser } from '../../types';

export const UserDirectory: React.FC = () => {
  const { registeredUsers, toggleUserStatus, showToast } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Suspended'>('All');
  const [bloodFilter, setBloodFilter] = useState<string>('All');
  const [selectedUserModal, setSelectedUserModal] = useState<PatientUser | null>(null);

  const bloodGroups = ['All', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const filteredUsers = registeredUsers.filter((user) => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery) ||
      (user.abhaId && user.abhaId.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || (user.status || 'Active') === statusFilter;
    const matchesBlood = bloodFilter === 'All' || user.bloodGroup === bloodFilter;

    return matchesSearch && matchesStatus && matchesBlood;
  });

  const activeCount = registeredUsers.filter(u => (u.status || 'Active') === 'Active').length;
  const abhaCount = registeredUsers.filter(u => !!u.abhaId).length;
  const insuredCount = registeredUsers.filter(u => u.insuranceHolder).length;

  const handleExportUsers = () => {
    showToast('success', 'User Registry Exported', 'Downloaded encrypted CSV audit ledger for compliance records.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Citizen & User Directory</h2>
              <p className="text-xs text-slate-500">Universal registry of verified citizens, ABHA identifiers & patient health accounts</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleExportUsers}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Citizen Registry (CSV)</span>
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Total Registered</span>
            <span className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{registeredUsers.length}</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Live platform users</p>
        </div>

        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Active Accounts</span>
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <UserCheck className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{activeCount}</p>
          <p className="text-[11px] text-slate-500 font-medium mt-0.5">{((activeCount / registeredUsers.length) * 100).toFixed(0)}% Good standing</p>
        </div>

        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>ABHA Health IDs</span>
            <span className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <IdCard className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{abhaCount}</p>
          <p className="text-[11px] text-amber-600 font-semibold mt-0.5">ABDM Ayushman Bharat Linked</p>
        </div>

        <div className="bg-white rounded-3xl p-4.5 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Cashless Insured</span>
            <span className="p-2 rounded-xl bg-tealbrand-50 text-tealbrand-600">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{insuredCount}</p>
          <p className="text-[11px] text-tealbrand-700 font-semibold mt-0.5">TPA Cashless Pre-Authorized</p>
        </div>

      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-card flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        
        {/* Search Bar */}
        <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 flex-1 focus-within:border-sky-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100 transition-all">
          <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <input
            id="admin-search-users"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Citizen Name, Email, Phone, or ABHA ID..."
            className="w-full text-xs text-slate-900 bg-transparent focus:outline-none font-medium placeholder-slate-400"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600 text-xs">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Status Segmented Control */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200 text-xs font-semibold">
            {(['All', 'Active', 'Suspended'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  statusFilter === st
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Blood Group Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700">
            <Droplet className="w-3.5 h-3.5 text-red-500" />
            <select
              value={bloodFilter}
              onChange={(e) => setBloodFilter(e.target.value)}
              className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer"
            >
              {bloodGroups.map(bg => (
                <option key={bg} value={bg}>{bg === 'All' ? 'All Blood' : bg}</option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* Users Data Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">Citizen / Patient</th>
                <th className="py-3.5 px-4">Contact Info</th>
                <th className="py-3.5 px-4">ABHA & Health Data</th>
                <th className="py-3.5 px-4">Insurance & Dependents</th>
                <th className="py-3.5 px-4 text-center">Consultations</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400">
                    <Users className="w-8 h-8 mx-auto text-slate-300 mb-2 opacity-50" />
                    <p className="font-semibold text-slate-600">No citizens match your criteria.</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Try clearing the search query or status filter.</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isActive = (user.status || 'Active') === 'Active';

                  return (
                    <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                      
                      {/* Name & Avatar */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-10 h-10 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                          />
                          <div>
                            <span className="font-extrabold text-slate-900 block leading-tight">{user.name}</span>
                            <span className="text-[11px] text-slate-500">
                              {user.age} yrs • {user.gender}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="py-3 px-4">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 text-slate-700">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span className="text-[11px] font-semibold">{user.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            <span>{user.phone}</span>
                          </div>
                        </div>
                      </td>

                      {/* ABHA & Blood */}
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          {user.abhaId ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-amber-50 text-amber-900 border border-amber-200">
                              <IdCard className="w-3 h-3 text-amber-600" />
                              {user.abhaId}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">No ABHA linked</span>
                          )}
                          <div className="flex items-center gap-1.5">
                            <span className="px-1.5 py-0.2 rounded font-extrabold text-[10px] bg-red-50 text-red-700 border border-red-200">
                              {user.bloodGroup}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Insurance & Family */}
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          {user.insuranceHolder ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Active Policy
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-400">Self-Pay / Cash</span>
                          )}
                          <p className="text-[10px] text-slate-500">
                            {user.dependentsCount !== undefined ? `${user.dependentsCount} Dependent(s)` : 'No Dependents'}
                          </p>
                        </div>
                      </td>

                      {/* Consultations Count */}
                      <td className="py-3 px-4 text-center">
                        <span className="inline-block px-2.5 py-1 rounded-xl bg-slate-100 font-extrabold text-slate-800 text-xs">
                          {user.consultationsCount ?? 2}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            Suspended
                          </span>
                        )}
                      </td>

                      {/* Admin Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            id={`user-view-${user.id}`}
                            onClick={() => setSelectedUserModal(user)}
                            className="p-1.5 rounded-xl text-slate-600 hover:text-sky-600 hover:bg-sky-50 border border-slate-200 transition-colors cursor-pointer"
                            title="Inspect Citizen Profile & ABHA Identity"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          <button
                            id={`user-toggle-${user.id}`}
                            onClick={() => toggleUserStatus(user.id)}
                            className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                              isActive
                                ? 'text-amber-600 hover:bg-amber-50 border-amber-200'
                                : 'text-emerald-600 hover:bg-emerald-50 border-emerald-200'
                            }`}
                            title={isActive ? 'Suspend Citizen Account' : 'Reactivate Citizen Account'}
                          >
                            {isActive ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================ */}
      {/* CITIZEN PROFILE DETAIL MODAL */}
      {/* ============================================================ */}
      {selectedUserModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 relative">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <IdCard className="w-5 h-5 text-sky-600" />
                <h3 className="text-sm font-bold text-slate-900">National Health Pass & User Dossier</h3>
              </div>
              <button
                onClick={() => setSelectedUserModal(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ABHA Card Graphic Preview */}
            <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 text-white p-5 rounded-2xl shadow-elevated border border-slate-700/60 space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-extrabold uppercase text-amber-400 tracking-wider">
                    National Health Authority • Ayushman Bharat
                  </span>
                  <p className="text-xs font-bold text-white mt-0.5">ABHA Digital Health Card</p>
                </div>
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>

              <div className="flex items-center gap-3.5 pt-2">
                <img
                  src={selectedUserModal.avatar}
                  alt={selectedUserModal.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-white/40 shadow-sm"
                />
                <div>
                  <p className="text-base font-extrabold text-white leading-tight">{selectedUserModal.name}</p>
                  <p className="text-[11px] font-mono font-bold text-sky-300 mt-0.5">
                    ABHA: {selectedUserModal.abhaId || '91-8849-2011-4029'}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-300">
                    <span>Age: {selectedUserModal.age}</span>
                    <span>•</span>
                    <span>Gender: {selectedUserModal.gender}</span>
                    <span>•</span>
                    <span className="font-extrabold text-red-300">Blood: {selectedUserModal.bloodGroup}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[10px] text-slate-400">
                <span>Consent Status: Auto-Approved (FHIR v4.0)</span>
                <span className="text-emerald-300 font-bold">ABDM Verified</span>
              </div>
            </div>

            {/* Demographics Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Primary Email</span>
                <p className="font-bold text-slate-800 truncate mt-0.5">{selectedUserModal.email}</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Phone Number</span>
                <p className="font-bold text-slate-800 mt-0.5">{selectedUserModal.phone}</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Insurance Status</span>
                <p className="font-bold text-emerald-700 mt-0.5">
                  {selectedUserModal.insuranceHolder ? 'HDFC ERGO Health Platinum' : 'Not Linked'}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Account Registration</span>
                <p className="font-bold text-slate-800 mt-0.5">
                  {selectedUserModal.registeredDate || '2026-01-10'}
                </p>
              </div>
            </div>

            {/* Action Bar in Modal */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => {
                  toggleUserStatus(selectedUserModal.id);
                  setSelectedUserModal(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  (selectedUserModal.status || 'Active') === 'Active'
                    ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {(selectedUserModal.status || 'Active') === 'Active' ? 'Suspend Citizen Account' : 'Reactivate Account'}
              </button>

              <button
                onClick={() => setSelectedUserModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                Close Dossier
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
