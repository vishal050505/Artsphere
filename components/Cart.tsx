
import React, { useState } from 'react';
import { CartItem, PaymentMethod, User } from '../types';
import { api } from '../services/apiService';
import { formatCurrency } from '../constants';

interface CartProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  user: User | null;
}

const Cart: React.FC<CartProps> = ({ cart, setCart, user }) => {
  const [checkingOut, setCheckingOut] = useState(false);
  const [success, setSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  
  // Manual UPI state
  const [showManualUpi, setShowManualUpi] = useState(false);
  const [manualUpiTxnId, setManualUpiTxnId] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gstAmount = subtotal * 0.18;
  const total = subtotal + gstAmount;

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
    if (!user) {
      alert("Please login to proceed with the acquisition.");
      return;
    }
    if (cart.length === 0) return;
    
    setCheckingOut(true);
    setPaymentError('');

    try {
      // 1. Get Razorpay key
      const { key } = await api.getRazorpayKey();

      // 2. Create order on backend
      const orderAmount = total * 100; // Assuming total is in INR, convert to paise
      const razorpayOrder = await api.createRazorpayOrder(orderAmount);

      // 3. Configure Razorpay options
      const options = {
        key: key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "ArtSphere Gallery",
        description: "Premium Artwork Acquisition",
        order_id: razorpayOrder.id,
        handler: async function (response: any) {
          try {
            // 4. Verify payment
            await api.verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            // 5. Create final order in our system
            await api.createOrder(user, cart, total, {
              method: 'credit_card', // Defaulting to credit_card for Razorpay transactions
              transactionId: response.razorpay_payment_id
            });

            setCart([]);
            setSuccess(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } catch (err) {
            setPaymentError(err instanceof Error ? err.message : 'Payment verification failed.');
          } finally {
            setCheckingOut(false);
          }
        },
        prefill: {
          name: user.username,
          email: `${user.username}@artsphere.com`,
          contact: "9999999999",
          method: "upi"
        },
        theme: {
          color: "#0f172a" // slate-900
        },
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay with UPI / QR Scanner",
                instruments: [
                  {
                    method: "upi"
                  }
                ]
              }
            },
            sequence: ["block.upi"],
            preferences: {
              show_default_blocks: true
            }
          }
        }
      };

      // 4. Open Razorpay
      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any){
        setPaymentError(`Payment failed: ${response.error.description}`);
        setCheckingOut(false);
      });
      rzp.open();

    } catch (err) {
      setPaymentError(err instanceof Error ? err.message : 'Could not initialize payment.');
      setCheckingOut(false);
    }
  };

  const handleManualUpiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (manualUpiTxnId.trim().length < 6) {
      setPaymentError("Please enter a valid Transaction ID from your UPI app.");
      return;
    }

    setCheckingOut(true);
    setPaymentError('');

    try {
      // Mock validation delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      await api.createOrder(user, cart, total, {
        method: 'upi',
        transactionId: manualUpiTxnId,
        upiId: 'manual@verified'
      });

      setCart([]);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setPaymentError(err instanceof Error ? err.message : 'Could not complete manual UPI payment.');
    } finally {
      setCheckingOut(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <i className="fas fa-check text-4xl"></i>
        </div>
        <h1 className="serif text-4xl font-bold text-slate-900 mb-4">Acquisition Complete</h1>
        <p className="text-gray-500 text-lg mb-10">
          Success! The selected pieces have been deducted from the gallery inventory and added to your private collection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.location.hash = '#/profile'} 
            className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:bg-slate-800 transition-all"
          >
            View My Collection
          </button>
          <button 
            onClick={() => window.location.hash = '#/'} 
            className="bg-white text-slate-900 border border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all"
          >
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h1 className="serif text-4xl font-bold text-slate-900 mb-2">My Acquisition List</h1>
          <p className="text-gray-500">Review your chosen masterpieces before finalizing.</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Collector</span>
          <p className="text-lg font-bold text-slate-900">@{user?.username || 'Guest'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.length > 0 ? (
            cart.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6 group hover:border-slate-200 transition-all">
                <img src={item.imageUrl} alt={item.title} className="w-24 h-24 object-cover rounded-2xl" />
                <div className="flex-1">
                  <h3 className="serif text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-gray-500 text-sm italic mb-2">by {item.artist}</p>
                  <p className="text-slate-900 font-bold">{formatCurrency(item.price)}</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 rounded-xl px-4 py-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-400 hover:text-slate-900 transition-colors">
                    <i className="fas fa-minus text-xs"></i>
                  </button>
                  <span className="font-bold w-6 text-center text-slate-900">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-400 hover:text-slate-900 transition-colors">
                    <i className="fas fa-plus text-xs"></i>
                  </button>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-rose-500 hover:bg-rose-50 p-3 rounded-full transition-colors opacity-0 group-hover:opacity-100">
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-shopping-bag text-gray-300"></i>
              </div>
              <p className="text-gray-400 italic font-medium">Your acquisition list is currently empty.</p>
              <button onClick={() => window.location.hash = '#/'} className="mt-6 text-slate-900 font-bold underline">Explore Masterpieces</button>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
            <h2 className="serif text-2xl font-bold mb-8">Acquisition Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500">
                <span>Items Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>GST (18%)</span>
                <span>{formatCurrency(gstAmount)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping & Insurance</span>
                <span className="text-emerald-500 font-medium">Complimentary</span>
              </div>
              <div className="h-px bg-gray-100 my-4"></div>
              <div className="flex justify-between text-slate-900 text-xl font-bold">
                <span>Total Payable</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            {paymentError && (
              <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-sm font-bold mb-6 flex items-center gap-3">
                <i className="fas fa-exclamation-circle"></i>
                {paymentError}
              </div>
            )}

            {!showManualUpi ? (
              <div className="space-y-3">
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0 || checkingOut}
                  className={`w-full py-5 rounded-2xl font-bold text-white transition-all shadow-xl flex items-center justify-center gap-2 ${
                    cart.length === 0 || checkingOut
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-slate-900 hover:bg-slate-800 shadow-slate-200 active:scale-95'
                  }`}
                >
                  {checkingOut ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Initializing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-credit-card"></i> Pay via Razorpay (Cards / Netbanking)
                    </>
                  )}
                </button>
                
                <button
                  onClick={() => setShowManualUpi(true)}
                  disabled={cart.length === 0 || checkingOut}
                  className={`w-full py-5 rounded-2xl font-bold transition-all border-2 flex items-center justify-center gap-2 ${
                    cart.length === 0 || checkingOut
                    ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'border-emerald-600 text-emerald-600 hover:bg-emerald-50 active:scale-95'
                  }`}
                >
                  <i className="fas fa-qrcode"></i> Pay via Direct UPI / QR Scan
                </button>
              </div>
            ) : (
              <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100 text-center animate-fade-in">
                <h3 className="font-bold text-slate-900 mb-2">Scan to Pay {formatCurrency(total)}</h3>
                <p className="text-xs text-emerald-700 mb-6">Open any UPI app (GPay, PhonePe, Paytm) to scan and pay.</p>
                
                <div className="bg-white p-4 rounded-2xl shadow-sm inline-block mb-6">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=artsphere@okaxis&pn=ArtSphere%20Gallery&am=${total}&cu=INR`} 
                    alt="UPI QR Code" 
                    className="w-40 h-40"
                  />
                </div>

                <form onSubmit={handleManualUpiSubmit} className="space-y-4">
                  <div className="text-left">
                    <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2">
                      Transaction ID (UTR)
                    </label>
                    <input
                      type="text"
                      required
                      value={manualUpiTxnId}
                      onChange={(e) => setManualUpiTxnId(e.target.value)}
                      placeholder="e.g. 312345678901"
                      className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowManualUpi(false)}
                      disabled={checkingOut}
                      className="flex-1 py-3 rounded-xl font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 transition-colors text-sm disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={checkingOut}
                      className="flex-[2] py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-all text-sm active:scale-95 disabled:bg-gray-300"
                    >
                      {checkingOut ? 'Verifying...' : 'Verify Payment'}
                    </button>
                  </div>
                </form>
              </div>
            )}
            
            <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
              <i className="fas fa-shield-alt"></i>
              <span>Authenticity Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
