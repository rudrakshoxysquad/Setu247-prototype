import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Video, 
  Building2, 
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

export const DoctorSearch: React.FC = () => {
  const { doctors, setSelectedDoctorId, setPatientScreen } = usePlatform();

  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [selectedConsultType, setSelectedConsultType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const specialties = [
    'All',
    'Cardiology',
    'Dermatology',
    'Pediatrics',
    'Orthopedics',
    'General Medicine',
    'Neurology',
    'Obstetrics & Gynecology'
  ];

  const filteredDoctors = doctors.filter((doc) => {
    // Only show verified or pending doctors in search
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospitalAffiliation.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSpecialty && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-20">
      
      {/* Search Header */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setPatientScreen('home')}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h2 className="text-base font-bold text-slate-900">Find Specialists</h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {filteredDoctors.length} available
          </span>
        </div>

        {/* Input */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doctor, specialty, hospital..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>

        {/* Specialty Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-3 pb-1 no-scrollbar">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedSpecialty === spec
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor Result Cards */}
      <div className="space-y-3">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            onClick={() => {
              setSelectedDoctorId(doc.id);
              setPatientScreen('doctor-detail');
            }}
            className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-sky-300 hover:shadow-card transition-all cursor-pointer"
          >
            <div className="flex items-start gap-3.5">
              <div className="relative flex-shrink-0">
                <img
                  src={doc.avatar}
                  alt={doc.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
                />
                {doc.verificationStatus === 'verified' && (
                  <div className="absolute -bottom-1 -right-1 p-0.5 bg-white rounded-full">
                    <ShieldCheck className="w-4 h-4 text-sky-600 fill-sky-100" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-tight">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-sky-700 font-semibold mt-0.5">
                      {doc.specialty}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[11px] font-bold border border-amber-200/60">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                    <span>{doc.rating}</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                  {doc.qualification} • {doc.experienceYears} yrs experience
                </p>

                <div className="flex items-center gap-1.5 text-[11px] text-slate-600 mt-1">
                  <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  <span className="truncate">{doc.hospitalAffiliation}</span>
                </div>
              </div>
            </div>

            {/* Bottom Slot & Fee Bar */}
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[11px] font-medium text-emerald-700">
                  {doc.availability.nextSlot}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm">₹{doc.consultationFee}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDoctorId(doc.id);
                    setPatientScreen('doctor-detail');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs transition-colors"
                >
                  Book Slot
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
