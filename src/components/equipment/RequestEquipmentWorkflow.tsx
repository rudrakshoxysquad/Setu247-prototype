import React, { useState, useMemo } from 'react';
import { useEquipmentHub } from '../../hooks/useEquipmentHub';
import { EquipmentCategory, EquipmentItem } from '../../types/equipment';
import {
  FileText,
  Heart,
  CheckCircle2,
  AlertCircle,
  PackageCheck,
  Calendar,
  MapPin,
  Building2,
  Users,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  HelpCircle
} from 'lucide-react';

interface RequestEquipmentWorkflowProps {
  onNavigateTab: (tab: any) => void;
  onSelectItemForDetails: (item: EquipmentItem) => void;
}

export const RequestEquipmentWorkflow: React.FC<RequestEquipmentWorkflowProps> = ({
  onNavigateTab,
  onSelectItemForDetails
}) => {
  const { currentUser, equipment, createRequest } = useEquipmentHub();
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    requesterName: currentUser.name,
    organizationName: currentUser.organizationName || '',
    requesterType: (currentUser.role === 'hospital' ? 'Hospital' : currentUser.role === 'ngo' ? 'Healthcare NGO' : 'Individual Caregiver') as any,
    category: 'Respiratory Care' as EquipmentCategory,
    equipmentNameOrSpec: 'Portable Oxygen Concentrator or 5L Unit',
    quantity: 1,
    purpose: 'Elderly patient with COPD requiring ongoing supplemental oxygen post-discharge.',
    intendedSetting: 'Home Care' as 'Home Care' | 'Clinic' | 'Hospital' | 'Rehabilitation' | 'Community Care',
    requiredByDate: '2026-10-30',
    preferredLocation: `${currentUser.city || 'Bangalore'}, Karnataka`,
    deliveryPreference: 'Organization Delivery' as 'Organization Delivery' | 'Self-Pickup',
    budgetRange: 'Charity / Free Allocation',
    additionalRequirements: 'Requires adult nasal cannula and low operating noise if possible.',
    contactPreference: 'Phone' as 'Phone' | 'Email' | 'WhatsApp'
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Check live available catalog matches
  const availableMatches = useMemo(() => {
    return equipment.filter(e =>
      e.quantityAvailable > 0 &&
      (e.category === formData.category ||
       e.name.toLowerCase().includes(formData.equipmentNameOrSpec.toLowerCase().slice(0, 5)))
    ).slice(0, 2);
  }, [equipment, formData.category, formData.equipmentNameOrSpec]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.requesterName.trim()) errors.requesterName = 'Requester name is required';
    if (!formData.equipmentNameOrSpec.trim()) errors.equipmentNameOrSpec = 'Equipment specification is required';
    if (formData.quantity < 1) errors.quantity = 'Quantity must be at least 1';
    if (!formData.purpose.trim()) errors.purpose = 'Purpose of request is required';
    if (!formData.requiredByDate) errors.requiredByDate = 'Required-by date is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const newRequest = createRequest({
      requesterId: currentUser.id,
      requesterName: formData.requesterName,
      requesterType: formData.requesterType,
      organizationName: formData.organizationName || undefined,
      category: formData.category,
      equipmentName: formData.equipmentNameOrSpec,
      equipmentNameOrSpec: formData.equipmentNameOrSpec,
      quantityRequired: formData.quantity,
      purpose: formData.purpose,
      intendedSetting: formData.intendedSetting,
      requiredByDate: formData.requiredByDate,
      preferredLocation: formData.preferredLocation,
      deliveryPreference: formData.deliveryPreference,
      pickupDeliveryPreference: formData.deliveryPreference,
      budgetRange: formData.budgetRange,
      additionalRequirements: formData.additionalRequirements,
      contactPreference: formData.contactPreference
    });

    setSubmittedReference(newRequest.referenceNumber || newRequest.id);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-2 text-sky-200 text-xs font-semibold mb-1">
          <Heart className="w-4 h-4 text-sky-300" />
          <span>Equitable Healthcare Access</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black">Request Medical Equipment</h1>
        <p className="text-xs sm:text-sm text-sky-100/90 mt-1 max-w-xl">
          Submit a request on behalf of a patient, hospital, or community clinic. Our Hub coordinators match requests against vetted inventory.
        </p>
      </div>

      {/* Confirmation View */}
      {submittedReference ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-lg space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
              Status: Submitted & Pending Review
            </span>
            <h2 className="text-xl font-black text-slate-900">Equipment Request Registered!</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Your request has been logged in the resource hub with reference number:
            </p>
            <div className="inline-block p-3 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-base font-black text-slate-900 tracking-wider">
              {submittedReference}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 max-w-md mx-auto text-left space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Matching & Handover Journey:</span>
            </div>
            <p className="text-[11px]">
              1. An administrator matches your request with available inspected inventory.
            </p>
            <p className="text-[11px]">
              2. You will receive a notification to review and accept the proposed equipment match.
            </p>
            <p className="text-[11px]">
              3. Logistics coordination arranges pickup or direct delivery.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <button
              id="view-my-requests-btn"
              onClick={() => onNavigateTab('my-requests')}
              className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              Track in My Requests
            </button>
            <button
              onClick={() => {
                setSubmittedReference(null);
              }}
              className="px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          
          {/* Section 1: Requester Details */}
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-2">
              <h2 className="text-base font-black text-slate-900">Requester Identification</h2>
              <p className="text-xs text-slate-500">Contact information for coordination and delivery</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Requester Full Name *</label>
                <input
                  id="request-name-input"
                  type="text"
                  value={formData.requesterName}
                  onChange={(e) => setFormData({ ...formData, requesterName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                {formErrors.requesterName && <p className="text-[11px] text-rose-600 mt-1">{formErrors.requesterName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Requester Category *</label>
                <select
                  value={formData.requesterType}
                  onChange={(e) => setFormData({ ...formData, requesterType: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Individual Patient">Individual Patient</option>
                  <option value="Individual Caregiver">Individual Caregiver / Family</option>
                  <option value="Hospital">Hospital or Clinical Ward</option>
                  <option value="Healthcare NGO">Healthcare NGO / Trust</option>
                  <option value="Community Clinic">Community Clinic</option>
                </select>
              </div>
            </div>

            {(formData.requesterType === 'Hospital' || formData.requesterType === 'Healthcare NGO' || formData.requesterType === 'Community Clinic') && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Organization / Clinic Name</label>
                <input
                  type="text"
                  value={formData.organizationName}
                  onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                  placeholder="e.g., St. Jude Community Health Trust"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            )}
          </div>

          {/* Section 2: Equipment Requirements */}
          <div className="space-y-4 pt-2">
            <div className="border-b border-slate-100 pb-2">
              <h2 className="text-base font-black text-slate-900">Equipment Specifications</h2>
              <p className="text-xs text-slate-500">What medical equipment is required?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Equipment Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as EquipmentCategory })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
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
                <label className="block text-xs font-bold text-slate-700 mb-1">Quantity Required *</label>
                <input
                  type="number"
                  min={1}
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Equipment Name / Specification *</label>
              <input
                id="request-spec-input"
                type="text"
                value={formData.equipmentNameOrSpec}
                onChange={(e) => setFormData({ ...formData, equipmentNameOrSpec: e.target.value })}
                placeholder="e.g., 5-10 LPM Oxygen Concentrator or Electric Hospital Bed"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {formErrors.equipmentNameOrSpec && <p className="text-[11px] text-rose-600 mt-1">{formErrors.equipmentNameOrSpec}</p>}
            </div>

            {/* Instant Catalog Match Preview Banner if items match */}
            {availableMatches.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-50/90 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between text-xs text-emerald-950 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Instant Match Found in Hub Catalog ({availableMatches.length})</span>
                  </span>
                  <span className="text-[11px] font-normal text-emerald-700">Available right now</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {availableMatches.map((m) => (
                    <div key={m.id} className="p-2.5 rounded-xl bg-white border border-emerald-100 flex items-center justify-between text-xs">
                      <div className="min-w-0 pr-2">
                        <div className="font-bold text-slate-900 truncate">{m.name}</div>
                        <div className="text-[10px] text-slate-500">{m.quantityAvailable} units in stock • {m.condition}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectItemForDetails(m)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 cursor-pointer flex-shrink-0"
                      >
                        Reserve
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Intended Setting *</label>
                <select
                  value={formData.intendedSetting}
                  onChange={(e) => setFormData({ ...formData, intendedSetting: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Home Care">Home Care (Post-discharge / Palliative)</option>
                  <option value="Clinic">Outpatient Clinic</option>
                  <option value="Hospital">Hospital Ward / ICU</option>
                  <option value="Rehabilitation">Rehabilitation Center</option>
                  <option value="Community Care">Community Health Camp</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Required By Date *</label>
                <input
                  type="date"
                  value={formData.requiredByDate}
                  onChange={(e) => setFormData({ ...formData, requiredByDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Purpose of Request *</label>
              <textarea
                rows={2}
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                placeholder="State the general clinical need (e.g. post-operative mobility, palliative respiratory support). Do not submit confidential diagnoses."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {formErrors.purpose && <p className="text-[11px] text-rose-600 mt-1">{formErrors.purpose}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Location</label>
                <input
                  type="text"
                  value={formData.preferredLocation}
                  onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Preference</label>
                <select
                  value={formData.deliveryPreference}
                  onChange={(e) => setFormData({ ...formData, deliveryPreference: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900"
                >
                  <option value="Organization Delivery">Organization Handover / Hub Courier</option>
                  <option value="Self-Pickup">Self-Pickup at Nearest Hub Depot</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Additional Requirements / Notes</label>
              <input
                type="text"
                value={formData.additionalRequirements}
                onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                placeholder="e.g., Pediatric sizing, battery backup requirement, language preference..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900"
              />
            </div>
          </div>

          {/* Privacy Note */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <strong>Privacy & Patient Confidentiality:</strong>
            <p>
              Only essential technical and logistics criteria are collected. Patient identities are strictly protected under clinical privacy standards.
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigateTab('catalog')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              id="submit-request-btn"
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Submit Equipment Request</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
