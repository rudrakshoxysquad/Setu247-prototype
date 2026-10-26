import React, { useState, useEffect, useRef } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  ArrowRight,
  Stethoscope
} from 'lucide-react';
import { Doctor } from '../../types';

interface DoctorAd {
  doctor: Doctor;
  headline: string;
  promoTag: string;
  badgeColor: string;
  gradientBg: string;
  accentColor: string;
}

export const DoctorAdCarousel: React.FC = () => {
  const { doctors, setSelectedDoctorId, setPatientScreen } = usePlatform();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Curate doctor ads from the active doctors in platform context
  const doctorAds: DoctorAd[] = [
    {
      doctor: doctors.find(d => d.id === 'doc-1') || doctors[0],
      headline: 'Cardiovascular Risk Check & ECG Teleconsult',
      promoTag: 'Top Cardiologist • 20% OFF 1st Consult',
      badgeColor: 'bg-rose-500/20 text-rose-200 border-rose-400/30',
      gradientBg: 'from-slate-900 via-sky-950 to-blue-950',
      accentColor: 'text-sky-400'
    },
    {
      doctor: doctors.find(d => d.id === 'doc-3') || doctors[1] || doctors[0],
      headline: 'Gentle Pediatric & Newborn Vaccinations',
      promoTag: 'Patient Choice 2026 • 4.95 ★ Rating',
      badgeColor: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
      gradientBg: 'from-emerald-950 via-teal-950 to-slate-900',
      accentColor: 'text-teal-400'
    },
    {
      doctor: doctors.find(d => d.id === 'doc-2') || doctors[2] || doctors[0],
      headline: 'Advanced Clinical Dermatology & Laser Therapy',
      promoTag: 'Next Slot Today at 5:00 PM',
      badgeColor: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
      gradientBg: 'from-indigo-950 via-slate-900 to-sky-950',
      accentColor: 'text-amber-400'
    },
    {
      doctor: doctors.find(d => d.id === 'doc-4') || doctors[3] || doctors[0],
      headline: 'Robotic Knee Replacement & Spine Care',
      promoTag: '16+ Yrs Experience • Zero Wait Slot',
      badgeColor: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
      gradientBg: 'from-slate-950 via-blue-950 to-cyan-950',
      accentColor: 'text-cyan-400'
    },
    {
      doctor: doctors.find(d => d.id === 'doc-5') || doctors[4] || doctors[0],
      headline: 'Comprehensive Diabetes & Metabolic Health',
      promoTag: 'Diabetology Lead • Instant Video Slot',
      badgeColor: 'bg-purple-500/20 text-purple-200 border-purple-400/30',
      gradientBg: 'from-slate-900 via-purple-950 to-slate-950',
      accentColor: 'text-purple-400'
    }
  ].filter(ad => Boolean(ad.doctor));

  const totalSlides = doctorAds.length;

  // Auto-advance slideshow every 4.5 seconds
  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, totalSlides]);

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleSelectDoctor = (doc: Doctor) => {
    setSelectedDoctorId(doc.id);
    setPatientScreen('doctor-detail');
  };

  if (totalSlides === 0) return null;

  const currentAd = doctorAds[currentSlide];
  const { doctor, headline, promoTag, badgeColor, gradientBg, accentColor } = currentAd;

  return (
    <div 
      className="relative rounded-3xl overflow-hidden shadow-card border border-slate-200/80 bg-white select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      id="doctor-ad-carousel"
    >
      {/* Background white card */}
      <div className="bg-white p-3.5 sm:p-5 text-slate-900 transition-all duration-500 relative flex flex-col justify-between">
        
        {/* Top bar: Sponsored Ad Badge & Rating */}
        <div className="flex items-center justify-between gap-2 relative z-10 mb-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-sky-600" />
              Doctor Ad
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-50 text-slate-700 border border-slate-200 truncate max-w-[170px] sm:max-w-none">
              {promoTag}
            </span>
          </div>

          {/* Rating Pill */}
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-xl bg-amber-50 border border-amber-200 flex-shrink-0">
            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
            <span className="text-xs font-black text-amber-900">{doctor.rating}</span>
            <span className="text-[10px] text-amber-700 font-medium">({doctor.reviewCount})</span>
          </div>
        </div>

        {/* Main Ad Content: Doctor Details */}
        <div className="flex items-center gap-3 relative z-10">
          
          {/* Doctor Photograph with Ring */}
          <div className="relative flex-shrink-0">
            <img
              src={doctor.avatar}
              alt={doctor.name}
              onError={(e) => {
                // Fallback to high quality medical portrait if URL fails
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400';
              }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-sky-100 shadow-sm ring-2 ring-sky-200/50"
            />
            <span className="absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white" title="NMC Verified Medical Practitioner">
              <ShieldCheck className="w-2.5 h-2.5" />
            </span>
          </div>

          {/* Doctor Info & Ad Text */}
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                {doctor.name}
              </h3>
              <span className="text-[10px] font-bold text-sky-700 truncate hidden sm:inline">
                • {doctor.specialty}
              </span>
            </div>

            <p className="text-[11px] font-semibold text-slate-600 mt-0.5 line-clamp-1">
              {headline}
            </p>

            <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
              <span className="truncate max-w-[120px] sm:max-w-[180px] text-slate-500">
                {doctor.hospitalAffiliation}
              </span>
              <span className="text-slate-300">•</span>
              <span className="font-semibold text-emerald-700">
                ₹{doctor.consultationFee}
              </span>
            </div>
          </div>

          {/* Action CTA Button */}
          <button
            onClick={() => handleSelectDoctor(doctor)}
            className="flex-shrink-0 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold shadow-xs hover:shadow-sm transition-all flex items-center gap-1 cursor-pointer transform hover:scale-105 active:scale-95"
            title={`Book consult with ${doctor.name}`}
          >
            <span>Book</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Bottom Pagination & Arrow Controls */}
        <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-slate-100 relative z-10 text-[10px] text-slate-500">
          
          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-1.5">
            {doctorAds.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all rounded-full cursor-pointer ${
                  currentSlide === idx
                    ? 'w-5 h-1.5 bg-sky-600 shadow-xs'
                    : 'w-1.5 h-1.5 bg-slate-200 hover:bg-slate-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-1">
            <span className="text-[9px] text-slate-400 mr-1.5">
              Doctor Ad {currentSlide + 1} of {totalSlides}
            </span>
            <button
              onClick={goToPrev}
              id="doctor-ad-prev-btn"
              className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
              aria-label="Previous Doctor"
            >
              <ChevronLeft className="w-3 h-3" />
            </button>
            <button
              onClick={goToNext}
              id="doctor-ad-next-btn"
              className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
              aria-label="Next Doctor"
            >
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
