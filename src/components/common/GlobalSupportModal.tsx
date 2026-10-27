import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  X,
  Headphones,
  LifeBuoy,
  ExternalLink,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { RequesterRole } from '../../types/support';

interface GlobalSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSupportModal: React.FC<GlobalSupportModalProps> = ({
  isOpen,
  onClose
}) => {
  const { role, setRole } = usePlatform();

  if (!isOpen) return null;

  // Map portal userRole to RequesterRole
  const currentRequesterRole: RequesterRole = (() => {
    switch (role) {
      case 'patient': return 'patient';
      case 'doctor': return 'doctor';
      case 'clinic': return 'clinic';
      case 'hospital': return 'hospital';
      case 'laboratory': return 'laboratory';
      case 'radiology': return 'radiology';
      case 'pharmacy': return 'pharmacy';
      case 'bloodbank': return 'bloodbank';
      case 'ambulance': return 'ambulance';
      case 'paramedic': return 'paramedic';
      case 'equipment': return 'equipment';
      default: return 'patient';
    }
  })();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in zoom-in-95">
        
        {/* Top Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-sky-700 via-sky-800 to-slate-900 text-white flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Headphones className="w-5 h-5 text-sky-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">
                  Prancura Support & Help Desk
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  24/7 Active
                </span>
              </div>
              <p className="text-[11px] text-sky-200">
                Active interface: <strong className="capitalize">{role} Portal</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setRole('support');
                onClose();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              title="Open full Dedicated Support Portal view"
            >
              <span>Full Support Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Embedded User Support Center */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50">
          <UserSupportCenter
            userRole={currentRequesterRole}
            onBack={onClose}
          />
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 flex-shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted Ticket Telemetry • ABDM Aligned</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Toll-Free Helpline:</span>
            <strong className="text-slate-800">1800-889-PRAN (7726)</strong>
          </div>
        </div>

      </div>
    </div>
  );
};

