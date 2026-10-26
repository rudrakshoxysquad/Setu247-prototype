import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Star, 
  Trash2, 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Building2, 
  Stethoscope, 
  UserCheck, 
  ThumbsUp, 
  Calendar, 
  MessageSquare, 
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ReviewItem, Doctor } from '../../types';

export const ReviewModeration: React.FC = () => {
  const { reviews, doctors, hospitals, deleteReview, showToast } = usePlatform();

  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('all');
  const [selectedStarFilter, setSelectedStarFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [reviewToDelete, setReviewToDelete] = useState<ReviewItem | null>(null);

  // Doctors list
  const doctorOptions = doctors;

  // Selected doctor object if a specific doctor is picked
  const activeDoctor: Doctor | undefined = selectedDoctorId !== 'all' 
    ? doctors.find(d => d.id === selectedDoctorId) 
    : undefined;

  // Reviews filtered by doctor / hospital / all
  const filteredReviews = reviews.filter(rev => {
    // Target filter
    if (selectedDoctorId !== 'all') {
      if (rev.targetId !== selectedDoctorId) return false;
    }

    // Star filter
    if (selectedStarFilter !== 'all') {
      const starNum = parseInt(selectedStarFilter);
      if (selectedStarFilter === 'low') {
        if (rev.rating > 2) return false;
      } else if (rev.rating !== starNum) {
        return false;
      }
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchComment = rev.comment.toLowerCase().includes(q);
      const matchPatient = rev.patientName.toLowerCase().includes(q);
      const matchTarget = rev.targetName.toLowerCase().includes(q);
      const matchTag = rev.tags.some(t => t.toLowerCase().includes(q));
      if (!matchComment && !matchPatient && !matchTarget && !matchTag) return false;
    }

    return true;
  });

  // Calculate stats for current view
  const targetReviews = selectedDoctorId === 'all' 
    ? reviews 
    : reviews.filter(r => r.targetId === selectedDoctorId);

  const totalReviewsCount = targetReviews.length;
  const avgRating = totalReviewsCount > 0
    ? (targetReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviewsCount).toFixed(2)
    : '5.00';

  const fiveStarCount = targetReviews.filter(r => r.rating === 5).length;
  const fourStarCount = targetReviews.filter(r => r.rating === 4).length;
  const threeStarCount = targetReviews.filter(r => r.rating === 3).length;
  const lowStarCount = targetReviews.filter(r => r.rating <= 2).length;

  const handleDeleteConfirm = () => {
    if (!reviewToDelete) return;
    deleteReview(reviewToDelete.id);
    setReviewToDelete(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 p-6 rounded-3xl text-white shadow-xl border border-sky-900/40">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-400/30">
              <Star className="w-5 h-5 fill-amber-400" />
            </div>
            <span className="text-xs uppercase tracking-wider font-bold text-amber-400">
              Quality Assurance & Moderation
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Doctor & Hospital Reviews Moderation
          </h1>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Audit patient clinical feedback for particular doctors, protect physician reputation against fraudulent reviews, and moderate ratings with live recalculation.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 flex items-center gap-4">
          <div>
            <p className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Platform Reviews</p>
            <p className="text-2xl font-black text-white">{reviews.length}</p>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div>
            <p className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Avg Doctor Rating</p>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black text-amber-400">4.88</span>
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Doctor Selector Pills */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-sky-600" />
            Select Particular Doctor to Inspect Reviews:
          </label>
          <span className="text-xs text-slate-500">
            {doctors.length} Verified Doctors
          </span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => setSelectedDoctorId('all')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              selectedDoctorId === 'all'
                ? 'bg-sky-600 text-white font-bold shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>All Doctors & Facilities</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">
              {reviews.length}
            </span>
          </button>

          {doctorOptions.map(doc => {
            const isSelected = selectedDoctorId === doc.id;
            const docReviewsCount = reviews.filter(r => r.targetId === doc.id).length;
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedDoctorId(doc.id)}
                className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 shadow-md ring-2 ring-sky-300'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50/50'
                }`}
              >
                <img
                  src={doc.avatar}
                  alt={doc.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span>{doc.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-extrabold flex items-center gap-0.5 ${
                  isSelected ? 'bg-sky-700 text-amber-300' : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  ★ {doc.rating}
                </span>
                <span className={`text-[10px] ${isSelected ? 'text-sky-200' : 'text-slate-400'}`}>
                  ({docReviewsCount})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Doctor Performance Scorecard (When a doctor is picked) */}
      {activeDoctor && (
        <div className="bg-gradient-to-br from-white via-sky-50/40 to-white p-6 rounded-3xl border border-sky-100 shadow-md animate-in fade-in duration-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Doctor info */}
            <div className="flex items-center gap-4">
              <img
                src={activeDoctor.avatar}
                alt={activeDoctor.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl object-cover border-2 border-white shadow-md flex-shrink-0"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black text-slate-900">{activeDoctor.name}</h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    NMC Verified
                  </span>
                </div>
                <p className="text-xs font-semibold text-sky-700 mt-0.5">
                  {activeDoctor.specialty} • {activeDoctor.qualification}
                </p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  {activeDoctor.hospitalAffiliation}
                  <span className="mx-1">•</span>
                  <span className="font-mono text-slate-600 font-medium">Reg: {activeDoctor.registrationNo}</span>
                </p>
              </div>
            </div>

            {/* Scorecard metrics */}
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="text-center px-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Average Rating</span>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <span className="text-3xl font-black text-amber-500">{activeDoctor.rating}</span>
                  <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                </div>
                <span className="text-[11px] font-semibold text-emerald-600">Calculated live</span>
              </div>

              <div className="h-12 w-px bg-slate-200" />

              <div className="text-center px-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Reviews</span>
                <p className="text-3xl font-black text-slate-900 mt-1">{targetReviews.length}</p>
                <span className="text-[11px] font-medium text-slate-500">In platform system</span>
              </div>

              <div className="h-12 w-px bg-slate-200" />

              <div className="text-xs space-y-1 pr-2">
                <div className="flex items-center gap-2">
                  <span className="w-8 font-bold text-slate-600">5★</span>
                  <div className="w-20 bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full" 
                      style={{ width: `${targetReviews.length ? (fiveStarCount / targetReviews.length) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="text-slate-500 text-[11px]">{fiveStarCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-8 font-bold text-slate-600">Low</span>
                  <div className="w-20 bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-rose-500 h-full rounded-full" 
                      style={{ width: `${targetReviews.length ? (lowStarCount / targetReviews.length) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="text-rose-600 text-[11px] font-bold">{lowStarCount}</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              id="review-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by patient name, review text, or clinical tags..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Filter Stars:</span>
            <select
              value={selectedStarFilter}
              onChange={(e) => setSelectedStarFilter(e.target.value)}
              className="px-3 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer"
            >
              <option value="all">All Stars ({targetReviews.length})</option>
              <option value="5">5 Stars only ({fiveStarCount})</option>
              <option value="4">4 Stars only ({fourStarCount})</option>
              <option value="3">3 Stars only ({threeStarCount})</option>
              <option value="low">1-2 Stars (Contested) ({lowStarCount})</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Showing {filteredReviews.length} reviews {activeDoctor ? `for ${activeDoctor.name}` : ''}
          </p>
          {lowStarCount > 0 && selectedDoctorId !== 'all' && (
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-200 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              {lowStarCount} contested / low rating review(s) available for moderation
            </span>
          )}
        </div>

        {filteredReviews.map((review) => {
          const isLowRating = review.rating <= 2;
          return (
            <div 
              key={review.id}
              className={`bg-white rounded-3xl p-6 border shadow-sm transition-all hover:shadow-md ${
                isLowRating ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200/80'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                
                {/* Patient & Doctor details */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">
                      {review.patientName}
                    </span>
                    {review.isVerifiedPatient ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Verified Patient
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                        Unverified Reviewer
                      </span>
                    )}

                    <span className="text-slate-300">•</span>

                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {review.date}
                    </span>

                    {review.consultationType && (
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
                        {review.consultationType}
                      </span>
                    )}
                  </div>

                  {/* If in 'all' view, show which doctor/facility this review is for */}
                  {selectedDoctorId === 'all' && (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl w-fit border border-sky-100">
                      {review.targetType === 'doctor' ? <Stethoscope className="w-3.5 h-3.5" /> : <Building2 className="w-3.5 h-3.5" />}
                      <span>Review for: {review.targetName}</span>
                    </div>
                  )}

                  {/* Rating Stars */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? review.rating <= 2 
                                ? 'fill-rose-500 text-rose-500' 
                                : 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`text-xs font-bold ${review.rating <= 2 ? 'text-rose-600' : 'text-slate-700'}`}>
                      {review.rating}.0 / 5.0
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm text-slate-700 leading-relaxed pt-1">
                    "{review.comment}"
                  </p>

                  {/* Tags */}
                  {review.tags && review.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {review.tags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-lg border ${
                            isLowRating 
                              ? 'bg-rose-50 text-rose-700 border-rose-200' 
                              : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{review.helpfulCount} citizens found this helpful</span>
                  </div>
                </div>

                {/* Moderation Actions (DELETE BUTTON) */}
                <div className="flex md:flex-col items-center gap-2 flex-shrink-0 pt-2 md:pt-0">
                  <button
                    onClick={() => setReviewToDelete(review)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all shadow-xs hover:shadow-sm cursor-pointer"
                    title="Permanently delete and remove this review"
                  >
                    <Trash2 className="w-4 h-4 text-rose-600" />
                    <span>Delete Review</span>
                  </button>
                </div>

              </div>
            </div>
          );
        })}

        {filteredReviews.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8">
            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No reviews found</h3>
            <p className="text-slate-500 text-xs mt-1">
              There are no reviews matching your selected doctor or filter criteria.
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {reviewToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-rose-600">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900">Delete Doctor Review?</h3>
              </div>
              <button
                onClick={() => setReviewToDelete(null)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Are you sure you want to delete this review? This action will permanently remove it from the doctor's public profile and immediately recalculate their average rating and total review count.
              </p>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>Target: {reviewToDelete.targetName}</span>
                  <span className="text-amber-600">★ {reviewToDelete.rating}.0</span>
                </div>
                <p className="text-slate-500 text-[11px]">By: {reviewToDelete.patientName} on {reviewToDelete.date}</p>
                <p className="text-slate-700 italic text-[11px] line-clamp-2">"{reviewToDelete.comment}"</p>
              </div>

              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-800 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  Super Admin Moderation logs this event in the compliance audit trail under your session.
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setReviewToDelete(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="confirm-delete-review-btn"
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Confirm & Delete Review</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
