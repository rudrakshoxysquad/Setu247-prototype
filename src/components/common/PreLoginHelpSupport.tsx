import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  LifeBuoy,
  HelpCircle,
  PhoneCall,
  MessageSquare,
  Mail,
  ChevronDown,
  ChevronUp,
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Headphones
} from 'lucide-react';
import { RequesterRole, TicketCategory, TicketPriority } from '../../types/support';

interface PreLoginFaqItem {
  q: string;
  a: string;
}

interface PreLoginHelpSupportProps {
  portalRole: RequesterRole;
  portalName: string;
  customFaqs?: PreLoginFaqItem[];
}

export const PreLoginHelpSupport: React.FC<PreLoginHelpSupportProps> = ({
  portalRole,
  portalName,
  customFaqs
}) => {
  const { createTicket, showToast } = usePlatform();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFaqs, setShowFaqs] = useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<TicketCategory>('Technical');
  const [priority, setPriority] = useState<TicketPriority>('High');
  const [message, setMessage] = useState('');
  const [submittedTicketNo, setSubmittedTicketNo] = useState<string | null>(null);

  // Default role-specific FAQs if none provided
  const getDefaultFaqs = (): PreLoginFaqItem[] => {
    switch (portalRole) {
      case 'doctor':
        return [
          {
            q: 'How long does National Medical Council (NMC) verification take?',
            a: 'State Medical Council and NMC registration numbers are verified via automated API check within 2-4 hours. You can track your verification ticket anytime.'
          },
          {
            q: 'What should I do if I did not receive my login OTP?',
            a: 'Ensure your registered mobile number is active. If the OTP is delayed over 60 seconds, tap "Ask for Support" below to request an instant bypass or SMS re-route.'
          },
          {
            q: 'What documents are required for digital practice onboarding?',
            a: 'A scanned copy of your State Medical Council registration certificate, MBBS/MD degree certificate, and a valid government photo ID (Aadhaar / Passport).'
          }
        ];
      case 'clinic':
        return [
          {
            q: 'How can our polyclinic add multiple branches?',
            a: 'Once your head-office clinic account is created, you can add unlimited regional branches, associate doctors, and configure shared lab rooms in the Branch Manager.'
          },
          {
            q: 'What is the ABDM Health Facility Registry (HFR) requirement?',
            a: 'All partner clinics require an active HFR ID to exchange electronic prescriptions and ABDM health records legally under National Health Authority guidelines.'
          }
        ];
      case 'hospital':
        return [
          {
            q: 'How do hospital staff and nursing officers obtain access credentials?',
            a: 'Hospital accounts require Medical Superintendent or IT Administrator pre-authorization. For emergency assistance or password reset, use the pre-login ticket form below.'
          },
          {
            q: 'How does emergency ER trauma bypass work during login downtime?',
            a: 'Emergency triage terminals maintain emergency offline fallback tokens to ensure zero patient care disruption during network fluctuations.'
          }
        ];
      case 'laboratory':
      case 'radiology':
        return [
          {
            q: 'What accreditations are required for diagnostic lab onboarding?',
            a: 'NABL accreditation certificates and AERB compliance approvals (for CT/X-Ray) are verified prior to activating live patient bookings.'
          },
          {
            q: 'How are phlebotomist mobile app logins created?',
            a: 'Lab administrators configure phlebotomist accounts from the Staff Roster. Field technicians receive instant SMS activation links.'
          }
        ];
      case 'pharmacy':
        return [
          {
            q: 'What drug licenses are required for e-prescription fulfillment?',
            a: 'Valid Retail Drug License (Form 20 / 21) issued by the State Drugs Control Department is required to fulfill doctor prescriptions.'
          },
          {
            q: 'Can a pharmacy operate without biometric authentication?',
            a: 'Under ABDM guidelines, dispensing schedule H/X drugs requires registered pharmacist login verification for regulatory audit trails.'
          }
        ];
      case 'ambulance':
      case 'paramedic':
        return [
          {
            q: 'How is ambulance vehicle GPS tracking authenticated?',
            a: 'Vehicles authenticate using the designated Vehicle Registration Number and Driver/Paramedic Duty ID synced to the 108 Emergency Grid.'
          },
          {
            q: 'What to do if field mobile data signal is weak during login?',
            a: 'The responder terminal maintains an emergency fallback mode that caches vitals locally and transmits them upon cell tower reconnection.'
          }
        ];
      case 'equipment':
        return [
          {
            q: 'Who can register as a medical equipment supplier?',
            a: 'Certified biomedical equipment vendors, hospitals with surplus devices, and verified charitable healthcare trusts can register inventory.'
          }
        ];
      case 'admin':
        return [
          {
            q: 'How is Super Admin Two-Factor Authentication (2FA) enforced?',
            a: 'Super Admin and Compliance roles require hardware security key or TOTP authenticator app verification. Direct bypass is prohibited.'
          }
        ];
      default:
        // Citizen / Patient
        return [
          {
            q: 'What if I do not receive the 4-digit login OTP?',
            a: 'Check that your 10-digit mobile number is entered correctly. In our prototype environment, you can use the instant demo code "8849" to proceed immediately.'
          },
          {
            q: 'Can I log in using my 14-digit Ayushman Bharat ABHA ID?',
            a: 'Yes! Select "ABHA Login" to authenticate using your National Health ID or registered Aadhaar-linked mobile number.'
          },
          {
            q: 'Is my medical data confidential and safe?',
            a: 'All consultations, prescriptions, and health records are encrypted under ABDM Level-4 security standards and shared only with your explicit OTP consent.'
          }
        ];
    }
  };

  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : getDefaultFaqs();

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      showToast('warning', 'Missing Information', 'Please provide your name and describe your issue.');
      return;
    }

    const ticket = createTicket({
      userName: name.trim(),
      userRole: portalRole,
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
      userEmail: email.trim() || `${name.toLowerCase().replace(/\s+/g, '')}@prelogin.inquiry`,
      userPhone: phone.trim() || '+91 98000 00000',
      category,
      priority,
      status: 'Open',
      assignedTo: 'Tier-1 Help Desk',
      description: message.trim(),
      subject: `[Pre-Login] ${category} Inquiry from ${name.trim()} (${portalName})`,
      initialMessage: `Pre-Login Support Request from ${portalName} Authentication Page:\n\nContact Email: ${email || 'Not provided'}\nContact Phone: ${phone || 'Not provided'}\n\nDescription:\n${message.trim()}`
    });

    setSubmittedTicketNo(ticket.ticketNumber);
    showToast('success', 'Support Request Created', `Ticket ${ticket.ticketNumber} registered. Our 24/7 desk is alerted.`);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmittedTicketNo(null);
    setIsModalOpen(false);
  };

  return (
    <div className="mt-5 pt-4 border-t border-slate-200/80">
      {/* Help Section Card */}
      <div className="bg-gradient-to-br from-slate-50 to-sky-50/40 rounded-2xl p-4 border border-slate-200 text-slate-800 space-y-3 shadow-2xs">
        
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold flex-shrink-0">
              <Headphones className="w-4 h-4 text-sky-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 leading-tight">
                Need Help with Login or Registration?
              </h4>
              <p className="text-[11px] text-slate-500">
                24/7 dedicated support for {portalName} before login
              </p>
            </div>
          </div>

          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Desk Online (15m SLA)
          </span>
        </div>

        {/* Action Buttons Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-2xs cursor-pointer group"
          >
            <LifeBuoy className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
            <span>Ask for Support</span>
          </button>

          <a
            href="tel:18008897726"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-all cursor-pointer"
            title="Call 24/7 Toll-Free Support"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
            <span>1800-889-PRAN</span>
          </a>

          <button
            type="button"
            onClick={() => setShowFaqs(!showFaqs)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-all cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
            <span>{showFaqs ? 'Hide FAQs' : 'View Quick FAQs'}</span>
            {showFaqs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expandable FAQs Accordion */}
        {showFaqs && (
          <div className="pt-2 border-t border-slate-200/70 space-y-2 animate-in fade-in duration-150">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Common Questions for {portalName}:
            </span>
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200/80 overflow-hidden text-xs"
              >
                <button
                  type="button"
                  onClick={() => setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx)}
                  className="w-full text-left p-2.5 font-bold text-slate-800 flex items-center justify-between gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="text-[11px] leading-tight">{faq.q}</span>
                  {expandedFaqIndex === idx ? (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaqIndex === idx && (
                  <div className="p-2.5 pt-0 text-[11px] text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pre-Login Support Ticket Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-6 animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-200">
                  <LifeBuoy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    Ask for Help & Support
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Pre-login assistance for {portalName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedTicketNo ? (
              /* Success State */
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-mono">
                    TICKET REF #{submittedTicketNo}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-2">
                    Support Ticket Dispatched!
                  </h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto mt-1 leading-relaxed">
                    Our 24/7 dedicated support desk has received your pre-login inquiry. An authorized support officer will contact you via phone or email shortly.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target Response SLA:</span>
                    <span className="font-bold text-slate-800">Under 15 Minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Helpline Backup:</span>
                    <span className="font-semibold text-sky-700">1800-889-PRAN (Toll-Free)</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  Close & Return to Login
                </button>
              </div>
            ) : (
              /* Ticket Creation Form */
              <form onSubmit={handleTicketSubmit} className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Rajesh Kumar / Pooja Sharma"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@example.com"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Problem Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as TicketCategory)}
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:bg-white focus:border-sky-500 focus:outline-none"
                    >
                      <option value="Technical">Login / OTP Issue</option>
                      <option value="General Inquiry">Registration / Verification</option>
                      <option value="Billing & Refund">Billing / Payment Issue</option>
                      <option value="Provider Dispute">Credential Re-authorization</option>
                      <option value="Prescription Issue">ABHA / Aadhaar Linking</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Priority Level
                    </label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as TicketPriority)}
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:bg-white focus:border-sky-500 focus:outline-none"
                    >
                      <option value="Urgent">Urgent (Trauma / Critical)</option>
                      <option value="High">High (Login Blocked)</option>
                      <option value="Medium">Medium (General Help)</option>
                      <option value="Low">Low (Inquiry)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    What can we help you with? *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe what happened: e.g. Did not receive OTP, Council ID pending verification, need supervisor password reset..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Pre-Login Ticket</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
