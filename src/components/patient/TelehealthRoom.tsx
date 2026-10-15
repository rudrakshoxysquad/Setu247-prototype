import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Mic, 
  MicOff, 
  Video as VideoIcon, 
  VideoOff, 
  PhoneOff, 
  MessageSquare, 
  FileText, 
  Heart, 
  Activity, 
  Maximize2, 
  ShieldCheck, 
  ChevronRight, 
  ArrowLeft, 
  RefreshCw, 
  Send, 
  Download, 
  ShoppingBag, 
  Paperclip, 
  CheckCircle2, 
  Star, 
  Sparkles, 
  Wifi, 
  Volume2, 
  VolumeX, 
  FileCheck, 
  Stethoscope,
  Building2,
  Clock,
  MapPin,
  Pill,
  BadgePercent
} from 'lucide-react';
import { LabTest, Medicine, PharmacyPartner } from '../../types';

interface ChatMessage {
  id: string;
  sender: 'doctor' | 'patient';
  text: string;
  time: string;
  isReport?: boolean;
  reportName?: string;
}

export const TelehealthRoom: React.FC = () => {
  const { 
    selectedAppointmentId, 
    appointments, 
    setPatientScreen, 
    showToast, 
    addToCart, 
    patientAuth,
    pharmacyPartners,
    referPharmacyPrescription
  } = usePlatform();

  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [cameraFacing, setCameraFacing] = useState<'front' | 'rear'>('front');
  const [isSwapped, setIsSwapped] = useState(false); // Swap main & PiP
  const [seconds, setSeconds] = useState(158); // ~2 mins 38 secs
  const [activeTab, setActiveTab] = useState<'vitals' | 'notes' | 'pharmacies' | 'chat' | 'reports'>('vitals');
  
  // Wrap-up modal state
  const [showWrapupModal, setShowWrapupModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Clear Explanation', 'Accurate Diagnosis']);

  // In-call chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'doctor',
      text: 'Hello Arjun! Good afternoon. I am reviewing your recent ECG chart on my clinical monitor.',
      time: '03:31 PM'
    },
    {
      id: 'msg-2',
      sender: 'patient',
      text: 'Hello Dr. Priya. Thank you! The palpitations usually happen after 15 minutes of evening cardio.',
      time: '03:32 PM'
    },
    {
      id: 'msg-3',
      sender: 'doctor',
      text: 'Understood. Your resting telemetry right now looks completely stable at 74 bpm. Let us review the holter findings.',
      time: '03:33 PM'
    }
  ]);
  const [newChatInput, setNewChatInput] = useState('');

  const apt = appointments.find(a => a.id === selectedAppointmentId) || appointments[0];
  const patientUser = patientAuth.user;

  // Indian Patient Avatar and Doctor Avatar
  const patientAvatar = patientUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300';
  const doctorAvatar = apt?.doctorAvatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800';

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (!newChatInput.trim()) return;
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'patient',
      text: newChatInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, msg]);
    setNewChatInput('');

    // Simulated doctor response after 1.5 seconds
    setTimeout(() => {
      const docReply: ChatMessage = {
        id: `msg-doc-${Date.now()}`,
        sender: 'doctor',
        text: 'Received and noted in your consultation chart. I am updating your e-prescription now.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, docReply]);
    }, 1400);
  };

  const handleFlipCamera = () => {
    const nextFacing = cameraFacing === 'front' ? 'rear' : 'front';
    setCameraFacing(nextFacing);
    showToast('info', 'Camera Switched', `Switched to ${nextFacing === 'front' ? 'Front Self-view' : 'Rear Diagnostic Camera'}`);
  };

  const handleRouteToPharmacy = (pharma: PharmacyPartner) => {
    referPharmacyPrescription(pharma.id, patientUser?.name || 'Arjun Sharma');
    showToast(
      'success',
      `Routed to ${pharma.brand} (Doctor's Choice)`,
      `Prescription sent to ${pharma.name}. 15% discount applied. Doorstep delivery scheduled in ${pharma.deliveryTimeMins} mins.`
    );
  };

  const handleOrderPrescribedMeds = () => {
    showToast('success', 'Added to Pharmacy Cart', 'Prescribed Metoprolol & CoQ10 added to cart with 15% discount.');
  };

  const handleFinishConsultation = () => {
    showToast('success', 'Consultation Saved', `Rating submitted (${rating} stars) for ${apt.doctorName}. Prescription stored in Records.`);
    setShowWrapupModal(false);
    setPatientScreen('appointments');
  };

  return (
    <div className="space-y-3 pb-24">
      
      {/* Top Navigation & Live Telehealth Security Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowWrapupModal(true)}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white px-3 py-1.5 rounded-xl border border-slate-200/90 shadow-2xs hover:bg-slate-50 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-slate-500" />
          <span>Exit Room</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full text-emerald-800 text-[11px] font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>LIVE {formatTime(seconds)}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-[10px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>256-Bit Encrypted</span>
          </div>
        </div>
      </div>

      {/* Main Hero Video Consultation Stage */}
      <div className="relative w-full h-[350px] sm:h-[390px] rounded-3xl overflow-hidden bg-slate-950 shadow-xl border border-slate-800 select-none">
        
        {/* Main Feed (Doctor stream by default, or Patient if swapped) */}
        <div className="w-full h-full relative">
          {!isSwapped ? (
            /* Doctor Feed */
            <img
              src={doctorAvatar}
              alt={apt.doctorName}
              className="w-full h-full object-cover object-top filter brightness-[0.98]"
            />
          ) : (
            /* Swapped Patient Main Feed */
            isVideoOn ? (
              <img
                src={patientAvatar}
                alt="Arjun Sharma"
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-slate-400">
                <VideoOff className="w-10 h-10 mb-2 opacity-50" />
                <p className="text-xs font-semibold">Your Camera is Off</p>
              </div>
            )
          )}

          {/* Cinematic subtle top & bottom gradient overlays for crisp readability */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />
        </div>

        {/* Top-Left: Doctor Info & Live Speaking Waveform */}
        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 bg-slate-950/75 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/15 text-white shadow-lg max-w-[210px] sm:max-w-none">
          <div className="relative flex-shrink-0">
            <img 
              src={doctorAvatar} 
              alt={apt.doctorName}
              className="w-7 h-7 rounded-full object-cover border border-emerald-400"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-extrabold truncate text-white">{apt.doctorName}</p>
              {/* Animated Speaking Audio Waveform */}
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-0.5 bg-emerald-400 rounded-full animate-[bounce_1s_infinite_100ms] h-2.5" />
                <span className="w-0.5 bg-emerald-400 rounded-full animate-[bounce_1s_infinite_300ms] h-3.5" />
                <span className="w-0.5 bg-emerald-400 rounded-full animate-[bounce_1s_infinite_200ms] h-2" />
              </div>
            </div>
            <p className="text-[10px] text-sky-300 font-medium truncate">{apt.doctorSpecialty} • Speaking</p>
          </div>
        </div>

        {/* Top-Right: Self Picture-in-Picture (PiP) Window with Swap & Flip Features */}
        <div 
          onClick={() => setIsSwapped(!isSwapped)}
          className="absolute top-3.5 right-3.5 z-20 w-22 h-28 sm:w-26 sm:h-34 rounded-2xl overflow-hidden bg-slate-900 border-2 border-white/70 shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer group"
          title="Tap to swap screens"
        >
          {isSwapped ? (
            /* Doctor in thumbnail */
            <img 
              src={doctorAvatar} 
              alt={apt.doctorName} 
              className="w-full h-full object-cover object-top"
            />
          ) : (
            /* Patient in thumbnail */
            isVideoOn ? (
              <img
                src={patientAvatar}
                alt="Arjun Sharma"
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-400 p-2 text-center">
                <VideoOff className="w-5 h-5 mb-1 text-rose-400" />
                <span className="text-[9px] font-bold leading-tight">Cam Off</span>
              </div>
            )
          )}

          {/* Micro flip camera action inside PiP */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleFlipCamera();
            }}
            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-slate-900 transition-colors opacity-80 hover:opacity-100"
            title="Switch Front/Rear Camera"
          >
            <RefreshCw className="w-2.5 h-2.5" />
          </button>

          {/* PiP Caption */}
          <div className="absolute bottom-1.5 inset-x-1.5 bg-slate-950/80 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-white flex items-center justify-between">
            <span className="truncate">{isSwapped ? 'Dr. Priya' : 'You (Arjun)'}</span>
            <span className="text-[8px] text-sky-300 group-hover:inline hidden">Swap</span>
          </div>
        </div>

        {/* Bottom-Left: Network & Resolution Telemetry Pill */}
        <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-1.5 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] text-slate-300 border border-white/10 font-mono">
          <Wifi className="w-3 h-3 text-emerald-400" />
          <span>HD 1080p • 60fps</span>
        </div>

        {/* Center-Bottom: Sleek Floating Action Controls Bar (Zero Overlap with PiP!) */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-slate-950/85 backdrop-blur-xl px-3.5 py-2 rounded-full border border-white/20 shadow-2xl">
          
          {/* Mic Button */}
          <button
            onClick={() => {
              setIsMicOn(!isMicOn);
              showToast(isMicOn ? 'warning' : 'success', isMicOn ? 'Microphone Muted' : 'Microphone Unmuted');
            }}
            className={`p-2.5 rounded-full transition-all cursor-pointer ${
              isMicOn 
                ? 'bg-white/15 text-white hover:bg-white/25 active:scale-95' 
                : 'bg-rose-500 text-white shadow-md'
            }`}
            title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
          >
            {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          {/* Video Button */}
          <button
            onClick={() => {
              setIsVideoOn(!isVideoOn);
              showToast(isVideoOn ? 'warning' : 'success', isVideoOn ? 'Camera Turned Off' : 'Camera Active');
            }}
            className={`p-2.5 rounded-full transition-all cursor-pointer ${
              isVideoOn 
                ? 'bg-white/15 text-white hover:bg-white/25 active:scale-95' 
                : 'bg-rose-500 text-white shadow-md'
            }`}
            title={isVideoOn ? 'Turn Video Off' : 'Turn Video On'}
          >
            {isVideoOn ? <VideoIcon className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
          </button>

          {/* Speaker Button */}
          <button
            onClick={() => {
              setIsSpeakerOn(!isSpeakerOn);
              showToast('info', isSpeakerOn ? 'Switched to Earpiece' : 'Speakerphone Active');
            }}
            className="p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer"
            title={isSpeakerOn ? 'Speaker On' : 'Speaker Off'}
          >
            {isSpeakerOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
          </button>

          {/* In-Call Chat Toggle Button with Badge */}
          <button
            onClick={() => setActiveTab('chat')}
            className={`p-2.5 rounded-full relative transition-all cursor-pointer ${
              activeTab === 'chat' 
                ? 'bg-sky-500 text-white shadow-md' 
                : 'bg-white/15 text-white hover:bg-white/25 active:scale-95'
            }`}
            title="In-Call Chat"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          </button>

          {/* End Call Button */}
          <button
            onClick={() => setShowWrapupModal(true)}
            className="p-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white transition-all shadow-lg hover:scale-105 active:scale-95 cursor-pointer ml-1"
            title="End Telehealth Consultation"
          >
            <PhoneOff className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Doctor's Choice — Recommended Partner Pharmacies Section */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-teal-500/10 rounded-3xl p-3.5 border border-amber-300/80 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-xs font-black text-slate-900 tracking-wide uppercase">
                  Doctor's Choice
                </h3>
                <span className="text-[9px] font-extrabold bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded-full shadow-2xs">
                  ★ RECOMMENDED
                </span>
              </div>
              <p className="text-[10px] text-slate-600 font-medium">
                Verified partner pharmacies recommended by {apt.doctorName}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">
            ⚡ 20-30m Express
          </span>
        </div>

        {/* Pharmacy Quick Horizontal Scroll */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {pharmacyPartners.map((pharma) => (
            <div
              key={pharma.id}
              className="min-w-[210px] max-w-[220px] bg-white rounded-2xl p-3 border border-slate-200 shadow-2xs hover:border-amber-400 transition-all flex flex-col justify-between flex-shrink-0"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-extrabold text-sky-700 bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200">
                    {pharma.brand}
                  </span>
                  <div className="flex items-center gap-0.5 text-[10px] font-bold text-amber-600">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{pharma.rating}</span>
                  </div>
                </div>

                <h4 className="text-xs font-bold text-slate-900 mt-1 line-clamp-1">{pharma.name}</h4>
                <p className="text-[10px] text-slate-500 truncate mt-0.5">{pharma.address}</p>

                <div className="mt-2 text-[10px] text-slate-600 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    <strong>{pharma.deliveryTimeMins}m</strong> delivery
                  </span>
                  <span className="text-slate-400">{pharma.distanceKm} km</span>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
                <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                  15% Off
                </span>
                <button
                  onClick={() => handleRouteToPharmacy(pharma)}
                  className="py-1 px-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-[10px] shadow-2xs transition-all flex items-center gap-1 cursor-pointer"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive In-Call Clinical Workspace Below Video */}
      <div className="bg-white rounded-3xl p-3.5 border border-slate-200/90 shadow-sm space-y-3">
        
        {/* Workspace Segmented Navigation */}
        <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-semibold overflow-x-auto no-scrollbar gap-1">
          <button
            onClick={() => setActiveTab('vitals')}
            className={`flex-1 py-1.5 px-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'vitals'
                ? 'bg-white text-slate-900 shadow-xs font-bold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-rose-500" />
            <span>Live Vitals</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`flex-1 py-1.5 px-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'notes'
                ? 'bg-white text-slate-900 shadow-xs font-bold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-sky-500" />
            <span>Live e-Rx</span>
          </button>

          <button
            onClick={() => setActiveTab('pharmacies')}
            className={`flex-1 py-1.5 px-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'pharmacies'
                ? 'bg-white text-slate-900 shadow-xs font-bold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-amber-500" />
            <span>Doctor's Choice</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-1.5 px-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'chat'
                ? 'bg-white text-slate-900 shadow-xs font-bold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
            <span>Consult Chat</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`flex-1 py-1.5 px-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'reports'
                ? 'bg-white text-slate-900 shadow-xs font-bold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Reports</span>
          </button>
        </div>

        {/* Tab 1: Live Connected Vitals Telemetry */}
        {activeTab === 'vitals' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            {/* Sync Banner */}
            <div className="flex items-center justify-between px-2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1 font-medium text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live Sync: Apple Health / Smart Band
              </span>
              <span className="font-mono text-[10px]">Updated 12s ago</span>
            </div>

            {/* Vitals Grid with Heart Rate Rhythm Line */}
            <div className="grid grid-cols-3 gap-2 text-center">
              
              {/* Heart Rate with Live ECG Waveform */}
              <div className="p-3 rounded-2xl bg-gradient-to-b from-rose-50/80 to-rose-50/20 border border-rose-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-500">
                    <span>Pulse</span>
                    <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
                  </div>
                  <p className="text-xl font-extrabold text-slate-900 mt-1">
                    74 <span className="text-[11px] font-normal text-slate-500">bpm</span>
                  </p>
                </div>
                {/* SVG ECG Rhythm Line */}
                <div className="my-1.5 h-5 flex items-center justify-center overflow-hidden">
                  <svg className="w-full h-full text-rose-500" viewBox="0 0 100 24" fill="none">
                    <path 
                      d="M0 12 L20 12 L25 5 L30 19 L35 8 L40 16 L45 12 L70 12 L75 5 L80 19 L85 8 L90 16 L95 12 L100 12" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                  </svg>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100/80 px-1.5 py-0.2 rounded-full self-center">
                  Sinus Normal
                </span>
              </div>

              {/* Blood Pressure */}
              <div className="p-3 rounded-2xl bg-gradient-to-b from-sky-50/80 to-sky-50/20 border border-sky-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-500">
                    <span>BP (mmHg)</span>
                    <Activity className="w-3 h-3 text-sky-500" />
                  </div>
                  <p className="text-xl font-extrabold text-slate-900 mt-1">
                    118/78
                  </p>
                </div>
                <div className="my-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-[70%] h-full bg-sky-500 rounded-full" />
                </div>
                <span className="text-[10px] text-sky-800 font-bold bg-sky-100/80 px-1.5 py-0.2 rounded-full self-center">
                  Optimal
                </span>
              </div>

              {/* SpO2 Oxygen */}
              <div className="p-3 rounded-2xl bg-gradient-to-b from-teal-50/80 to-teal-50/20 border border-teal-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-500">
                    <span>SpO2</span>
                    <ShieldCheck className="w-3 h-3 text-teal-500" />
                  </div>
                  <p className="text-xl font-extrabold text-slate-900 mt-1">
                    99%
                  </p>
                </div>
                <div className="my-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-[99%] h-full bg-teal-500 rounded-full" />
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100/80 px-1.5 py-0.2 rounded-full self-center">
                  Excellent
                </span>
              </div>

            </div>

            {/* Extra Telemetry row */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Body Temperature</span>
                <span className="font-bold text-slate-900">98.4 °F (Normal)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Fasting Glucose</span>
                <span className="font-bold text-slate-900">94 mg/dL (Normal)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Live Doctor's Clinical Notes & Real-time e-Prescription */}
        {activeTab === 'notes' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-200/90 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-sky-200/60">
                <div className="flex items-center gap-1.5">
                  <Stethoscope className="w-4 h-4 text-sky-700" />
                  <span className="font-bold text-slate-900">Dr. Priya Sharma's Clinical Assessment</span>
                </div>
                <span className="text-[10px] font-bold bg-sky-200/80 text-sky-800 px-2 py-0.5 rounded-full">
                  Live Drafting
                </span>
              </div>

              <div className="mt-2 space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-700">
                  <span className="text-slate-500 uppercase text-[10px]">Diagnosis:</span> Sinus Tachycardia post-exertion (Mild) • ICD-10: I47.1
                </p>
                <p className="text-[11px] text-slate-600 leading-relaxed italic bg-white/70 p-2 rounded-xl border border-sky-100">
                  "Patient reports occasional palpitations following intense cardio workouts. Resting cardiovascular examination and telemetry normal. Commencing low-dose cardio-selective therapy and advisory on electrolyte repletion."
                </p>
              </div>
            </div>

            {/* Prescribed Medications */}
            <div className="border border-slate-200 rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                  Prescribed Medicines (2)
                </span>
                <span className="text-[10px] text-sky-600 font-bold">14 Days Supply</span>
              </div>

              <div className="space-y-1.5">
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900">Tab. Metoprolol Tartrate 25mg</p>
                    <p className="text-[10px] text-slate-500">1 Tablet • Once daily (Morning after breakfast)</p>
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">₹95</span>
                </div>

                <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900">Tab. CoQ10 100mg Antioxidant</p>
                    <p className="text-[10px] text-slate-500">1 Capsule • Once daily (After lunch)</p>
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">₹320</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={handleOrderPrescribedMeds}
                  className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order Medicines</span>
                </button>
                <button
                  onClick={() => showToast('info', 'Downloading e-Prescription', 'Digitally signed prescription PDF generated.')}
                  className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>e-Rx PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Doctor's Choice — Recommended Pharmacy Network */}
        {activeTab === 'pharmacies' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            {/* Endorsement Note */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-900 uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>Doctor's Choice Partner Network</span>
                </span>
                <span className="text-[9px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
                  15% Patient Discount
                </span>
              </div>
              <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                {apt.doctorName} has selected accredited partner chemists near your location to guarantee authentic, temperature-controlled drug delivery with zero counterfeit risk.
              </p>
            </div>

            {/* Pharmacies List */}
            <div className="space-y-2.5">
              {pharmacyPartners.map((pharma) => (
                <div 
                  key={pharma.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-400 hover:bg-white transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                          {pharma.brand}
                        </span>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200 flex items-center gap-0.5">
                          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                          <span>{pharma.rating}</span>
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 mt-1">{pharma.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span>{pharma.address}, {pharma.city}</span>
                      </p>
                    </div>

                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex-shrink-0">
                      ⚡ {pharma.deliveryTimeMins}m
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 bg-white/80 p-2 rounded-xl border border-slate-100">
                    <span>Lead: <strong>{pharma.licensedPharmacist}</strong></span>
                    <span className="text-emerald-700 font-semibold">{pharma.stockStatus}</span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-bold text-amber-800">
                      🎁 15% Doctor's Choice Discount Applied
                    </span>
                    <button
                      onClick={() => handleRouteToPharmacy(pharma)}
                      className="py-1.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Order from this Chemist</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Interactive In-Call Chat */}
        {activeTab === 'chat' && (
          <div className="space-y-2.5 animate-in fade-in duration-200">
            {/* Messages Thread Container */}
            <div className="h-44 overflow-y-auto space-y-2 p-2 bg-slate-50/70 rounded-2xl border border-slate-200 text-xs">
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'patient' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 ${
                    msg.sender === 'patient'
                      ? 'bg-sky-600 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200/90 shadow-2xs rounded-bl-xs'
                  }`}>
                    <p className="text-[11px] leading-relaxed font-medium">{msg.text}</p>
                    <span className={`text-[9px] block text-right mt-1 ${
                      msg.sender === 'patient' ? 'text-sky-200' : 'text-slate-400'
                    }`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick symptom quick-chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {[
                "Audio is clear 👍", 
                "Sharing latest ECG chart", 
                "No chest pain currently"
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => setNewChatInput(chip)}
                  className="text-[10px] font-semibold bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-slate-600 px-2.5 py-1 rounded-full whitespace-nowrap border border-slate-200/60 transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={newChatInput}
                onChange={(e) => setNewChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type in-call message to Dr. Priya..."
                className="flex-1 py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!newChatInput.trim()}
                className="p-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white transition-all cursor-pointer flex-shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Shared Medical Reports & Diagnostics */}
        {activeTab === 'reports' && (
          <div className="space-y-2.5 animate-in fade-in duration-200 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  PDF
                </div>
                <div>
                  <p className="font-bold text-slate-900">12-Lead Resting ECG.pdf</p>
                  <p className="text-[10px] text-slate-500">Shared Today • Apollo Diagnostics</p>
                </div>
              </div>
              <button 
                onClick={() => showToast('info', 'Opening Report', 'ECG trace viewer loaded.')}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-[11px] text-sky-700 hover:bg-sky-50"
              >
                View
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                  PDF
                </div>
                <div>
                  <p className="font-bold text-slate-900">Comprehensive Lipid Profile.pdf</p>
                  <p className="text-[10px] text-slate-500">Uploaded Yesterday • Dr. Lal PathLabs</p>
                </div>
              </div>
              <button 
                onClick={() => showToast('info', 'Opening Report', 'Lipid panel opened.')}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-[11px] text-sky-700 hover:bg-sky-50"
              >
                View
              </button>
            </div>

            <button 
              onClick={() => showToast('success', 'Document Shared', 'Prescription/Report shared with Dr. Priya Sharma.')}
              className="w-full py-2.5 rounded-xl border border-dashed border-sky-400 bg-sky-50/50 text-sky-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-sky-50 transition-colors"
            >
              <Paperclip className="w-3.5 h-3.5" />
              <span>Share Additional Medical Report / Lab Scan</span>
            </button>
          </div>
        )}

      </div>

      {/* Consultation Wrap-Up & Doctor Rating Modal */}
      {showWrapupModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-100 space-y-4">
            
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Consultation Completed</h3>
              <p className="text-xs text-slate-500">
                You spent {formatTime(seconds)} with {apt.doctorName}
              </p>
            </div>

            {/* Doctor info card */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <img 
                src={doctorAvatar} 
                alt={apt.doctorName}
                className="w-10 h-10 rounded-full object-cover border border-slate-300"
              />
              <div className="text-left flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{apt.doctorName}</p>
                <p className="text-[10px] text-slate-500 truncate">{apt.doctorSpecialty} • Apollo Heart Institute</p>
                <span className="text-[10px] text-emerald-600 font-semibold">Digital e-Rx Issued</span>
              </div>
            </div>

            {/* Rating Stars */}
            <div className="space-y-1.5 text-center">
              <p className="text-xs font-bold text-slate-700">How was your telehealth experience?</p>
              <div className="flex items-center justify-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star 
                      className={`w-6 h-6 ${
                        star <= rating 
                          ? 'text-amber-400 fill-amber-400' 
                          : 'text-slate-200'
                      }`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback Tags */}
            <div className="flex flex-wrap gap-1.5 justify-center">
              {[
                'Clear Explanation', 
                'Accurate Diagnosis', 
                'Friendly & Patient', 
                'Punctual Doctor',
                'Fast e-Rx'
              ].map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedTags(prev => prev.filter(t => t !== tag));
                      } else {
                        setSelectedTags(prev => [...prev, tag]);
                      }
                    }}
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-sky-100 text-sky-800 border-sky-300' 
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={handleFinishConsultation}
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Submit Feedback & Return to Visits
              </button>
              <button
                onClick={() => setShowWrapupModal(false)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                Stay in Room
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
