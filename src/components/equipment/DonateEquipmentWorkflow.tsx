import React, { useState } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import {
  EquipmentCategory,
  EquipmentCondition,
  EquipmentType
} from '../../types/equipment';
import {
  Heart,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Upload,
  Calendar,
  MapPin,
  Sparkles,
  FileCheck,
  FileText,
  Package
} from 'lucide-react';

interface DonateEquipmentWorkflowProps {
  onNavigateTab: (tab: any) => void;
}

export const DonateEquipmentWorkflow: React.FC<DonateEquipmentWorkflowProps> = ({ onNavigateTab }) => {
  const { currentUser, createDonation } = useEquipmentHub();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Equipment Info
    name: 'Philips EverFlo Oxygen Concentrator 5L',
    category: 'Respiratory Care' as EquipmentCategory,
    brand: 'Philips Respironics',
    model: 'EverFlo 1020005',
    quantity: 1,
    description: 'Home oxygen concentrator delivering up to 5 LPM continuous oxygen. Well maintained with low operating hours.',
    condition: 'Excellent' as EquipmentCondition,
    yearPurchased: '2023',
    serialNumber: 'SN-EVR-892147',
    accessories: 'Oxygen tubing, 2 unused nasal cannulas, humidifier bottle, power cable',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
    ownershipConfirmed: true,

    // Step 2: Safety & Maintenance
    knownDefects: 'None. Clean intake filter and pristine casing.',
    lastServiceDate: '2026-06-15',
    isFunctional: true,
    calibrationStatus: 'Calibrated within past 6 months',
    manualsIncluded: true,
    professionalAssessmentNeeded: false,
    specialHandling: 'Keep upright during transport. Do not tilt.',

    // Step 3: Collection Details
    city: currentUser.city || 'Bangalore',
    area: 'Indiranagar 2nd Stage',
    collectionMethod: 'Free Hub Courier Pickup' as 'Free Hub Courier Pickup' | 'Donor Drop-off at Hub Depot',
    availableDates: 'Monday to Friday, 10:00 AM - 4:00 PM',
    packagingRequirements: 'Original protective cardboard carton available',
    donorNotes: 'Equipment was sanitized with hospital-grade disinfectant.'
  });

  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Equipment name is required';
    if (!formData.brand.trim()) errors.brand = 'Brand name is required';
    if (formData.quantity < 1) errors.quantity = 'Quantity must be at least 1';
    if (!formData.description.trim()) errors.description = 'Please describe the equipment';
    if (!formData.ownershipConfirmed) errors.ownershipConfirmed = 'You must confirm ownership/authorization';
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    const errors: Record<string, string> = {};
    if (!formData.isFunctional) {
      errors.isFunctional = 'Non-functional items must be marked for repair parts in notes';
    }
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep3 = () => {
    const errors: Record<string, string> = {};
    if (!formData.area.trim()) errors.area = 'Pickup area is required';
    if (!formData.availableDates.trim()) errors.availableDates = 'Availability date/time is required';
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) setCurrentStep(2);
    else if (currentStep === 2 && validateStep2()) setCurrentStep(3);
    else if (currentStep === 3 && validateStep3()) setCurrentStep(4);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const donation = createDonation({
      donorId: currentUser.id,
      donorName: currentUser.name,
      donorType: currentUser.accountType,
      donorContact: currentUser.phone,
      equipmentName: formData.name,
      category: formData.category,
      brand: formData.brand,
      model: formData.model,
      quantity: formData.quantity,
      description: formData.description,
      condition: formData.condition,
      imageUrl: formData.imageUrl,
      serialNumber: formData.serialNumber,
      accessories: formData.accessories,
      knownDefects: formData.knownDefects,
      lastServiceDate: formData.lastServiceDate,
      isFunctional: formData.isFunctional,
      city: formData.city,
      area: formData.area,
      collectionMethod: formData.collectionMethod,
      availableDates: formData.availableDates,
      donorNotes: formData.donorNotes
    });

    setSubmittedReference(donation.referenceNumber || donation.id);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Wizard Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold mb-1">
          <Heart className="w-4 h-4 text-emerald-300" />
          <span>Philanthropic & Institutional Contribution</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black">Donate Medical Equipment</h1>
        <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-xl">
          Contribute certified or gently-used medical devices to patients in need and underfunded healthcare centers.
        </p>

        {/* Step Indicator */}
        <div className="grid grid-cols-4 gap-2 mt-6 pt-5 border-t border-white/20">
          {[
            { num: 1, title: 'Item Info' },
            { num: 2, title: 'Safety & QA' },
            { num: 3, title: 'Collection' },
            { num: 4, title: 'Review' }
          ].map((s) => (
            <div key={s.num} className="text-center">
              <div
                className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center text-xs font-bold transition-all mb-1 ${
                  currentStep === s.num
                    ? 'bg-white text-emerald-800 shadow-md scale-110'
                    : currentStep > s.num
                    ? 'bg-emerald-400 text-white'
                    : 'bg-white/20 text-emerald-200'
                }`}
              >
                {currentStep > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
              </div>
              <div className="text-[11px] font-bold text-white truncate">{s.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Submission Success View */}
      {submittedReference ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-lg space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              Status: Pending Safety Review
            </span>
            <h2 className="text-xl font-black text-slate-900">Donation Successfully Submitted!</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Thank you for supporting community healthcare. Your submission has been registered with reference code:
            </p>
            <div className="inline-block p-3 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-base font-black text-slate-900 tracking-wider">
              {submittedReference}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100 text-xs text-sky-900 max-w-md mx-auto text-left space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Next Steps in the Hub:</span>
            </div>
            <p className="text-[11px] text-sky-800">
              1. A Hub biomedical technician will review specifications and verify calibration.
            </p>
            <p className="text-[11px] text-sky-800">
              2. Once approved, the item will be listed in the public catalog and matched to waiting recipients.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <button
              id="view-my-donations-btn"
              onClick={() => onNavigateTab('my-donations')}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              Track in My Donations
            </button>
            <button
              onClick={() => {
                setSubmittedReference(null);
                setCurrentStep(1);
              }}
              className="px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
            >
              Donate Another Item
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          
          {/* STEP 1: Equipment Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base font-black text-slate-900">Step 1: Equipment Information</h2>
                <p className="text-xs text-slate-500">Provide accurate brand and model details for verification</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Equipment Name *</label>
                <input
                  id="donation-name-input"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Heavy-Duty Manual Wheelchair"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {stepErrors.name && <p className="text-[11px] text-rose-600 mt-1">{stepErrors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Equipment Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as EquipmentCategory })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Mobility and Daily Living">Mobility and Daily Living</option>
                    <option value="Monitoring and Diagnostics">Monitoring and Diagnostics</option>
                    <option value="Respiratory Care">Respiratory Care</option>
                    <option value="Hospital and Clinical Equipment">Hospital and Clinical Equipment</option>
                    <option value="Rehabilitation">Rehabilitation</option>
                    <option value="Other Equipment">Other Equipment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quantity Offered *</label>
                  <input
                    type="number"
                    min={1}
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Brand / Manufacturer *</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g., Philips, Karma, Omron"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  {stepErrors.brand && <p className="text-[11px] text-rose-600 mt-1">{stepErrors.brand}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Model Number / Variant</label>
                  <input
                    type="text"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    placeholder="e.g., Ergo Lite KM-2501"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Condition *</label>
                  <select
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value as EquipmentCondition })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="New">Brand New / Unused</option>
                    <option value="Excellent">Excellent / Mint</option>
                    <option value="Good">Good Working Order</option>
                    <option value="Fair">Fair / Noticeable Wear</option>
                    <option value="Requires Inspection">Requires Inspection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Year Purchased</label>
                  <input
                    type="text"
                    value={formData.yearPurchased}
                    onChange={(e) => setFormData({ ...formData, yearPurchased: e.target.value })}
                    placeholder="e.g., 2023"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Serial Number (Optional)</label>
                  <input
                    type="text"
                    value={formData.serialNumber}
                    onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                    placeholder="SN-XXXX-XXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Equipment Description *</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe dimensions, specifications, features, and past usage..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {stepErrors.description && <p className="text-[11px] text-rose-600 mt-1">{stepErrors.description}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Included Accessories</label>
                <input
                  type="text"
                  value={formData.accessories}
                  onChange={(e) => setFormData({ ...formData, accessories: e.target.value })}
                  placeholder="e.g., Power cables, battery pack, filters, manuals..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-700 select-none">
                  <input
                    type="checkbox"
                    checked={formData.ownershipConfirmed}
                    onChange={(e) => setFormData({ ...formData, ownershipConfirmed: e.target.checked })}
                    className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>
                    I confirm that I am the legal owner or authorized institutional representative offering this equipment for charitable healthcare redistribution.
                  </span>
                </label>
                {stepErrors.ownershipConfirmed && <p className="text-[11px] text-rose-600 mt-1">{stepErrors.ownershipConfirmed}</p>}
              </div>
            </div>
          )}

          {/* STEP 2: Safety & Maintenance Information */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base font-black text-slate-900">Step 2: Safety & Maintenance Record</h2>
                <p className="text-xs text-slate-500">
                  Ensuring high standards of patient safety and clinical compliance
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Clinical Safety & Inspection Disclaimer</span>
                </div>
                <p className="text-[11px] text-amber-800">
                  Acceptance and distribution depend on biomedical inspection, maintenance history, and sanitization protocols. Donated equipment is never distributed without safety sign-off.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Last Maintenance / Service Date</label>
                  <input
                    type="date"
                    value={formData.lastServiceDate}
                    onChange={(e) => setFormData({ ...formData, lastServiceDate: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Calibration Status</label>
                  <input
                    type="text"
                    value={formData.calibrationStatus}
                    onChange={(e) => setFormData({ ...formData, calibrationStatus: e.target.value })}
                    placeholder="e.g., Factory calibrated, certified valid"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Known Defects, Cosmetic Wear, or Damage</label>
                <textarea
                  rows={2}
                  value={formData.knownDefects}
                  onChange={(e) => setFormData({ ...formData, knownDefects: e.target.value })}
                  placeholder="State any minor scratches, battery health degradation, or missing small parts..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Special Handling or Transport Requirements</label>
                <input
                  type="text"
                  value={formData.specialHandling}
                  onChange={(e) => setFormData({ ...formData, specialHandling: e.target.value })}
                  placeholder="e.g., Must remain upright, temperature sensitive, fragile glassware..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.isFunctional}
                    onChange={(e) => setFormData({ ...formData, isFunctional: e.target.checked })}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Device is fully functional and powers on properly</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.manualsIncluded}
                    onChange={(e) => setFormData({ ...formData, manualsIncluded: e.target.checked })}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>User manuals, quick-start guides, or digital PDFs available</span>
                </label>
              </div>
            </div>
          )}

          {/* STEP 3: Collection Details */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base font-black text-slate-900">Step 3: Handover & Collection Logistics</h2>
                <p className="text-xs text-slate-500">
                  Coordinate pickup with the Hub's medical transport team or depot drop-off
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Neighborhood / Area *</label>
                  <input
                    type="text"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    placeholder="e.g., Koramangala 4th Block"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900"
                  />
                  {stepErrors.area && <p className="text-[11px] text-rose-600 mt-1">{stepErrors.area}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Collection Preference *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`p-3.5 rounded-2xl border text-xs cursor-pointer flex items-center gap-3 transition-all ${
                      formData.collectionMethod === 'Free Hub Courier Pickup'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collectionMethod"
                      checked={formData.collectionMethod === 'Free Hub Courier Pickup'}
                      onChange={() => setFormData({ ...formData, collectionMethod: 'Free Hub Courier Pickup' })}
                      className="text-emerald-600"
                    />
                    <div>
                      <div className="font-bold">Free Hub Courier Pickup</div>
                      <div className="text-[10px] text-slate-500 font-normal">Our team visits your address to pack & transport</div>
                    </div>
                  </label>

                  <label
                    className={`p-3.5 rounded-2xl border text-xs cursor-pointer flex items-center gap-3 transition-all ${
                      formData.collectionMethod === 'Donor Drop-off at Hub Depot'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collectionMethod"
                      checked={formData.collectionMethod === 'Donor Drop-off at Hub Depot'}
                      onChange={() => setFormData({ ...formData, collectionMethod: 'Donor Drop-off at Hub Depot' })}
                      className="text-emerald-600"
                    />
                    <div>
                      <div className="font-bold">Donor Drop-off at Hub Depot</div>
                      <div className="text-[10px] text-slate-500 font-normal">Deliver directly to Victoria Hospital Hub</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Availability Dates / Hours *</label>
                <input
                  type="text"
                  value={formData.availableDates}
                  onChange={(e) => setFormData({ ...formData, availableDates: e.target.value })}
                  placeholder="e.g., Weekdays between 10am and 4pm"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900"
                />
                {stepErrors.availableDates && <p className="text-[11px] text-rose-600 mt-1">{stepErrors.availableDates}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Additional Notes for Logistics Team</label>
                <textarea
                  rows={2}
                  value={formData.donorNotes}
                  onChange={(e) => setFormData({ ...formData, donorNotes: e.target.value })}
                  placeholder="Elevator access, gate codes, contact preference..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Review and Submit */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base font-black text-slate-900">Step 4: Review & Final Confirmation</h2>
                <p className="text-xs text-slate-500">Verify your equipment details before submitting for safety review</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Item Summary</span>
                    <h3 className="font-bold text-slate-900 text-sm">{formData.name}</h3>
                    <p className="text-slate-500 text-[11px]">Category: {formData.category} • Brand: {formData.brand} {formData.model}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                    Qty: {formData.quantity}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <span className="text-slate-400 block">Condition:</span>
                    <strong className="text-slate-800">{formData.condition}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Functional Status:</span>
                    <strong className="text-emerald-700">{formData.isFunctional ? 'Fully Functional' : 'Non-functional'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Collection:</span>
                    <strong className="text-slate-800">{formData.collectionMethod}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Area:</span>
                    <strong className="text-slate-800">{formData.area}, {formData.city}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600">
                  <span className="text-slate-400 block">Included Accessories:</span>
                  <span>{formData.accessories || 'None specified'}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100 text-xs text-emerald-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>
                  By submitting, this item enters the Hub's biomedical inspection queue. An administrator will review and publish it to the catalog.
                </span>
              </div>
            </div>
          )}

          {/* Navigation & Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((currentStep - 1) as any)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigateTab('catalog')}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            )}

            {currentStep < 4 ? (
              <button
                id="wizard-next-btn"
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="submit-donation-btn"
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Equipment Donation</span>
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};
