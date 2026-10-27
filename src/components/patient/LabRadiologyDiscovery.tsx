import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  FlaskConical, 
  Clock, 
  Home, 
  Building, 
  CheckCircle2, 
  ArrowLeft, 
  Search, 
  Sparkles, 
  ShieldCheck, 
  Calendar,
  X,
  Droplet,
  Microscope,
  Info,
  Filter,
  Check
} from 'lucide-react';
import { MOCK_LAB_TESTS } from '../../mock/mockData';
import { LabTest } from '../../types';

export const LabRadiologyDiscovery: React.FC = () => {
  const { setPatientScreen, showToast, bookService, patientAuth } = usePlatform();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);
  const [collectionMode, setCollectionMode] = useState<'home' | 'lab'>('home');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Category definitions with educational purpose and examples
  const categoryInfo: Record<string, { label: string; icon: string; purpose: string; examples: string[]; badgeColor: string }> = {
    'Blood tests': {
      label: 'Blood tests',
      icon: '🩸',
      purpose: 'Used to evaluate blood cells, blood sugar, cholesterol, infections, and organ function.',
      examples: ['CBC (Complete Blood Count)', 'Blood Glucose', 'Lipid Profile', 'Hemoglobin', 'Liver Function Tests (LFT)'],
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200'
    },
    'Urine tests': {
      label: 'Urine tests',
      icon: '🧪',
      purpose: 'Help detect urinary tract infections, kidney problems, diabetes, and pregnancy.',
      examples: ['Urinalysis', 'Urine Culture & Sensitivity', 'Urine Pregnancy Test (hCG)', 'Microalbumin ACR'],
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    'Stool tests': {
      label: 'Stool tests',
      icon: '🔬',
      purpose: 'Help identify intestinal infections, parasites, digestive problems, and hidden blood in stool.',
      examples: ['Stool Examination', 'Stool Culture', 'Fecal Occult Blood Test (FOBT / FIT)'],
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    'Microbiology tests': {
      label: 'Microbiology tests',
      icon: '🧫',
      purpose: 'Detect bacteria, viruses, fungi, and other microorganisms that cause infections.',
      examples: ['Blood Culture', 'Throat Swab Culture', 'Sputum Culture', 'Tuberculosis Tests (CBNAAT / GeneXpert)'],
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    'Radiology': {
      label: 'Radiology & Scans',
      icon: '📸',
      purpose: 'High-precision diagnostic medical imaging for brain, spine, bones, and internal organs.',
      examples: ['3 Tesla MRI', 'CT Scan', 'Ultrasound', 'Digital X-Ray'],
      badgeColor: 'bg-sky-50 text-sky-700 border-sky-200'
    }
  };

  const tabs = [
    { id: 'all', label: 'All Lab Tests', count: MOCK_LAB_TESTS.length },
    { id: 'Blood tests', label: '🩸 Blood tests', count: MOCK_LAB_TESTS.filter(t => t.category === 'Blood tests').length },
    { id: 'Urine tests', label: '🧪 Urine tests', count: MOCK_LAB_TESTS.filter(t => t.category === 'Urine tests').length },
    { id: 'Stool tests', label: '🔬 Stool tests', count: MOCK_LAB_TESTS.filter(t => t.category === 'Stool tests').length },
    { id: 'Microbiology tests', label: '🧫 Microbiology tests', count: MOCK_LAB_TESTS.filter(t => t.category === 'Microbiology tests').length },
    { id: 'Radiology', label: '📸 Radiology & Scans', count: MOCK_LAB_TESTS.filter(t => t.category === 'Radiology' || t.category === 'Routine').length }
  ];

  const filteredTests = MOCK_LAB_TESTS.filter(test => {
    // Category filter
    if (activeTab !== 'all') {
      if (activeTab === 'Radiology') {
        if (test.category !== 'Radiology' && test.category !== 'Routine') return false;
      } else if (test.category !== activeTab) {
        return false;
      }
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = test.title.toLowerCase().includes(q);
      const matchDesc = test.description.toLowerCase().includes(q);
      const matchCat = test.category.toLowerCase().includes(q);
      const matchLab = test.labName.toLowerCase().includes(q);
      const matchSample = test.sampleType.toLowerCase().includes(q);
      const matchPurpose = test.purpose ? test.purpose.toLowerCase().includes(q) : false;
      const matchExamples = test.examples ? test.examples.some(e => e.toLowerCase().includes(q)) : false;

      return matchTitle || matchDesc || matchCat || matchLab || matchSample || matchPurpose || matchExamples;
    }

    return true;
  });

  const handleBookTest = () => {
    if (selectedTest) {
      bookService({
        category: 'laboratory',
        categoryTitle: 'Diagnostic Lab',
        title: selectedTest.title,
        providerName: selectedTest.labName,
        date: '2026-10-18',
        timeSlot: '07:30 AM - 08:30 AM',
        status: 'confirmed',
        fee: selectedTest.price,
        paymentStatus: 'paid',
        paymentMethod: 'UPI',
        mode: collectionMode === 'home' ? 'Home Sample Collection' : 'Center Visit',
        patientName: patientAuth.user?.name || 'Arjun Sharma',
        patientRelation: 'Self',
        notes: `Sample Type: ${selectedTest.sampleType}. Report in ${selectedTest.tatHours} hrs.`
      });
    }
    setBookingSuccess(true);
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Blood tests':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Urine tests':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Stool tests':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Microbiology tests':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('home')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Types of Laboratory Tests</h2>
            <p className="text-[11px] text-slate-500">NABL & CAP Certified Pathology & Microbiology Diagnostic Network</p>
          </div>
        </div>
      </div>

      {/* Search Bar with Search Button */}
      <div className="bg-white rounded-2xl p-2.5 border border-slate-200/90 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              id="lab-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blood tests, urine tests, stool tests, microbiology, CBC..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            id="lab-search-btn"
            onClick={() => {
              showToast('info', 'Searching Diagnostic Tests', `Filtered results for "${searchQuery || 'All'}"`);
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5 cursor-pointer flex-shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-semibold overflow-x-auto no-scrollbar gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === tab.id 
                ? 'bg-white text-slate-900 shadow-sm font-bold border border-slate-200/80' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              activeTab === tab.id ? 'bg-sky-100 text-sky-800' : 'bg-slate-200/80 text-slate-600'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Category Overview Card (When a specific category is selected) */}
      {activeTab !== 'all' && categoryInfo[activeTab] && (
        <div className="bg-gradient-to-r from-sky-50 via-teal-50 to-blue-50 rounded-2xl p-4 border border-sky-200/80 shadow-xs animate-in fade-in duration-200">
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">{categoryInfo[activeTab].icon}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                {categoryInfo[activeTab].label}
              </h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed font-medium">
                {categoryInfo[activeTab].purpose}
              </p>
              
              <div className="mt-2 pt-2 border-t border-sky-200/60 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-500 uppercase mr-1">Examples:</span>
                {categoryInfo[activeTab].examples.map((ex, idx) => (
                  <span 
                    key={idx}
                    onClick={() => setSearchQuery(ex)}
                    className="text-[10px] font-semibold bg-white text-slate-700 px-2 py-0.5 rounded-lg border border-sky-200 hover:bg-sky-100 transition-colors cursor-pointer"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tests List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1 text-xs text-slate-500">
          <span className="font-bold uppercase tracking-wider text-[10px]">
            Showing {filteredTests.length} Tests {activeTab !== 'all' ? `in ${activeTab}` : ''}
          </span>
          <span className="text-[11px] text-tealbrand-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            100% NABL Accredited Labs
          </span>
        </div>

        {filteredTests.map((test) => (
          <div
            key={test.id}
            className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm hover:border-sky-300 hover:shadow-md transition-all space-y-3"
          >
            {/* Top row: Category tag & pricing */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-lg border ${getCategoryBadgeClass(test.category)}`}>
                  {test.category}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 mt-1.5 leading-snug">
                  {test.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                  <Building className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  <span className="truncate">{test.labName}</span>
                  <span>•</span>
                  <span className="text-amber-600 font-bold">★ {test.rating}</span>
                </p>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-sm font-black text-slate-900">₹{test.price}</p>
                <p className="text-[10px] text-slate-400 line-through">₹{test.originalPrice}</p>
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200">
                  {Math.round(((test.originalPrice - test.price) / test.originalPrice) * 100)}% OFF
                </span>
              </div>
            </div>

            {/* Purpose / Clinical Utility */}
            {test.purpose && (
              <div className="text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Clinical Utility:</strong> {test.purpose}
                </p>
              </div>
            )}

            {/* Examples / Key Parameter Pills */}
            {test.examples && test.examples.length > 0 && (
              <div className="flex flex-wrap items-center gap-1 text-[10px]">
                <span className="text-slate-400 font-bold mr-0.5">Key Tests:</span>
                {test.examples.map((param, i) => (
                  <span key={i} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                    {param}
                  </span>
                ))}
              </div>
            )}

            {/* Badges: Sample Type, Fasting, Turnaround Time, Home collection */}
            <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-600 pt-1">
              <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md font-medium text-slate-700">
                <Droplet className="w-3 h-3 text-rose-500" />
                {test.sampleType}
              </span>

              <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                <Clock className="w-3 h-3 text-slate-400" />
                Report in {test.tatHours}h
              </span>

              {test.fastingRequired ? (
                <span className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md font-semibold border border-amber-200/50">
                  Fasting Required (8-10 hrs)
                </span>
              ) : (
                <span className="bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md font-medium border border-slate-200/60">
                  No Fasting Required
                </span>
              )}

              {test.homeCollectionAvailable && (
                <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md font-semibold border border-emerald-200/50 flex items-center gap-1">
                  <Home className="w-3 h-3 text-emerald-600" />
                  Free Home Sample Collection
                </span>
              )}
            </div>

            {/* Schedule Test Action */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-500">
                Includes {test.testsIncludedCount} parameters
              </span>
              <button
                onClick={() => {
                  setSelectedTest(test);
                  setBookingSuccess(false);
                }}
                className="px-4 py-2 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Book Test</span>
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        {filteredTests.length === 0 && (
          <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <FlaskConical className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No laboratory tests found</h3>
            <p className="text-xs text-slate-500">
              No matching diagnostic test for "{searchQuery}". Try searching for CBC, Urinalysis, Stool, or Culture.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="mt-2 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Booking Checkout Modal */}
      {selectedTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-5 animate-in zoom-in-95">
            {!bookingSuccess ? (
              <div className="space-y-4 text-xs">
                <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Schedule Test Package</h3>
                    <p className="text-[11px] text-tealbrand-700 font-semibold">{selectedTest.title}</p>
                  </div>
                  <button onClick={() => setSelectedTest(null)} className="text-slate-400 p-1 hover:text-slate-600 cursor-pointer">
                    ✕
                  </button>
                </div>

                {/* Collection Mode */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Sample Collection Preference
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={!selectedTest.homeCollectionAvailable}
                      onClick={() => setCollectionMode('home')}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        collectionMode === 'home'
                          ? 'border-tealbrand-500 bg-tealbrand-50 text-tealbrand-900 font-bold'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <Home className="w-4 h-4 text-tealbrand-600" />
                      <span>Home Sample Collection</span>
                  
                    </button>

                    <button
                      type="button"
                      onClick={() => setCollectionMode('lab')}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        collectionMode === 'lab'
                          ? 'border-tealbrand-500 bg-tealbrand-50 text-tealbrand-900 font-bold'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <Building className="w-4 h-4 text-tealbrand-600" />
                      <span>Center Visit</span>
                      <span className="text-[9px] text-slate-400">Walk-in priority</span>
                    </button>
                  </div>
                </div>

                {/* Slot preview */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date & Slot:</span>
                    <span className="font-semibold text-slate-800">Tomorrow, 07:30 AM - 08:30 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sample Type:</span>
                    <span className="font-semibold text-slate-800">{selectedTest.sampleType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Turnaround:</span>
                    <span className="font-semibold text-slate-800">Report in {selectedTest.tatHours} hrs</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-900 pt-1 border-t border-slate-200">
                    <span>Payable:</span>
                    <span>₹{selectedTest.price}</span>
                  </div>
                </div>

                <button
                  onClick={handleBookTest}
                  className="w-full py-3 rounded-2xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-bold text-xs shadow-md shadow-tealbrand-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Booking & Schedule Phlebotomist</span>
                </button>
              </div>
            ) : (
              <div className="py-4 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Diagnostic Booking Confirmed!</h3>
                <p className="text-xs text-slate-500">
                  A certified phlebotomist from {selectedTest.labName} has been assigned for tomorrow morning. Digital reports will be delivered in {selectedTest.tatHours} hours to your Prancura health locker.
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => {
                      setSelectedTest(null);
                      setPatientScreen('appointments');
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer transition-colors"
                  >
                    View in My Bookings
                  </button>
                  <button
                    onClick={() => setSelectedTest(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
