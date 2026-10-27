import React, { useState, useMemo } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { PATIENT_DATA_CATEGORIES } from '../../mock/consentMockData';
import { DataCategory, RecipientEntity, PatientConsentGrant, ConsentExpiryOption } from '../../types';
import {
  ShieldCheck,
  ShieldAlert,
  Shield,
  Lock,
  Eye,
  AlertCircle,
  Check,
  X,
  Search,
  ChevronDown,
  ChevronRight,
  Clock,
  Calendar,
  AlertTriangle,
  User,
  Pill,
  Activity,
  Scissors,
  FlaskConical,
  FileCheck2,
  Camera,
  ShieldPlus,
  PhoneCall,
  CreditCard,
  Brain,
  HeartHandshake,
  ArrowLeft,
  RefreshCw,
  KeyRound,
  Smartphone,
  Building2,
  Stethoscope,
  CheckCircle2,
  Trash2,
  Info
} from 'lucide-react';

export const ShareSettings: React.FC = () => {
  const {
    setPatientScreen,
    patientAuth,
    patientConsents,
    availableRecipients,
    savePatientConsent,
    revokePatientConsent,
    showToast,
    patientViewMode
  } = usePlatform();

  // Selected Recipient
  const [selectedRecipientId, setSelectedRecipientId] = useState<string>(availableRecipients[0]?.id || 'hosp-del-101');
  const [recipientSearchQuery, setRecipientSearchQuery] = useState('');
  const [recipientFilterType, setRecipientFilterType] = useState<'all' | 'doctor' | 'hospital'>('all');
  const [showRecipientModal, setShowRecipientModal] = useState(false);

  // Expanded categories accordion map: categoryId -> boolean
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    basic_info: true,
    allergies: true,
    medications: true,
    labs: false,
    prescriptions: false,
    imaging: false,
    surgeries: false,
    conditions: false,
    vaccinations: false,
    emergency_contacts: false,
    insurance: false,
    sensitive_mental_health: false,
    sensitive_reproductive: false
  });

  // Current working consent grant draft state for the selected recipient
  const activeExistingConsent = useMemo(() => {
    return patientConsents.find(c => c.recipientId === selectedRecipientId);
  }, [patientConsents, selectedRecipientId]);

  const selectedRecipient = useMemo(() => {
    return availableRecipients.find(r => r.id === selectedRecipientId) || availableRecipients[0];
  }, [availableRecipients, selectedRecipientId]);

  // Working state: selected items per category
  // Map of categoryId -> Set of itemIds (or string[])
  const [permittedItemsMap, setPermittedItemsMap] = useState<Record<string, string[]>>(() => {
    if (activeExistingConsent && activeExistingConsent.status === 'active') {
      return { ...activeExistingConsent.permittedItems };
    }
    // Default template: enable non-sensitive items
    const initial: Record<string, string[]> = {};
    PATIENT_DATA_CATEGORIES.forEach(cat => {
      if (!cat.isSensitive && cat.defaultChecked) {
        initial[cat.id] = cat.items.map(it => it.id);
      } else {
        initial[cat.id] = [];
      }
    });
    return initial;
  });

  // Working state: expiry option
  const [expiryOption, setExpiryOption] = useState<ConsentExpiryOption>(() => {
    return activeExistingConsent?.expiryOption || '30_days';
  });

  // When recipient selection changes, synchronize the draft state
  const handleSelectRecipient = (rec: RecipientEntity) => {
    setSelectedRecipientId(rec.id);
    setShowRecipientModal(false);

    const existing = patientConsents.find(c => c.recipientId === rec.id);
    if (existing && existing.status === 'active') {
      setPermittedItemsMap({ ...existing.permittedItems });
      setExpiryOption(existing.expiryOption);
    } else {
      // Clean non-sensitive default template
      const initial: Record<string, string[]> = {};
      PATIENT_DATA_CATEGORIES.forEach(cat => {
        if (!cat.isSensitive && cat.defaultChecked) {
          initial[cat.id] = cat.items.map(it => it.id);
        } else {
          initial[cat.id] = [];
        }
      });
      setPermittedItemsMap(initial);
      setExpiryOption('30_days');
    }
  };

  // Preview Modal State
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Confirmation Modal State (OTP / Password)
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmMethod, setConfirmMethod] = useState<'OTP' | 'Password'>('OTP');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const simulatedOtpCode = '629184';

  // Toggle Category Expand/Collapse
  const toggleExpand = (catId: string) => {
    setExpandedCategories(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  // Checkbox helpers
  const isCategoryFullyChecked = (cat: DataCategory) => {
    const selected = permittedItemsMap[cat.id] || [];
    return cat.items.length > 0 && selected.length === cat.items.length;
  };

  const isCategoryPartiallyChecked = (cat: DataCategory) => {
    const selected = permittedItemsMap[cat.id] || [];
    return selected.length > 0 && selected.length < cat.items.length;
  };

  const toggleCategoryAll = (cat: DataCategory) => {
    const fullyChecked = isCategoryFullyChecked(cat);
    setPermittedItemsMap(prev => {
      const updated = { ...prev };
      if (fullyChecked) {
        updated[cat.id] = [];
      } else {
        updated[cat.id] = cat.items.map(i => i.id);
      }
      return updated;
    });
  };

  const toggleItem = (catId: string, itemId: string) => {
    setPermittedItemsMap(prev => {
      const current = prev[catId] || [];
      const updated = current.includes(itemId)
        ? current.filter(id => id !== itemId)
        : [...current, itemId];
      return { ...prev, [catId]: updated };
    });
  };

  // Global "Select all" / "Clear all"
  const handleSelectAll = () => {
    const nextMap: Record<string, string[]> = {};
    PATIENT_DATA_CATEGORIES.forEach(cat => {
      // Select all categories including sensitive ones if user clicks Select All, or keep sensitive distinct
      nextMap[cat.id] = cat.items.map(i => i.id);
    });
    setPermittedItemsMap(nextMap);
    showToast('info', 'All Categories Selected', 'All records (including sensitive notes) are now checked for this recipient.');
  };

  const handleClearAll = () => {
    const nextMap: Record<string, string[]> = {};
    PATIENT_DATA_CATEGORIES.forEach(cat => {
      nextMap[cat.id] = [];
    });
    setPermittedItemsMap(nextMap);
    showToast('info', 'All Categories Cleared', 'No medical records are checked. Recipient will have 0 access.');
  };

  // Total items calculation
  const totalAvailableItemsCount = useMemo(() => {
    return PATIENT_DATA_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0);
  }, []);

  const totalSelectedItemsCount = useMemo(() => {
    return Object.values(permittedItemsMap).reduce((acc, items) => acc + (items?.length || 0), 0);
  }, [permittedItemsMap]);

  // Expiry date calculation helper
  const calculateExpiryLabel = (option: ConsentExpiryOption): string => {
    const now = new Date();
    if (option === '24_hours') {
      const exp = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      return exp.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' +
        exp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    if (option === '7_days') {
      const exp = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      return exp.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ', 11:59 PM';
    }
    if (option === '30_days') {
      const exp = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      return exp.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ', 11:59 PM';
    }
    return 'Until Revoked by Patient';
  };

  // Submit and Save Consent (after confirmation)
  const handleFinalConfirmShare = () => {
    if (confirmMethod === 'OTP' && enteredOtp.trim() !== simulatedOtpCode && enteredOtp.trim() !== '123456') {
      showToast('error', 'Invalid OTP', `Please enter the simulated verification OTP: ${simulatedOtpCode}`);
      return;
    }
    if (confirmMethod === 'Password' && !enteredPassword.trim()) {
      showToast('error', 'Password Required', 'Please enter your password or demo PIN (e.g. demo123).');
      return;
    }

    // Build category map
    const permittedCategories: Record<string, boolean> = {};
    PATIENT_DATA_CATEGORIES.forEach(cat => {
      const checkedCount = permittedItemsMap[cat.id]?.length || 0;
      permittedCategories[cat.id] = checkedCount > 0;
    });

    const newGrant: PatientConsentGrant = {
      id: activeExistingConsent?.id || `consent-${Date.now()}`,
      patientId: patientAuth.user?.id || 'patient-arjun-01',
      recipientId: selectedRecipient.id,
      recipientName: selectedRecipient.name,
      recipientType: selectedRecipient.type,
      recipientSpecialty: selectedRecipient.specialtyOrType,
      recipientAvatar: selectedRecipient.avatar,
      grantedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' +
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      expiryOption,
      expiresAt: calculateExpiryLabel(expiryOption),
      status: 'active',
      permittedCategories,
      permittedItems: permittedItemsMap,
      lastModifiedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' +
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      confirmedVia: confirmMethod
    };

    savePatientConsent(newGrant);
    setShowConfirmModal(false);
    setEnteredOtp('');
    setEnteredPassword('');
  };

  // Immediate Revoke Handler
  const handleImmediateRevoke = () => {
    if (window.confirm(`Are you sure you want to revoke all medical data access for ${selectedRecipient.name}? They will immediately be blocked from seeing your records.`)) {
      revokePatientConsent(selectedRecipient.id);
    }
  };

  // Filtered recipients for modal
  const filteredRecipients = useMemo(() => {
    return availableRecipients.filter(r => {
      const matchesType = recipientFilterType === 'all' || r.type === recipientFilterType;
      const matchesSearch = r.name.toLowerCase().includes(recipientSearchQuery.toLowerCase()) ||
        r.specialtyOrType.toLowerCase().includes(recipientSearchQuery.toLowerCase()) ||
        r.affiliationOrAddress.toLowerCase().includes(recipientSearchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [availableRecipients, recipientFilterType, recipientSearchQuery]);

  // Render category icon
  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'User': return <User className="w-4 h-4 text-sky-600" />;
      case 'AlertTriangle': return <AlertTriangle className="w-4 h-4 text-rose-600" />;
      case 'Pill': return <Pill className="w-4 h-4 text-indigo-600" />;
      case 'Activity': return <Activity className="w-4 h-4 text-amber-600" />;
      case 'Scissors': return <Scissors className="w-4 h-4 text-teal-600" />;
      case 'FlaskConical': return <FlaskConical className="w-4 h-4 text-emerald-600" />;
      case 'FileCheck2': return <FileCheck2 className="w-4 h-4 text-blue-600" />;
      case 'Camera': return <Camera className="w-4 h-4 text-violet-600" />;
      case 'ShieldPlus': return <ShieldPlus className="w-4 h-4 text-cyan-600" />;
      case 'PhoneCall': return <PhoneCall className="w-4 h-4 text-slate-600" />;
      case 'CreditCard': return <CreditCard className="w-4 h-4 text-emerald-700" />;
      case 'Brain': return <Brain className="w-4 h-4 text-purple-600" />;
      case 'HeartHandshake': return <HeartHandshake className="w-4 h-4 text-pink-600" />;
      default: return <Shield className="w-4 h-4 text-sky-600" />;
    }
  };

  return (
    <div className="space-y-4 pb-44 text-slate-800">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-1 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Back to Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">Data Sharing & Consent Settings</h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                ABDM FHIR Level 4
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              You decide exactly which medical records are shared with each doctor or hospital.
            </p>
          </div>
        </div>
      </div>

      {/* ABDM Privacy Principle Callout Banner */}
      <div className="bg-gradient-to-r from-sky-50 via-teal-50 to-indigo-50 rounded-2xl p-3.5 border border-sky-100/90 shadow-2xs flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-white border border-sky-200 text-sky-600 flex items-center justify-center flex-shrink-0 shadow-2xs">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div className="text-xs">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-900">Patient Data Sovereignty Guarantee</span>
            <span className="text-[9px] font-bold text-sky-700 bg-sky-100 px-1.5 py-0.2 rounded">Encrypted</span>
          </div>
          <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
            Healthcare recipients can <strong>ONLY</strong> access the specific categories and records you leave checked below.
            Unchecked categories remain completely hidden or show as <em>&quot;Not shared by patient&quot;</em>.
          </p>
        </div>
      </div>

      {/* Active Consents Carousel / Recipient Overview Bar */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-card space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Active Recipients ({patientConsents.filter(c => c.status === 'active').length})
          </span>
          <button
            onClick={() => setShowRecipientModal(true)}
            className="text-xs font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1"
          >
            <span>Change / Add Recipient</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Horizontal Recipient Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 overscroll-contain">
          {availableRecipients.map(rec => {
            const isSelected = rec.id === selectedRecipientId;
            const consent = patientConsents.find(c => c.recipientId === rec.id && c.status === 'active');
            const isRevoked = patientConsents.find(c => c.recipientId === rec.id && c.status === 'revoked');

            return (
              <button
                key={rec.id}
                onClick={() => handleSelectRecipient(rec)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left flex-shrink-0 transition-all ${
                  isSelected
                    ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-200 shadow-2xs'
                    : 'bg-slate-50/80 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <img
                  src={rec.avatar}
                  alt={rec.name}
                  className="w-8 h-8 rounded-lg object-cover border border-slate-200 flex-shrink-0"
                />
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 truncate max-w-[140px]">{rec.name}</span>
                    {rec.type === 'hospital' ? (
                      <span className="text-[9px] font-bold text-teal-700 bg-teal-50 px-1 py-0.2 rounded border border-teal-200">Hosp</span>
                    ) : (
                      <span className="text-[9px] font-bold text-sky-700 bg-sky-50 px-1 py-0.2 rounded border border-sky-200">Doc</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    {consent ? (
                      <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Active Access
                      </span>
                    ) : isRevoked ? (
                      <span className="text-rose-600 font-bold flex items-center gap-0.5">
                        <X className="w-2.5 h-2.5" /> Revoked
                      </span>
                    ) : (
                      <span className="text-slate-400">Not Configured</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Recipient Banner Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={selectedRecipient.avatar}
                alt={selectedRecipient.name}
                className="w-13 h-13 rounded-2xl object-cover border-2 border-sky-100 shadow-2xs"
              />
              <div className="absolute -bottom-1 -right-1 p-0.5 bg-white rounded-full">
                {selectedRecipient.type === 'hospital' ? (
                  <Building2 className="w-3.5 h-3.5 text-teal-600" />
                ) : (
                  <Stethoscope className="w-3.5 h-3.5 text-sky-600" />
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{selectedRecipient.name}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  activeExistingConsent && activeExistingConsent.status === 'active'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {activeExistingConsent && activeExistingConsent.status === 'active' ? 'Active Consent Grant' : 'Draft / Not Active'}
                </span>
              </div>
              <p className="text-xs font-semibold text-sky-700 mt-0.5">{selectedRecipient.specialtyOrType}</p>
              <p className="text-[11px] text-slate-400">{selectedRecipient.affiliationOrAddress}</p>
            </div>
          </div>

          {/* Quick Actions on Selected Recipient */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowRecipientModal(true)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Change Recipient
            </button>
            {activeExistingConsent && activeExistingConsent.status === 'active' && (
              <button
                onClick={handleImmediateRevoke}
                className="px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors flex items-center gap-1.5"
                title="Revoke access immediately"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                <span>Revoke</span>
              </button>
            )}
          </div>
        </div>

        {/* Selected Items Summary Counter + Select/Clear All */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-slate-700">Currently Shared:</span>
            <span className="px-2 py-0.5 rounded-lg bg-sky-100 text-sky-800 font-extrabold text-xs">
              {totalSelectedItemsCount} of {totalAvailableItemsCount} records
            </span>
            {activeExistingConsent && (
              <span className="text-[11px] text-slate-400">
                • Expires: <strong className="text-slate-600">{activeExistingConsent.expiresAt}</strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <button
              onClick={handleSelectAll}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Select All
            </button>
            <button
              onClick={handleClearAll}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Consent Expiry Period Selector */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-card space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-sky-600" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Consent Access Duration</h4>
          </div>
          <span className="text-[11px] text-slate-500">
            Access expires on: <strong className="text-sky-700">{calculateExpiryLabel(expiryOption)}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold">
          {[
            { id: '24_hours' as ConsentExpiryOption, label: '24 Hours', desc: 'Emergency / Single visit' },
            { id: '7_days' as ConsentExpiryOption, label: '7 Days', desc: 'Acute care follow-up' },
            { id: '30_days' as ConsentExpiryOption, label: '30 Days', desc: 'Full treatment episode' },
            { id: 'until_revoked' as ConsentExpiryOption, label: 'Until Revoked', desc: 'Continuous primary care' }
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setExpiryOption(opt.id)}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                expiryOption === opt.id
                  ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200 text-sky-950 font-bold'
                  : 'bg-slate-50/70 hover:bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{opt.label}</span>
                {expiryOption === opt.id && <Check className="w-3.5 h-3.5 text-sky-600" />}
              </div>
              <p className="text-[10px] text-slate-500 font-normal mt-0.5">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Medical Data Categories Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Medical Data Categories ({PATIENT_DATA_CATEGORIES.length})
            </h3>
            <p className="text-[11px] text-slate-400">Expand any category to toggle individual records</p>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            Sensitive records are unchecked by default
          </span>
        </div>

        {PATIENT_DATA_CATEGORIES.map(cat => {
          const isExpanded = expandedCategories[cat.id];
          const selectedItems = permittedItemsMap[cat.id] || [];
          const fullyChecked = isCategoryFullyChecked(cat);
          const partiallyChecked = isCategoryPartiallyChecked(cat);
          const checkedCount = selectedItems.length;

          return (
            <div
              key={cat.id}
              className={`bg-white rounded-2xl border transition-all ${
                cat.isSensitive
                  ? 'border-purple-200/90 shadow-2xs'
                  : fullyChecked
                    ? 'border-sky-200 shadow-2xs'
                    : 'border-slate-200/90 shadow-2xs'
              }`}
            >
              {/* Category Header Row */}
              <div className="p-3.5 sm:p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* Category Main Checkbox */}
                  <button
                    type="button"
                    onClick={() => toggleCategoryAll(cat)}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer ${
                      fullyChecked
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : partiallyChecked
                          ? 'bg-sky-100 border-sky-400 text-sky-700'
                          : 'bg-white border-slate-300 hover:border-slate-400'
                    }`}
                    title={fullyChecked ? 'Uncheck all items' : 'Check all items in category'}
                  >
                    {fullyChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    {partiallyChecked && <span className="w-2.5 h-0.5 bg-sky-700 rounded-full" />}
                  </button>

                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    cat.isSensitive ? 'bg-purple-50 text-purple-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {renderCategoryIcon(cat.iconName)}
                  </div>

                  {/* Title & description */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">{cat.name}</span>
                      {cat.isSensitive && (
                        <span className="text-[9px] font-bold px-2 py-0.2 rounded-full bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" />
                          <span>Sensitive Category</span>
                        </span>
                      )}
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        checkedCount === cat.items.length
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : checkedCount > 0
                            ? 'bg-sky-50 text-sky-700 border border-sky-200'
                            : 'bg-slate-100 text-slate-500'
                      }`}>
                        {checkedCount} of {cat.items.length} shared
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{cat.description}</p>
                  </div>
                </div>

                {/* Accordion Expand/Collapse Button */}
                <button
                  type="button"
                  onClick={() => toggleExpand(cat.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1 text-xs font-semibold"
                  title="Expand or collapse individual records"
                >
                  <span className="hidden sm:inline text-[11px] text-slate-400">
                    {isExpanded ? 'Hide Items' : 'View Items'}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-slate-600" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              </div>

              {/* Accordion Content: Individual Records List */}
              {isExpanded && (
                <div className="px-3.5 sm:px-4 pb-3.5 pt-1 border-t border-slate-100 space-y-2 bg-slate-50/50 rounded-b-2xl">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 pt-1">
                    <span>Individual Records in this Category</span>
                    <span>Click record checkbox to customize</span>
                  </div>

                  {cat.items.map(item => {
                    const isItemChecked = selectedItems.includes(item.id);

                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleItem(cat.id, item.id)}
                        className={`p-2.5 rounded-xl border flex items-start justify-between gap-3 cursor-pointer transition-all ${
                          isItemChecked
                            ? 'bg-white border-sky-200 shadow-2xs'
                            : 'bg-slate-100/70 border-slate-200/60 opacity-60 hover:opacity-90'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 flex-1 min-w-0">
                          {/* Item Checkbox */}
                          <div className="pt-0.5">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                              isItemChecked
                                ? 'bg-sky-600 border-sky-600 text-white'
                                : 'bg-white border-slate-300'
                            }`}>
                              {isItemChecked && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                          </div>

                          <div className="min-w-0 flex-1 text-left">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-xs font-bold ${isItemChecked ? 'text-slate-900' : 'text-slate-500'}`}>
                                {item.title}
                              </span>
                              {item.badge && (
                                <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${item.badgeColor || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            {item.subtitle && (
                              <p className="text-[11px] text-slate-600 mt-0.5">{item.subtitle}</p>
                            )}
                            {item.summary && (
                              <p className="text-[10px] text-slate-400 mt-0.5 italic">{item.summary}</p>
                            )}
                          </div>
                        </div>

                        {item.date && (
                          <span className="text-[10px] font-semibold text-slate-400 flex-shrink-0 pt-0.5">
                            {item.date}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fixed Bottom Actions Bar - Docked in permanent position, never moves on scroll */}
      <div className={`${
        patientViewMode === 'mobile-frame'
          ? 'absolute bottom-[52px] inset-x-0 z-30'
          : 'fixed bottom-0 inset-x-0 z-30'
      } bg-white/95 backdrop-blur-md p-2.5 sm:p-3.5 border-t border-slate-200/90 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] transition-all`}>
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          {/* Top Info Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0 font-extrabold text-xs border border-sky-200 shadow-2xs">
                {totalSelectedItemsCount}
              </div>
              <div className="min-w-0">
                <p className="font-extrabold text-xs text-slate-900 truncate">
                  Ready to Share with {selectedRecipient.name}
                </p>
                <p className="text-[10px] text-slate-500 truncate">
                  Duration: <strong>{calculateExpiryLabel(expiryOption)}</strong> • Changes take effect immediately
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer truncate"
            >
              <Eye className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              <span className="truncate">Preview Access</span>
            </button>

            <button
              type="button"
              id="confirm-authorize-consent-btn"
              onClick={() => setShowConfirmModal(true)}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-xs font-extrabold shadow-sm hover:shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer truncate"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">Confirm & Authorize</span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODAL 1: RECIPIENT SELECTION SEARCH MODAL                    */}
      {/* ============================================================ */}
      {showRecipientModal && (
        <div 
          onClick={() => setShowRecipientModal(false)}
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden"
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900">Select Doctor or Hospital</h3>
                <p className="text-[11px] text-slate-500">Each recipient can have its own customized set of permitted records.</p>
              </div>
              <button
                onClick={() => setShowRecipientModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Filter Tabs */}
            <div className="p-3.5 border-b border-slate-100 space-y-2.5 flex-shrink-0 bg-slate-50">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={recipientSearchQuery}
                  onChange={e => setRecipientSearchQuery(e.target.value)}
                  placeholder="Search doctor name, hospital, specialty, or area..."
                  className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="flex gap-1.5 text-xs font-semibold">
                {[
                  { id: 'all' as const, label: 'All Partners' },
                  { id: 'doctor' as const, label: 'Doctors & Specialists' },
                  { id: 'hospital' as const, label: 'Hospitals & Medical Centers' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setRecipientFilterType(tab.id)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      recipientFilterType === tab.id
                        ? 'bg-sky-600 text-white font-bold'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient Cards List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5 overscroll-contain">
              {filteredRecipients.map(rec => {
                const isSelected = rec.id === selectedRecipientId;
                const consent = patientConsents.find(c => c.recipientId === rec.id && c.status === 'active');

                return (
                  <div
                    key={rec.id}
                    onClick={() => handleSelectRecipient(rec)}
                    className={`p-3 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-200'
                        : 'bg-white hover:bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={rec.avatar}
                        alt={rec.name}
                        className="w-11 h-11 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">{rec.name}</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                            rec.type === 'hospital' ? 'bg-teal-50 text-teal-800 border-teal-200' : 'bg-sky-50 text-sky-800 border-sky-200'
                          }`}>
                            {rec.type === 'hospital' ? 'Hospital' : 'Doctor'}
                          </span>
                        </div>
                        <p className="text-[11px] text-sky-700 font-semibold truncate mt-0.5">{rec.specialtyOrType}</p>
                        <p className="text-[10px] text-slate-400 truncate">{rec.affiliationOrAddress}</p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      {consent ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 block">
                          Active Consent
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-slate-400">
                          Select →
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: PREVIEW WHAT DOCTOR/HOSPITAL WILL SEE               */}
      {/* ============================================================ */}
      {showPreviewModal && (
        <div 
          onClick={() => setShowPreviewModal(false)}
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden"
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between flex-shrink-0 bg-white text-slate-900">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600 border border-sky-100">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                      Recipient View Simulator
                    </h3>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Exact View
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    This is precisely what <strong>{selectedRecipient.name}</strong> will see in their portal.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowPreviewModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Recipient Dossier Header */}
            <div className="p-3.5 bg-sky-50 border-b border-sky-100 flex items-center justify-between text-xs flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800">Target Healthcare Recipient:</span>
                <span className="px-2 py-0.5 rounded bg-white text-sky-700 font-extrabold border border-sky-200">
                  {selectedRecipient.name}
                </span>
              </div>
              <div className="text-[11px] text-slate-500">
                Authorized Access: <strong className="text-emerald-700">{totalSelectedItemsCount} records</strong>
              </div>
            </div>

            {/* Preview Body with Shared vs Unshared Categories */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 overscroll-contain">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>
                  Notice: Categories you unchecked are labeled <strong>&quot;Not shared by patient&quot;</strong> and are blocked from recipient view.
                </span>
              </div>

              {PATIENT_DATA_CATEGORIES.map(cat => {
                const selectedItems = permittedItemsMap[cat.id] || [];
                const isShared = selectedItems.length > 0;

                return (
                  <div
                    key={cat.id}
                    className={`rounded-2xl border p-4 transition-all ${
                      isShared
                        ? 'bg-white border-slate-200 shadow-2xs'
                        : 'bg-slate-50 border-dashed border-slate-300 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          isShared ? 'bg-sky-50 text-sky-600' : 'bg-slate-200 text-slate-400'
                        }`}>
                          {renderCategoryIcon(cat.iconName)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">{cat.name}</h4>
                          <span className="text-[10px] text-slate-400">{cat.items.length} records in health locker</span>
                        </div>
                      </div>

                      {isShared ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>Visible ({selectedItems.length} shared)</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          <span>Not shared by patient</span>
                        </span>
                      )}
                    </div>

                    {/* If Shared: Display permitted items */}
                    {isShared ? (
                      <div className="pt-2.5 space-y-2">
                        {cat.items
                          .filter(item => selectedItems.includes(item.id))
                          .map(item => (
                            <div key={item.id} className="p-2 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-800">{item.title}</span>
                                {item.badge && (
                                  <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${item.badgeColor || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              {item.subtitle && (
                                <p className="text-[11px] text-slate-600 mt-0.5">{item.subtitle}</p>
                              )}
                              {item.date && (
                                <span className="text-[10px] text-slate-400 mt-0.5 block">{item.date}</span>
                              )}
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="pt-3 text-center py-2">
                        <p className="text-xs text-slate-400 italic">
                          🔒 &quot;Not shared by patient under ABDM consent restrictions.&quot;
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-2.5 bg-slate-50 flex-shrink-0">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  setShowPreviewModal(false);
                  setShowConfirmModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-2xs"
              >
                Proceed to Confirm & Share
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 3: CONFIRMATION STEP (OTP / PASSWORD VERIFICATION)     */}
      {/* ============================================================ */}
      {showConfirmModal && (
        <div 
          onClick={() => setShowConfirmModal(false)}
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden"
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-md max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">Confirm Consent Grant</h3>
                  <p className="text-[11px] text-slate-500">Security verification required before sharing records.</p>
                </div>
              </div>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 overscroll-contain">
              {/* Summary Card */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Recipient:</span>
                  <span className="font-extrabold text-slate-900">{selectedRecipient.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Records Permitted:</span>
                  <span className="font-bold text-sky-700">{totalSelectedItemsCount} records ({Object.keys(permittedItemsMap).filter(k => (permittedItemsMap[k]?.length || 0) > 0).length} categories)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Validity Duration:</span>
                  <span className="font-bold text-emerald-700">{calculateExpiryLabel(expiryOption)}</span>
                </div>
              </div>

              {/* Verification Method Choice */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Choose Authorization Method:</label>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setConfirmMethod('OTP')}
                    className={`p-3 rounded-xl border flex items-center gap-2 transition-all ${
                      confirmMethod === 'OTP'
                        ? 'bg-sky-50 border-sky-500 text-sky-950 font-bold ring-2 ring-sky-200'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-sky-600" />
                    <span>SMS OTP to Mobile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmMethod('Password')}
                    className={`p-3 rounded-xl border flex items-center gap-2 transition-all ${
                      confirmMethod === 'Password'
                        ? 'bg-sky-50 border-sky-500 text-sky-950 font-bold ring-2 ring-sky-200'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <KeyRound className="w-4 h-4 text-sky-600" />
                    <span>Account Password</span>
                  </button>
                </div>
              </div>

              {/* Conditional Form Inputs */}
              {confirmMethod === 'OTP' ? (
                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs">
                    <p className="text-slate-700">
                      An OTP has been dispatched to patient mobile <strong>+91 98*** **029</strong>.
                    </p>
                    <div className="mt-2 flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-sky-200 font-mono text-xs">
                      <span className="text-slate-500">Simulated SMS Code:</span>
                      <strong className="text-sky-800 tracking-wider text-sm">{simulatedOtpCode}</strong>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">Enter 6-Digit OTP:</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={enteredOtp}
                        onChange={e => setEnteredOtp(e.target.value)}
                        placeholder="629184"
                        className="flex-1 px-3 py-2 text-center text-sm font-mono tracking-widest rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                      />
                      <button
                        type="button"
                        onClick={() => setEnteredOtp(simulatedOtpCode)}
                        className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                      >
                        Auto-Fill
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-700 block">Enter Patient Account Password / Security PIN:</label>
                  <input
                    type="password"
                    value={enteredPassword}
                    onChange={e => setEnteredPassword(e.target.value)}
                    placeholder="Enter password or demo PIN (e.g. demo123)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                  />
                  <button
                    type="button"
                    onClick={() => setEnteredPassword('demo123')}
                    className="text-[11px] text-sky-600 font-bold hover:underline"
                  >
                    Quick fill demo password
                  </button>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-2.5 bg-slate-50 flex-shrink-0">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleFinalConfirmShare}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-extrabold shadow-sm flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Authorize & Activate Access</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
