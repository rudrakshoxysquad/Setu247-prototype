import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Gift, 
  Share2, 
  Copy, 
  Check, 
  ArrowLeft, 
  Sparkles, 
  Users, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Phone, 
  Calendar, 
  Stethoscope, 
  Pill, 
  FlaskConical, 
  ChevronRight,
  TrendingUp,
  Tag,
  Clock,
  HeartHandshake
} from 'lucide-react';

export const PatientReferralRewards: React.FC = () => {
  const { 
    patientRewardPoints, 
    patientReferralCode, 
    userReferrals, 
    referAppToUser, 
    redeemPatientPoints, 
    setPatientScreen,
    showToast 
  } = usePlatform();

  const [copiedCode, setCopiedCode] = useState(false);
  const [friendName, setFriendName] = useState('');
  const [friendPhone, setFriendPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(patientReferralCode);
    setCopiedCode(true);
    showToast('info', 'Referral Code Copied', `Copied ${patientReferralCode} to clipboard.`);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = `Hey! I use Prancura for 24x7 doctor consultations, doorstep medicine delivery, and home lab tests. Sign up with my referral code ${patientReferralCode} and get ₹150 OFF on your first booking: https://prancura.health/join?ref=${patientReferralCode}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleInviteFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendName.trim()) {
      showToast('error', 'Please enter your friend\'s name', 'Name is required to send a personalized invite.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      referAppToUser(friendName.trim(), friendPhone.trim());
      setFriendName('');
      setFriendPhone('');
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('profile')}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Back to Profile"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Refer & Earn Rewards</h2>
            <p className="text-[11px] text-slate-500">Invite friends & family, earn healthcare points</p>
          </div>
        </div>
      </div>

      {/* Hero Points Wallet Card */}
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl p-5 shadow-elevated relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-white/15 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-100 flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5" />
              <span>Prancura Health Points Balance</span>
            </span>
            <div className="flex items-baseline gap-2">
              <h1 className="text-3xl font-black text-white">{patientRewardPoints.toLocaleString()}</h1>
              <span className="text-sm font-bold text-amber-100">Points</span>
            </div>
            <p className="text-[11px] text-white/90 font-medium">
              1 Point = ₹1.00 Healthcare Discount Value
            </p>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center flex-shrink-0 shadow-inner">
            <Sparkles className="w-7 h-7 text-amber-100" />
          </div>
        </div>

        {/* Quick referral value proposition badge */}
        <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs">
          <span className="text-[11px] text-amber-100 font-semibold">
            🎁 Give <strong>₹150 OFF</strong> • Get <strong>200 Points (₹200)</strong>
          </span>
          <span className="text-[10px] font-bold bg-white/25 px-2 py-0.5 rounded-full">
            Unlimited Invites
          </span>
        </div>
      </div>

      {/* Share Your Referral Code Card */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-sky-600" />
            <span>Your Exclusive Invite Code</span>
          </span>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Active
          </span>
        </div>

        {/* Big Code Pill with Copy Action */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-sky-300">
          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Referral Code</span>
            <p className="text-base font-black text-slate-900 tracking-wider font-mono">
              {patientReferralCode}
            </p>
          </div>

          <button
            onClick={handleCopyCode}
            className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
              copiedCode 
                ? 'bg-emerald-600 text-white' 
                : 'bg-sky-600 hover:bg-sky-500 text-white'
            }`}
          >
            {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>

        {/* Share buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleShareWhatsApp}
            className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share on WhatsApp</span>
          </button>
          
          <button
            onClick={handleCopyCode}
            className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Share Link</span>
          </button>
        </div>
      </div>

      {/* Interactive Friend Invite Simulator */}
      <div className="bg-gradient-to-r from-sky-50 via-teal-50 to-blue-50 rounded-3xl p-4 border border-sky-200/80 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-4 h-4 text-sky-700" />
          <h3 className="text-xs font-extrabold text-slate-900">Invite a Friend to Prancura</h3>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
          Enter a friend or family member's details. When they register, <strong>200 Points</strong> are automatically credited to your wallet!
        </p>

        <form onSubmit={handleInviteFriend} className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              placeholder="Friend's Name (e.g. Rahul)"
              className="w-full p-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <input
              type="tel"
              value={friendPhone}
              onChange={(e) => setFriendPhone(e.target.value)}
              placeholder="Mobile (+91...)"
              className="w-full p-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !friendName.trim()}
            className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Simulating Invite...' : 'Send Invite & Claim 200 Points'}</span>
          </button>
        </form>
      </div>

      {/* Redeem Health Points Benefits */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            Redeem Points for Healthcare
          </h3>
          <span className="text-[10px] text-slate-500 font-bold">
            Available: {patientRewardPoints} pts
          </span>
        </div>

        <div className="space-y-2">
          {[
            { 
              icon: Stethoscope, 
              color: 'text-sky-600 bg-sky-50', 
              title: '₹200 OFF Next Doctor Consultation', 
              pts: 200, 
              desc: 'Instant discount code applied on video or in-clinic visit' 
            },
            { 
              icon: Pill, 
              color: 'text-emerald-600 bg-emerald-50', 
              title: 'Free Express Medicine Delivery', 
              pts: 80, 
              desc: 'Waives ₹80 delivery fee on your next pharmacy order' 
            },
            { 
              icon: FlaskConical, 
              color: 'text-purple-600 bg-purple-50', 
              title: '₹150 OFF Pathology / Blood Tests', 
              pts: 150, 
              desc: 'Redeemable on Dr. Lal PathLabs, Metropolis & Apollo Labs' 
            },
            { 
              icon: Award, 
              color: 'text-amber-600 bg-amber-50', 
              title: '₹500 OFF Full Body Health Package', 
              pts: 500, 
              desc: 'Comprehensive 68-parameter preventive wellness check' 
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            const canAfford = patientRewardPoints >= item.pts;
            return (
              <div 
                key={idx}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{item.title}</p>
                    <p className="text-[10px] text-slate-500 truncate">{item.desc}</p>
                    <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100/80 px-1.5 py-0.2 rounded inline-block mt-0.5">
                      {item.pts} pts
                    </span>
                  </div>
                </div>

                <button
                  disabled={!canAfford}
                  onClick={() => redeemPatientPoints(item.pts, item.title)}
                  className="py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-white font-bold text-xs flex-shrink-0 cursor-pointer shadow-xs transition-all"
                >
                  Redeem
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Referral Activity History */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            Your Referred Friends ({userReferrals.length})
          </h3>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            +{(userReferrals.length * 200)} Total Pts
          </span>
        </div>

        <div className="space-y-2">
          {userReferrals.map((ref) => (
            <div 
              key={ref.id}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs"
            >
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">{ref.refereeName}</p>
                <p className="text-[10px] text-slate-500">{ref.refereePhone} • {ref.date}</p>
                <span className="text-[9px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>{ref.status}</span>
                </span>
              </div>

              <div className="text-right">
                <span className="font-extrabold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded text-xs">
                  +{ref.pointsAwarded} pts
                </span>
                <span className="block text-[9px] text-slate-400 mt-0.5">₹{ref.bonusDiscountGiven} OFF Given</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
