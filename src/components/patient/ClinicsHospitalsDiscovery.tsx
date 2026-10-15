import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Building2, 
  ArrowLeft, 
  Star, 
  MapPin, 
  Phone, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  Plus, 
  X, 
  ThumbsUp, 
  ChevronRight, 
  Clock, 
  Bed, 
  Siren, 
  CreditCard,
  MessageSquare,
  Sparkles,
  Stethoscope,
  Filter
} from 'lucide-react';
import { HospitalFacility, ReviewItem } from '../../types';

export const ClinicsHospitalsDiscovery: React.FC = () => {
  const { 
    setPatientScreen, 
    hospitals, 
    reviews, 
    addReview, 
    upvoteReview,
    setSelectedDoctorId,
    doctors,
    patientAuth
  } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'top' | 'cashless' | 'emergency'>('all');
  const [activeHospitalReviews, setActiveHospitalReviews] = useState<HospitalFacility | null>(null);
  
  // Write Hospital Review Modal
  const [showReviewModal, setShowReviewModal] = useState<HospitalFacility | null>(null);
  const [ratingScore, setRatingScore] = useState<number>(5);
  const [reviewDept, setReviewDept] = useState<string>('Emergency / Inpatient');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Fast Cashless TPA', 'Clean Facilities']);
  const [reviewerName, setReviewerName] = useState(patientAuth.user?.name || 'Arjun Sharma');

  const availableTags = [
    'Fast Cashless TPA',
    'Clean Private Rooms',
    'Excellent Nursing',
    'Minimal ER Wait',
    'Modern ICU Equipment',
    'Transparent Billing',
    'Polite Reception Desk',
    'Empathetic Doctors'
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const filteredHospitals = hospitals.filter(hosp => {
    const matchesSearch = hosp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.departments.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;
    if (selectedFilter === 'top') return hosp.rating >= 4.85;
    if (selectedFilter === 'cashless') return hosp.cashlessTPA;
    if (selectedFilter === 'emergency') return hosp.emergencyOpen24x7;
    return true;
  });

  const handleOpenWriteReview = (hosp: HospitalFacility, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setShowReviewModal(hosp);
    setRatingScore(5);
    setReviewComment('');
    setSelectedTags(['Fast Cashless TPA', 'Clean Facilities']);
  };

  const handleSubmitHospitalReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showReviewModal) return;

    addReview({
      targetId: showReviewModal.id,
      targetType: 'hospital',
      targetName: showReviewModal.name,
      patientName: reviewerName.trim() || patientAuth.user?.name || 'Arjun Sharma',
      rating: ratingScore,
      consultationType: reviewDept,
      comment: reviewComment.trim() || `Excellent clinical care and seamless administration at ${showReviewModal.name}. Highly recommend for patient safety and transparent billing.`,
      tags: selectedTags,
      isVerifiedPatient: true
    });

    setShowReviewModal(null);
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            id="btn-back-from-clinics"
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <Building2 className="w-5 h-5 text-cyan-600" />
              <h2 className="text-base font-bold text-slate-900">
                Hospitals & Clinics Directory
              </h2>
            </div>
            <p className="text-[11px] text-slate-500">Verified Healthcare Facilities & Patient Reviews</p>
          </div>
        </div>

        <button
          onClick={() => setPatientScreen('doctors')}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold hover:bg-cyan-100 transition-colors"
        >
          <Stethoscope className="w-3.5 h-3.5 text-cyan-600" />
          <span>Specialists</span>
        </button>
      </div>

      {/* Hero Overview Card */}
      <div className="bg-gradient-to-br from-cyan-600 via-teal-700 to-sky-800 text-white rounded-3xl p-5 shadow-elevated relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm">
              NABH & JCI Certified Network
            </span>
            <ShieldCheck className="w-5 h-5 text-cyan-200" />
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white">
              Transparent Reviews for Top Hospitals & Clinics
            </h3>
            <p className="text-xs text-cyan-100 mt-0.5">
              Browse authentic patient feedback, check emergency readiness, and submit your own hospital review.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-1 text-xs">
            <span className="bg-white/10 px-2.5 py-1 rounded-xl border border-white/15">
              ⭐ 4.8+ Average Facility Rating
            </span>
            <span className="bg-white/10 px-2.5 py-1 rounded-xl border border-white/15">
              ✓ 100% Cashless TPA Desks
            </span>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by hospital name, location, or department..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 shadow-xs"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        {[
          { id: 'all', label: 'All Hospitals' },
          { id: 'top', label: '⭐ Top Rated (4.85+)' },
          { id: 'cashless', label: '✓ Cashless TPA Desks' },
          { id: 'emergency', label: '🚨 24/7 Emergency Care' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id as any)}
            className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              selectedFilter === tab.id
                ? 'bg-cyan-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Hospital Cards List */}
      <div className="space-y-4">
        {filteredHospitals.map((hosp) => {
          const hospReviews = reviews.filter(r => r.targetId === hosp.id);
          const isReviewsOpen = activeHospitalReviews?.id === hosp.id;

          return (
            <div
              key={hosp.id}
              className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card hover:border-cyan-300 transition-all space-y-3"
            >
              {/* Top Hospital Info */}
              <div className="flex flex-col sm:flex-row gap-3.5">
                <div className="w-full sm:w-28 h-28 rounded-2xl bg-slate-100 overflow-hidden relative flex-shrink-0">
                  <img 
                    src={hosp.image} 
                    alt={hosp.name} 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1.5 left-1.5 text-[9px] font-bold bg-white/95 text-slate-800 px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span>{hosp.rating}</span>
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                        {hosp.accreditation}
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {hosp.distanceKm} km away
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 mt-1">
                      {hosp.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {hosp.address}
                    </p>

                    {/* Departments list */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {hosp.departments.slice(0, 4).map((dept, dIdx) => (
                        <span key={dIdx} className="text-[10px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg">
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights row */}
                  <div className="flex items-center gap-3 pt-2 text-[11px] text-slate-600">
                    <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Cashless TPA Desk
                    </span>
                    <span className="flex items-center gap-1 text-rose-700 font-semibold">
                      <Siren className="w-3.5 h-3.5 text-rose-600" />
                      24/7 ER Ready
                    </span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <Bed className="w-3.5 h-3.5 text-slate-400" />
                      {hosp.bedCount} Beds
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Bar: View Reviews & Write Review */}
              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  id={`btn-view-reviews-${hosp.id}`}
                  onClick={() => setActiveHospitalReviews(isReviewsOpen ? null : hosp)}
                  className="flex items-center gap-1.5 text-xs font-bold text-cyan-700 hover:text-cyan-800 py-1.5 px-3 rounded-xl bg-cyan-50/70 hover:bg-cyan-100/70 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>
                    {isReviewsOpen ? 'Hide Reviews' : `Patient Reviews (${hospReviews.length})`}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isReviewsOpen ? 'rotate-90' : ''}`} />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${hosp.phone}`}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    title="Call Hospital Desk"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>

                  <button
                    id={`btn-write-review-${hosp.id}`}
                    onClick={(e) => handleOpenWriteReview(hosp, e)}
                    className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Write Review</span>
                  </button>
                </div>
              </div>

              {/* Collapsible Reviews List for this Hospital */}
              {isReviewsOpen && (
                <div className="pt-3 border-t border-slate-100 space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Verified Patient Feedback for {hosp.name}
                    </span>
                    <button
                      onClick={(e) => handleOpenWriteReview(hosp, e)}
                      className="text-xs font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Your Review</span>
                    </button>
                  </div>

                  {hospReviews.length === 0 ? (
                    <div className="p-4 rounded-2xl bg-slate-50 text-center text-xs text-slate-500">
                      No reviews written yet. Be the first patient to review this hospital!
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {hospReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs space-y-2"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900">{rev.patientName}</span>
                                {rev.isVerifiedPatient && (
                                  <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                                    Verified Patient
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400">
                                {rev.consultationType} • {rev.date}
                              </span>
                            </div>

                            <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200 text-[11px] font-bold text-amber-800">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                              <span>{rev.rating}.0</span>
                            </div>
                          </div>

                          <p className="text-slate-700 text-xs leading-relaxed">
                            "{rev.comment}"
                          </p>

                          {/* Tags and Upvote */}
                          <div className="flex items-center justify-between pt-1">
                            <div className="flex flex-wrap gap-1">
                              {rev.tags.map((tag, tIdx) => (
                                <span key={tIdx} className="text-[9px] font-medium text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                                  ✓ {tag}
                                </span>
                              ))}
                            </div>

                            <button
                              onClick={() => upvoteReview(rev.id)}
                              className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-cyan-700 bg-white px-2 py-1 rounded-lg border border-slate-200 transition-colors"
                            >
                              <ThumbsUp className="w-3 h-3" />
                              <span>Helpful ({rev.helpfulCount})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ============================================================ */}
      {/* MODAL: WRITE HOSPITAL REVIEW */}
      {/* ============================================================ */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h3 className="text-sm font-bold text-slate-900">Write Hospital Review</h3>
              </div>
              <button 
                onClick={() => setShowReviewModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-900">{showReviewModal.name}</p>
              <p className="text-[11px] text-slate-500">{showReviewModal.location}</p>
            </div>

            <form onSubmit={handleSubmitHospitalReview} className="space-y-3.5 text-xs">
              
              {/* Star Rating Picker */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Overall Facility & Medical Rating
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-2xl border border-slate-200">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRatingScore(star)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-6 h-6 ${
                            star <= ratingScore 
                              ? 'text-amber-400 fill-amber-400' 
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    {ratingScore === 5 && '⭐⭐⭐⭐⭐ Exceptional (5.0)'}
                    {ratingScore === 4 && '⭐⭐⭐⭐ Very Good (4.0)'}
                    {ratingScore === 3 && '⭐⭐⭐ Average (3.0)'}
                    {ratingScore === 2 && '⭐⭐ Below Expectations (2.0)'}
                    {ratingScore === 1 && '⭐ Poor (1.0)'}
                  </span>
                </div>
              </div>

              {/* Department */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Department Visited
                </label>
                <select
                  value={reviewDept}
                  onChange={(e) => setReviewDept(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:outline-none"
                >
                  <option value="Emergency / Inpatient">Emergency / Inpatient Hospitalization</option>
                  <option value="Daycare Surgery & Cath Lab">Daycare Surgery & Cath Lab</option>
                  <option value="Cardiology OPD">Cardiology & Heart Care</option>
                  <option value="Pediatrics & NICU">Pediatrics & Neonatal Care</option>
                  <option value="Diagnostics & MRI / CT">Diagnostics & MRI / CT Scan</option>
                  <option value="Cashless TPA Desk">Cashless Insurance Desk</option>
                </select>
              </div>

              {/* Tags Multi-select */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">
                  Highlight Key Aspects (Click to select)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {availableTags.map((tag) => (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-cyan-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {selectedTags.includes(tag) ? '✓ ' : '+ '}
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment text */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Your Detailed Patient Review
                </label>
                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details about nursing care, doctor availability, room hygiene, cashless approval speed, or billing transparency..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                />
              </div>

              {/* Reviewer Name */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Posting As
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="flex-1 p-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800"
                  />
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 whitespace-nowrap">
                    Verified ABHA
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Submit Verified Hospital Review
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
