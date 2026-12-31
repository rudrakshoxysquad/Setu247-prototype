import React, { useState, useEffect } from 'react';
import { useImaging } from '../../hooks/useImaging';
import { 
  ImagingModality, 
  BodyRegion, 
  ImagingServiceItem,
  ImagingOrder 
} from '../../types/imaging';
import { INITIAL_DOCTORS, INITIAL_PATIENT_USERS } from '../../mock/mockData';
import { 
  PlusCircle, 
  User, 
  Stethoscope, 
  Calendar, 
  Clock, 
  Building2, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Info, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';
import { ModalityBadge, PriorityBadge } from './shared/ImagingBadges';

interface CreateImagingOrderProps {
  initialService?: ImagingServiceItem | null;
  onOrderCreated?: (order: ImagingOrder) => void;
  onNavigateTab: (tab: 'dashboard' | 'catalog' | 'create-order' | 'schedule' | 'worklist') => void;
}

const MODALITY_OPTIONS: ImagingModality[] = [
  'X-ray / Radiography',
  'CT Scan',
  'MRI',
  'Ultrasound',
  'Mammography',
  'Nuclear Medicine',
  'DEXA Scan',
  'Interventional Radiology'
];

const FACILITY_OPTIONS = [
  'Setu247 Central Imaging Pavilion',
  'Setu247 Maternal-Fetal Imaging Center',
  'Setu247 Advanced Molecular Imaging Center',
  'Setu247 Women Wellness & Diagnostic Wing',
  'Setu247 Trauma & Emergency Radiodiagnostics'
];

export const CreateImagingOrder: React.FC<CreateImagingOrderProps> = ({
  initialService,
  onOrderCreated,
  onNavigateTab
}) => {
  const { getServices, createOrder } = useImaging();

  // All catalog services for dynamic lookups
  const allServices = getServices();

  // Form State
  const [selectedPatientId, setSelectedPatientId] = useState<string>(INITIAL_PATIENT_USERS[0]?.id || 'pat-101');
  const [patientName, setPatientName] = useState(INITIAL_PATIENT_USERS[0]?.name || 'Arjun Sharma');
  const [patientAge, setPatientAge] = useState(INITIAL_PATIENT_USERS[0]?.age || 34);
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState(INITIAL_PATIENT_USERS[0]?.phone || '+91 98765 43210');
  const [patientAbhaId, setPatientAbhaId] = useState(INITIAL_PATIENT_USERS[0]?.abhaId || '91-8849-2011-4029');

  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(INITIAL_DOCTORS[0]?.id || 'doc-1');
  const [referringDoctorName, setReferringDoctorName] = useState(INITIAL_DOCTORS[0]?.name || 'Dr. Priya Sharma');
  const [referringDoctorSpecialty, setReferringDoctorSpecialty] = useState(INITIAL_DOCTORS[0]?.specialty || 'Cardiology');

  const [modality, setModality] = useState<ImagingModality>(initialService?.modality || 'CT Scan');
  const [examinationId, setExaminationId] = useState<string>(initialService?.id || '');
  const [examinationName, setExaminationName] = useState<string>(initialService?.name || '');
  const [bodyRegion, setBodyRegion] = useState<BodyRegion>(initialService?.bodyRegion || 'Chest & Thorax');
  const [laterality, setLaterality] = useState<'Left' | 'Right' | 'Bilateral' | 'Not Applicable'>('Not Applicable');
  const [clinicalIndication, setClinicalIndication] = useState<string>('');
  const [priority, setPriority] = useState<'Routine' | 'Urgent' | 'STAT'>('Routine');
  
  // Date & Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [preferredDate, setPreferredDate] = useState<string>(todayStr);
  const [preferredTime, setPreferredTime] = useState<string>('11:00 AM');

  const [facility, setFacility] = useState<string>(FACILITY_OPTIONS[0]);
  const [equipment, setEquipment] = useState<string>(initialService?.equipment || 'GE Revolution 128-Slice CT');
  const [preparationNotes, setPreparationNotes] = useState<string>(initialService?.preparationInstructions || '');
  const [contrastRequirement, setContrastRequirement] = useState<'None' | 'Oral Contrast' | 'IV Iodinated' | 'IV Gadolinium' | 'Oral & IV'>(
    initialService?.contrastRequirement || 'None'
  );

  // Success Modal State
  const [createdOrderResult, setCreatedOrderResult] = useState<ImagingOrder | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Available examinations for current modality
  const modalityServices = allServices.filter(s => s.modality === modality);

  // When modality changes, update examination default if current exam doesn't match
  useEffect(() => {
    if (initialService && initialService.modality === modality && examinationId === initialService.id) {
      return;
    }
    const matchingServices = allServices.filter(s => s.modality === modality);
    if (matchingServices.length > 0) {
      const first = matchingServices[0];
      setExaminationId(first.id);
      setExaminationName(first.name);
      setBodyRegion(first.bodyRegion);
      setEquipment(first.equipment);
      setPreparationNotes(first.preparationInstructions);
      setContrastRequirement(first.contrastRequirement);
    }
  }, [modality, allServices]);

  // When examination selection changes
  const handleExamChange = (examId: string) => {
    const s = allServices.find(srv => srv.id === examId);
    if (s) {
      setExaminationId(s.id);
      setExaminationName(s.name);
      setBodyRegion(s.bodyRegion);
      setEquipment(s.equipment);
      setPreparationNotes(s.preparationInstructions);
      setContrastRequirement(s.contrastRequirement);
    }
  };

  // Sync patient dropdown selection
  const handlePatientSelectChange = (patId: string) => {
    setSelectedPatientId(patId);
    const pat = INITIAL_PATIENT_USERS.find(p => p.id === patId);
    if (pat) {
      setPatientName(pat.name);
      setPatientAge(pat.age);
      setPatientGender(pat.gender);
      setPatientPhone(pat.phone);
      setPatientAbhaId(pat.abhaId || '');
    }
  };

  // Sync doctor dropdown selection
  const handleDoctorSelectChange = (docId: string) => {
    setSelectedDoctorId(docId);
    const doc = INITIAL_DOCTORS.find(d => d.id === docId);
    if (doc) {
      setReferringDoctorName(doc.name);
      setReferringDoctorSpecialty(doc.specialty);
    }
  };

  // Current active service item (for prep alerts)
  const currentService = allServices.find(s => s.id === examinationId);

  // Form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validation
    if (!patientName.trim()) {
      setValidationError('Please specify the patient name.');
      return;
    }
    if (!referringDoctorName.trim()) {
      setValidationError('Please select or specify the referring doctor.');
      return;
    }
    if (!examinationName.trim()) {
      setValidationError('Please select an examination procedure.');
      return;
    }

    const resolvedIndication = clinicalIndication.trim() || currentService?.clinicalIndications[0] || 'Diagnostic protocol evaluation requested';

    if (!preferredDate) {
      setValidationError('Please select a preferred date for the examination.');
      return;
    }

    // Create Order via service
    const newOrder = createOrder({
      patientId: selectedPatientId || `pat-${Date.now()}`,
      patientName,
      patientAge: Number(patientAge),
      patientGender,
      patientPhone,
      patientAbhaId,
      referringDoctorId: selectedDoctorId || `doc-${Date.now()}`,
      referringDoctorName,
      referringDoctorSpecialty,
      modality,
      examinationId,
      examinationName,
      bodyRegion,
      laterality,
      clinicalIndication: resolvedIndication,
      priority,
      preferredDate,
      preferredTime,
      facility,
      equipment,
      preparationNotes,
      contrastRequirement,
      isCritical: priority === 'STAT'
    });

    setCreatedOrderResult(newOrder);
    if (onOrderCreated) {
      onOrderCreated(newOrder);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Title Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-sky-50 text-sky-700 border border-sky-200">
              Interactive CPOE Form
            </span>
            <span className="text-xs text-slate-400">• Non-clinical demonstration environment</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Create Demonstration Imaging Order
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Prescribe diagnostic imaging protocols, assign equipment suites, configure prep alerts, and route to departmental worklist.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('catalog')}
          className="text-xs font-semibold text-sky-600 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-3.5 py-2 rounded-xl transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          Browse Service Catalog
        </button>
      </div>

      {/* Validation Alert */}
      {validationError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Main Order Creation Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Patient & Referring Physician */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs">
              1
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Patient Identification & Referring Physician
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Patient Fast Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-sky-600" />
                Select Existing Patient
              </label>
              <select
                value={selectedPatientId}
                onChange={e => handlePatientSelectChange(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              >
                {INITIAL_PATIENT_USERS.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.age}y, {p.gender}) — {p.phone}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div>
                  <span className="text-[10px] text-slate-400 block">Age</span>
                  <input
                    type="number"
                    value={patientAge}
                    onChange={e => setPatientAge(Number(e.target.value))}
                    className="w-full px-2.5 py-1 text-xs bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Gender</span>
                  <select
                    value={patientGender}
                    onChange={e => setPatientGender(e.target.value as any)}
                    className="w-full px-2 py-1 text-xs bg-slate-50 border border-slate-200 rounded"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">ABHA ID</span>
                  <input
                    type="text"
                    value={patientAbhaId}
                    onChange={e => setPatientAbhaId(e.target.value)}
                    className="w-full px-2.5 py-1 text-xs bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
              </div>
            </div>

            {/* Referring Physician */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5 text-sky-600" />
                Referring Physician
              </label>
              <select
                value={selectedDoctorId}
                onChange={e => handleDoctorSelectChange(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              >
                {INITIAL_DOCTORS.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} — {d.specialty} ({d.hospitalAffiliation})
                  </option>
                ))}
              </select>
              <div className="pt-2 text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center justify-between">
                <span>Specialty: <strong className="text-slate-700">{referringDoctorSpecialty}</strong></span>
                <span className="text-emerald-700 font-semibold">License Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Examination & Modality Details */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs">
              2
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Examination Modality & Protocol Specification
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Imaging Modality */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Imaging Modality *</label>
              <select
                value={modality}
                onChange={e => setModality(e.target.value as ImagingModality)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-semibold text-slate-800"
              >
                {MODALITY_OPTIONS.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Examination Name (Dynamic filtered by modality) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Examination Name *</label>
              <select
                value={examinationId}
                onChange={e => handleExamChange(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium text-slate-800"
              >
                {modalityServices.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} (₹{s.price})
                  </option>
                ))}
              </select>
            </div>

            {/* Body Region */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Body Region / Anatomical Target</label>
              <select
                value={bodyRegion}
                onChange={e => setBodyRegion(e.target.value as BodyRegion)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              >
                <option value="Head & Brain">Head & Brain</option>
                <option value="Chest & Thorax">Chest & Thorax</option>
                <option value="Abdomen & Pelvis">Abdomen & Pelvis</option>
                <option value="Spine & Musculoskeletal">Spine & Musculoskeletal</option>
                <option value="Cardiovascular & Vascular">Cardiovascular & Vascular</option>
                <option value="Breast">Breast</option>
                <option value="Obstetrics & Gynecology">Obstetrics & Gynecology</option>
                <option value="Dental & Maxillofacial">Dental & Maxillofacial</option>
                <option value="Full Body">Full Body</option>
              </select>
            </div>

            {/* Laterality */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Laterality (Where Applicable)</label>
              <select
                value={laterality}
                onChange={e => setLaterality(e.target.value as any)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              >
                <option value="Not Applicable">Not Applicable</option>
                <option value="Left">Left Side Only</option>
                <option value="Right">Right Side Only</option>
                <option value="Bilateral">Bilateral (Both Sides)</option>
              </select>
            </div>

            {/* Contrast Requirement */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Contrast Requirement *</label>
              <select
                value={contrastRequirement}
                onChange={e => setContrastRequirement(e.target.value as any)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-semibold"
              >
                <option value="None">None (Non-Contrast Study)</option>
                <option value="Oral Contrast">Oral Contrast</option>
                <option value="IV Iodinated">IV Iodinated Contrast (CT / Fluoroscopy / IR)</option>
                <option value="IV Gadolinium">IV Gadolinium Contrast (MRI)</option>
                <option value="Oral & IV">Both Oral & IV Contrast</option>
              </select>
            </div>

            {/* Priority (Routine, Urgent, STAT) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Order Priority *</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPriority('Routine')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    priority === 'Routine'
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Routine
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('Urgent')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    priority === 'Urgent'
                      ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                      : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  Urgent (24h)
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('STAT')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    priority === 'STAT'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs animate-pulse'
                      : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  STAT (Immediate)
                </button>
              </div>
            </div>
          </div>

          {/* Clinical Indication */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-bold text-slate-700">
              Clinical Indication & Diagnosis * <span className="text-slate-400 font-normal">(Reason for study, relevant history, specific clinical question)</span>
            </label>
            <textarea
              rows={3}
              value={clinicalIndication}
              onChange={e => setClinicalIndication(e.target.value)}
              placeholder="e.g., Acute onset severe pleuritic chest pain with elevated D-dimer. Rule out pulmonary embolism. GFR 84 mL/min."
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
            {currentService && currentService.clinicalIndications.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[11px] text-slate-400 font-medium">Quick suggestions:</span>
                {currentService.clinicalIndications.slice(0, 3).map((ind, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setClinicalIndication(ind)}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
                  >
                    + {ind}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Section 3: Facility, Scheduling & Preparation */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Facility, Scheduling & Patient Preparation Notes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Preferred Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-600" />
                Preferred Date *
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={e => setPreferredDate(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>

            {/* Preferred Time */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                Preferred Time Slot *
              </label>
              <select
                value={preferredTime}
                onChange={e => setPreferredTime(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              >
                <option value="09:00 AM">09:00 AM</option>
                <option value="09:45 AM">09:45 AM</option>
                <option value="10:30 AM">10:30 AM</option>
                <option value="11:15 AM">11:15 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="01:30 PM">01:30 PM</option>
                <option value="02:30 PM">02:30 PM</option>
                <option value="03:30 PM">03:30 PM</option>
                <option value="04:30 PM">04:30 PM</option>
              </select>
            </div>

            {/* Facility */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-sky-600" />
                Imaging Facility / Center
              </label>
              <select
                value={facility}
                onChange={e => setFacility(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              >
                {FACILITY_OPTIONS.map(fac => (
                  <option key={fac} value={fac}>{fac}</option>
                ))}
              </select>
            </div>

            {/* Equipment Suite */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Assigned Equipment Suite</label>
              <input
                type="text"
                value={equipment}
                onChange={e => setEquipment(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>
          </div>

          {/* Preparation Notes */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
              <span>Preparation Instructions & Patient Advisories</span>
              <span className="text-[11px] text-sky-600 font-normal">Auto-populated from protocol defaults</span>
            </label>
            <textarea
              rows={2}
              value={preparationNotes}
              onChange={e => setPreparationNotes(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
          </div>

          {/* Dynamic Screening & Prep Reminders Banner */}
          {currentService && (
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
                <Info className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Protocol Verification Checklist for {currentService.name}:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-900">
                {currentService.fastingRequired && (
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                    <span>Fasting Required: <strong>{currentService.fastingHours} Hours Nil by Mouth</strong></span>
                  </div>
                )}
                {contrastRequirement !== 'None' && (
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />
                    <span>Contrast: <strong>Check Serum Creatinine & eGFR within 30 days</strong></span>
                  </div>
                )}
                {modality === 'MRI' && (
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0" />
                    <span>MRI Safety: <strong>Screen for pacemakers, metal fragments & implants</strong></span>
                  </div>
                )}
                {modality === 'Mammography' && (
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-600 shrink-0" />
                    <span>Skin Prep: <strong>No deodorants, perfumes or powders on day of scan</strong></span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigateTab('dashboard')}
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Cancel & Return to Dashboard
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-indigo-500 hover:to-sky-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-sky-500/20 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Generate & Submit Demonstration Order</span>
          </button>
        </div>
      </form>

      {/* Success Modal */}
      {createdOrderResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden p-6 space-y-5 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Order Generated Successfully
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">
                Imaging Order #{createdOrderResult.id}
              </h3>
              <p className="text-xs text-slate-500">
                Fictional demonstration imaging order has been registered and synced with department worklists and scheduler.
              </p>
            </div>

            {/* Summary Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Patient:</span>
                <span className="font-bold text-slate-800">{createdOrderResult.patientName} ({createdOrderResult.patientAge}y)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Examination:</span>
                <span className="font-bold text-slate-800">{createdOrderResult.examinationName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Modality:</span>
                <ModalityBadge modality={createdOrderResult.modality} />
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Priority:</span>
                <PriorityBadge priority={createdOrderResult.priority} />
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Schedule:</span>
                <span className="font-bold text-slate-800">{createdOrderResult.preferredDate} at {createdOrderResult.preferredTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Facility:</span>
                <span className="font-medium text-slate-700">{createdOrderResult.facility}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCreatedOrderResult(null);
                  setClinicalIndication('');
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Create Another Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreatedOrderResult(null);
                  onNavigateTab('schedule');
                }}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <span>View in Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
