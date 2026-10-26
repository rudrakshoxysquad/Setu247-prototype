import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  X, 
  Sparkles, 
  Send, 
  AlertTriangle, 
  Stethoscope, 
  Siren, 
  ArrowRight, 
  ShieldCheck, 
  Bot, 
  User 
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  action?: {
    type: 'doctor' | 'emergency' | 'lab';
    label: string;
    targetId?: string;
  };
}

export const AIChatbotDrawer: React.FC = () => {
  const { 
    isAiDrawerOpen, 
    setIsAiDrawerOpen, 
    setSelectedDoctorId, 
    setPatientScreen,
    patientViewMode 
  } = usePlatform();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Hello Arjun! I am Prancura AI, your healthcare navigation assistant. I can help guide you to the right medical specialty, explain lab report terminology, or find accredited providers. How are you feeling today?'
    }
  ]);

  if (!isAiDrawerOpen) return null;

  const quickPrompts = [
    'I have chest tightness and shortness of breath',
    'What does high SGPT (82 U/L) mean in my liver panel?',
    'Which doctor should I see for recurring eczema?',
    'Book full body diagnostic screening'
  ];

  const handleSend = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: userText
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Simulated clinical navigation response with safety guardrails
    setTimeout(() => {
      let aiResponse: ChatMessage;

      if (userText.toLowerCase().includes('chest') || userText.toLowerCase().includes('breath') || userText.toLowerCase().includes('tightness')) {
        aiResponse = {
          id: 'ai-' + Date.now(),
          sender: 'ai',
          text: '⚠️ EMERGENCY ALERT: Chest tightness and shortness of breath can indicate acute cardiac ischemia or pulmonary distress. Please seek emergency medical care immediately. You can trigger an ACLS ambulance below or consult our senior cardiologist Dr. Priya Sharma.',
          action: {
            type: 'emergency',
            label: 'Trigger Rapid Ambulance SOS',
          }
        };
      } else if (userText.toLowerCase().includes('liver') || userText.toLowerCase().includes('sgpt')) {
        aiResponse = {
          id: 'ai-' + Date.now(),
          sender: 'ai',
          text: 'SGPT (ALT) is an enzyme primarily found in liver cells. A value of 82 U/L is mildly elevated above the normal reference range (7-56 U/L), which can occur with metabolic stress, fatty liver changes, or certain medications. We recommend having your report reviewed by Dr. Ayesha Siddiqui (General Medicine & Diabetology).',
          action: {
            type: 'doctor',
            label: 'Consult Dr. Ayesha Siddiqui (₹500)',
            targetId: 'doc-5'
          }
        };
      } else if (userText.toLowerCase().includes('eczema') || userText.toLowerCase().includes('skin')) {
        aiResponse = {
          id: 'ai-' + Date.now(),
          sender: 'ai',
          text: 'Eczematous patches and recurring dry rashes are treated by a board-certified dermatologist. Dr. Rajesh Mehta specializes in inflammatory dermatology and restorative trichology at Apex Skin Center.',
          action: {
            type: 'doctor',
            label: 'View Dr. Rajesh Mehta Profile',
            targetId: 'doc-2'
          }
        };
      } else {
        aiResponse = {
          id: 'ai-' + Date.now(),
          sender: 'ai',
          text: 'I can connect you with accredited diagnostic packages or verified specialists across Cardiology, Dermatology, Pediatrics, Orthopedics, and Neurology. Would you like to schedule a lab test package or browse doctors?',
          action: {
            type: 'lab',
            label: 'Explore Lab Packages (78 Tests)',
          }
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
    }, 600);
  };

  const handleActionClick = (action: ChatMessage['action']) => {
    if (!action) return;
    setIsAiDrawerOpen(false);
    if (action.type === 'emergency') {
      setPatientScreen('emergency');
    } else if (action.type === 'doctor') {
      if (action.targetId) setSelectedDoctorId(action.targetId);
      setPatientScreen('doctor-detail');
    } else if (action.type === 'lab') {
      setPatientScreen('lab-radiology');
    }
  };

  return (
    <div className={`z-50 flex items-end justify-center ${
      patientViewMode === 'mobile-frame' 
        ? 'absolute inset-0 bg-slate-900/60 backdrop-blur-xs overflow-hidden' 
        : 'fixed inset-0 sm:items-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm'
    } animate-in fade-in`}>
      <div className={`bg-white rounded-t-3xl ${
        patientViewMode === 'mobile-frame'
          ? 'w-full h-[90%] border-t border-slate-200'
          : 'sm:rounded-3xl max-w-md w-full h-[85vh] border border-slate-200'
      } flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-200`}>
        
        {/* Drawer Header */}
        <div className="p-4 bg-white border-b border-slate-200 text-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-black">
              <Sparkles className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-slate-900">Prancura AI Navigator</h3>
                <span className="text-[9px] font-bold bg-sky-50 text-sky-700 px-1.5 py-0.2 rounded border border-sky-200">
                  Slide 23 Safe AI
                </span>
              </div>
              <p className="text-[10px] text-slate-500">Healthcare Information &amp; Triage Navigation</p>
            </div>
          </div>
          <button
            onClick={() => setIsAiDrawerOpen(false)}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mandatory Medical Disclaimer (Slide 23) */}
        <div className="p-2.5 bg-amber-50/90 border-b border-amber-200 text-amber-900 text-[10px] flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
          <span>
            <strong>Medical Notice:</strong> Prancura AI does not provide autonomous diagnosis or prescriptions. Always consult a verified physician for medical decisions.
          </span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-sky-600 text-white'
                    : 'bg-teal-600 text-white shadow-xs'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div className={`max-w-[80%] space-y-2`}>
                <div
                  className={`p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-sky-600 text-white rounded-tr-xs'
                      : 'bg-slate-100 text-slate-800 rounded-tl-xs'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                </div>

                {/* Optional Action CTA */}
                {msg.action && (
                  <button
                    onClick={() => handleActionClick(msg.action)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-300 font-bold text-[11px] hover:bg-sky-100 transition-colors shadow-2xs"
                  >
                    <span>{msg.action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Prompt Suggestions */}
        <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-[10px] font-medium whitespace-nowrap hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend(input);
            }}
            placeholder="Describe your health question or symptom..."
            className="flex-1 px-3 py-2 rounded-xl bg-slate-100 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
          <button
            onClick={() => handleSend(input)}
            className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
