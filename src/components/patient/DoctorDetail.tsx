import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  Globe, 
  Award, 
  Video, 
  Building2, 
  MessageSquare,
  CheckCircle2,
  Plus,
  ThumbsUp,
  X
} from 'lucide-react';
import { BookingModal } from './BookingModal';

export const DoctorDetail: React.FC = () => {
  const { doctors, selectedDoctorId, setPatientScreen, reviews, addReview, upvoteReview, patientAuth } = usePlatform();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedSlotType, setSelectedSlotType] = useState<'video' | 'in-clinic'>('video');

  // Reviews State
  const [showWriteReviewModal, setShowWriteReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [consultMode, setConsultMode] = useState<string>('Video Teleconsultation');
  const [reviewText, setReviewText] = useState<string>('');
  const [selectedDoctorTags, setSelectedDoctorTags] = useState<string[]>(['Patient & Empathetic', 'Accurate Diagnosis']);
  const [patientAuthor, setPatientAuthor] = useState<string>(patientAuth.user?.name || 'Arjun Sharma');

  const doctor = doctors.find((d) => d.id === selectedDoctorId) || doctors[0];
  const doctorReviews = reviews.filter((r) => r.targetId === doctor.id);

  const handleDoctorReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReview({
      targetId: doctor.id,
      targetType: 'doctor',
      targetName: doctor.name,
      patientName: patientAuthor.trim() || patientAuth.user?.name || 'Arjun Sharma',
      rating: reviewRating,
      consultationType: consultMode,
      comment: reviewText.trim() || 'Extremely thorough consultation and accurate clinical guidance. Highly recommend!',
      tags: selectedDoctorTags,
      isVerifiedPatient: true
    });
    setShowWriteReviewModal(false);
    setReviewText('');
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setPatientScreen('doctors')}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Search</span>
        </button>
        <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
          Registration: {doctor.registrationNo}
        </span>
      </div>

      {/* Main Doctor Profile Card */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="relative">
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-2 border-sky-100 shadow-sm"
            />
            {doctor.verificationStatus === 'verified' && (
              <div className="absolute -bottom-2 -right-2 bg-white p-1 rounded-full shadow-xs">
                <ShieldCheck className="w-5 h-5 text-sky-600 fill-sky-100" />
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{doctor.name}</h2>
                <p className="text-xs font-semibold text-sky-700 mt-0.5">{doctor.specialty}</p>
                <p className="text-[11px] text-slate-500">{doctor.subSpecialty || doctor.qualification}</p>
              </div>
              <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-xl text-xs font-bold text-amber-800 border border-amber-200/60">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{doctor.rating}</span>
                <span className="text-[10px] text-slate-400 font-normal">({doctor.reviewCount})</span>
              </div>
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                <Award className="w-3.5 h-3.5 text-slate-500" />
                {doctor.experienceYears} Years Exp
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                {doctor.languages.join(', ')}
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            About Doctor
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            {doctor.bio}
          </p>
        </div>

        {/* Clinic & Hospital Affiliation */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Practice Location & Hospital
          </h4>
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-start gap-2.5">
            <Building2 className="w-4 h-4 text-sky-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1 text-xs">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-900">{doctor.hospitalAffiliation}</p>
                <button
                  onClick={() => setPatientScreen('clinics')}
                  className="text-[10px] font-bold text-sky-600 hover:text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 transition-colors"
                >
                  Hospital Reviews →
                </button>
              </div>
              <p className="text-slate-500 mt-0.5">{doctor.clinicAddress}</p>
              <span className="inline-block mt-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Verified Healthcare Facility
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation Mode Selection */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Select Consultation Mode
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setSelectedSlotType('video')}
            className={`p-3.5 rounded-2xl border text-left transition-all ${
              selectedSlotType === 'video'
                ? 'border-sky-500 bg-sky-50/60 ring-2 ring-sky-500/20'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center mb-2">
              <Video className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-slate-900">Telehealth Video</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Instant online consult</p>
            <p className="text-xs font-bold text-sky-700 mt-2">₹{doctor.consultationFee}</p>
          </button>

          <button
            onClick={() => setSelectedSlotType('in-clinic')}
            className={`p-3.5 rounded-2xl border text-left transition-all ${
              selectedSlotType === 'in-clinic'
                ? 'border-tealbrand-500 bg-tealbrand-50/60 ring-2 ring-tealbrand-500/20'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-tealbrand-600 text-white flex items-center justify-center mb-2">
              <Building2 className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-slate-900">In-Clinic Visit</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Physical hospital token</p>
            <p className="text-xs font-bold text-tealbrand-700 mt-2">₹{doctor.consultationFee + 150}</p>
          </button>
        </div>

        {/* Available slots preview */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-slate-700">Next Available Slots</span>
            <span className="text-emerald-600 font-medium">{doctor.availability.nextSlot}</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {(doctor.availability.todaySlots.length > 0 ? doctor.availability.todaySlots : doctor.availability.tomorrowSlots).map((slot, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200"
              >
                {slot}
              </span>
            ))}
          </div>

          <button
            id="book-consultation-direct-btn"
            onClick={() => setIsBookingModalOpen(true)}
            className="w-full py-3 px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
          >
            <span>Book Appointment ({selectedSlotType === 'video' ? 'Video' : 'Clinic'} • ₹{selectedSlotType === 'video' ? doctor.consultationFee : doctor.consultationFee + 150})</span>
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Patient Feedback & Ratings
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-black text-slate-900">⭐ {doctor.rating}</span>
              <span className="text-xs text-slate-500">out of 5.0 ({doctorReviews.length} verified reviews)</span>
            </div>
          </div>

          <button
            id="btn-write-doctor-review"
            onClick={() => setShowWriteReviewModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Write Review</span>
          </button>
        </div>

        {/* Rating Breakdown Bars */}
        <div className="space-y-1 text-xs">
          {[
            { star: 5, pct: '88%' },
            { star: 4, pct: '10%' },
            { star: 3, pct: '2%' },
            { star: 2, pct: '0%' },
            { star: 1, pct: '0%' }
          ].map((bar) => (
            <div key={bar.star} className="flex items-center gap-2 text-[11px] text-slate-500">
              <span className="w-8 font-semibold">{bar.star} ★</span>
              <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                <div 
                  className="h-full bg-amber-400 rounded-full" 
                  style={{ width: bar.pct }}
                />
              </div>
              <span className="w-8 text-right font-medium">{bar.pct}</span>
            </div>
          ))}
        </div>

        {/* Reviews List */}
        <div className="space-y-3 pt-2">
          {doctorReviews.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4 bg-slate-50 rounded-2xl">
              No reviews written yet. Be the first to share your consultation experience!
            </p>
          ) : (
            doctorReviews.map((rev) => (
              <div key={rev.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{rev.patientName}</span>
                      {rev.isVerifiedPatient && (
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                          Verified Consultation
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {rev.consultationType || 'Telehealth'} • {rev.date}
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
                    className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-sky-700 bg-white px-2 py-1 rounded-lg border border-slate-200 transition-colors"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>Helpful ({rev.helpfulCount})</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        doctor={doctor}
        initialType={selectedSlotType}
      />

      {/* Write Doctor Review Modal */}
      {showWriteReviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h3 className="text-sm font-bold text-slate-900">Review {doctor.name}</h3>
              </div>
              <button 
                onClick={() => setShowWriteReviewModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDoctorReviewSubmit} className="space-y-3.5 text-xs">
              
              {/* Star Rating Picker */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  How was your consultation experience?
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-2xl border border-slate-200">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-6 h-6 ${
                            star <= reviewRating 
                              ? 'text-amber-400 fill-amber-400' 
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    {reviewRating === 5 && '⭐⭐⭐⭐⭐ Exceptional (5.0)'}
                    {reviewRating === 4 && '⭐⭐⭐⭐ Very Good (4.0)'}
                    {reviewRating === 3 && '⭐⭐⭐ Average (3.0)'}
                    {reviewRating === 2 && '⭐⭐ Below Expectations (2.0)'}
                    {reviewRating === 1 && '⭐ Poor (1.0)'}
                  </span>
                </div>
              </div>

              {/* Consultation Mode */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Consultation Mode
                </label>
                <select
                  value={consultMode}
                  onChange={(e) => setConsultMode(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:outline-none"
                >
                  <option value="Video Teleconsultation">Video Teleconsultation</option>
                  <option value="In-Clinic Visit">In-Clinic Visit ({doctor.hospitalAffiliation})</option>
                </select>
              </div>

              {/* Tags Multi-select */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">
                  What went well? (Select tags)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Patient & Empathetic',
                    'Accurate Diagnosis',
                    'Clear Explanation',
                    'Minimal Wait Time',
                    'Digital Prescription',
                    'Cost-Conscious Care'
                  ].map((tag) => (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => {
                        if (selectedDoctorTags.includes(tag)) {
                          setSelectedDoctorTags(selectedDoctorTags.filter(t => t !== tag));
                        } else {
                          setSelectedDoctorTags([...selectedDoctorTags, tag]);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition-all ${
                        selectedDoctorTags.includes(tag)
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {selectedDoctorTags.includes(tag) ? '✓ ' : '+ '}
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment text */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Share Your Experience
                </label>
                <textarea
                  required
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Describe doctor's explanation, diagnostic accuracy, bedside manner, or treatment efficacy..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                />
              </div>

              {/* Author */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Reviewer Name
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={patientAuthor}
                    onChange={(e) => setPatientAuthor(e.target.value)}
                    className="flex-1 p-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800"
                  />
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 whitespace-nowrap">
                    Verified ABHA
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Submit Verified Doctor Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
