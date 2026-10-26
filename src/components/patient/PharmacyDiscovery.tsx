import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Pill, 
  Search, 
  Upload, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  FileText 
} from 'lucide-react';
import { MOCK_MEDICINES } from '../../mock/mockData';

export const PharmacyDiscovery: React.FC = () => {
  const { setPatientScreen, cart, addToCart, removeFromCart, clearCart, showToast } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [prescriptionUploaded, setPrescriptionUploaded] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filteredMeds = MOCK_MEDICINES.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const cartTotal = cart.reduce((acc, item) => acc + (item.medicine.price * item.quantity), 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
    showToast('success', 'Order Placed!', 'Medicines dispatched from nearest Prancura partner pharmacy.');
  };

  return (
    <div className="space-y-4 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPatientScreen('home')}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">Prancura E-Pharmacy</h2>
            <p className="text-[11px] text-slate-500">Genuine Medicines • 2-Hour Express Delivery</p>
          </div>
        </div>

        {/* Cart button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200"
        >
          <ShoppingBag className="w-5 h-5" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-sky-600 text-white text-[10px] font-bold flex items-center justify-center">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      {/* Prescription Quick Upload Card (Slide 13) */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-blue-950">Have a Doctor's Prescription?</h4>
            <p className="text-[11px] text-blue-700">Upload photo/PDF. Pharmacist will verify & pack.</p>
          </div>
        </div>
        <button
          onClick={() => {
            setPrescriptionUploaded(true);
            showToast('info', 'Prescription Uploaded', 'Verified with Dr. Priya Sharma’s recent e-Rx.');
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            prescriptionUploaded 
              ? 'bg-emerald-600 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {prescriptionUploaded ? '✓ Uploaded' : 'Upload Rx'}
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search medicines (Atorvastatin, Telmisartan, Vitamins)..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
      </div>

      {/* Medicine Grid */}
      <div className="grid grid-cols-2 gap-3">
        {filteredMeds.map((med) => (
          <div
            key={med.id}
            className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="h-28 rounded-xl bg-slate-100 overflow-hidden mb-2 relative">
                <img
                  src={med.imageUrl}
                  alt={med.name}
                  className="w-full h-full object-cover"
                />
                {med.requiresPrescription && (
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-600 text-white uppercase tracking-wider">
                    Rx Required
                  </span>
                )}
              </div>

              <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{med.name}</h4>
              <p className="text-[10px] text-slate-500">{med.manufacturer}</p>
              <p className="text-[10px] text-slate-400">{med.packageSize}</p>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold text-slate-900">₹{med.price}</span>
                <span className="text-[9px] text-slate-400 line-through ml-1">₹{med.originalPrice}</span>
              </div>
              <button
                onClick={() => addToCart(med)}
                className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                title="Add to Cart"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-5 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-200">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-sky-600" />
                <h3 className="font-bold text-slate-900 text-sm">Pharmacy Cart ({cart.length})</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-slate-400 p-1">
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                Your medicine cart is empty.
              </div>
            ) : (
              <div className="space-y-3 my-4 text-xs">
                {cart.map((item) => (
                  <div key={item.medicine.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="font-bold text-slate-900 truncate">{item.medicine.name}</p>
                      <p className="text-[10px] text-slate-500">₹{item.medicine.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">₹{item.medicine.price * item.quantity}</span>
                      <button
                        onClick={() => removeFromCart(item.medicine.id)}
                        className="text-rose-500 hover:text-rose-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Delivery details */}
                <div className="p-3 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-1">
                  <div className="flex items-center gap-1.5 text-sky-900 font-bold">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Express Delivery to: Flat 402, Indiranagar</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Estimated delivery: Today in 45 mins</p>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-between font-extrabold text-sm text-slate-900">
                  <span>Total Amount:</span>
                  <span>₹{cartTotal}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full mt-2 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Place Delivery Order (₹{cartTotal})</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Order Confirmation Screen */}
      {orderPlaced && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-3 shadow-2xl">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Medicine Order Dispatched!</h3>
            <p className="text-xs text-slate-500">
              Order #PRAN-MED-4412 is confirmed. Partner pharmacy is packing your verified items.
            </p>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-left">
              <p className="font-bold text-slate-800">Tracking: Rider Assigned</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Rider: Ramesh Kumar (+91 98450-XXXXX)</p>
            </div>
            <button
              onClick={() => {
                setOrderPlaced(false);
                setIsCartOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
