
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
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [upiId, setUpiId] = useState('');
  const [paymentError, setPaymentError] = useState('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    if (!user) {
      alert("Please login to proceed with the acquisition.");
      return;
    }
    if (cart.length === 0) return;
    setShowPayment(true);
    setPaymentError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;

    const cleanCardNumber = cardNumber.replace(/\D/g, '');
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      setPaymentError('Please enter a valid UPI ID, for example name@bank.');
      return;
    }
    if (paymentMethod !== 'upi' && (!cardholderName || cleanCardNumber.length < 12 || !expiry)) {
      setPaymentError('Please enter valid cardholder, card number, and expiry details.');
      return;
    }

    setCheckingOut(true);
    setPaymentError('');

    try {
      await api.createOrder(user, cart, total, {
        method: paymentMethod,
        cardholderName,
        cardNumber: cleanCardNumber,
        expiry,
        upiId,
      });

      setCart([]);
      setCheckingOut(false);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setPaymentError(err instanceof Error ? err.message : 'Payment could not be completed.');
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
                <span>{formatCurrency(total)}</span>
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

            <button
              onClick={handleCheckout}
              disabled={cart.length === 0 || checkingOut || showPayment}
              className={`w-full py-5 rounded-2xl font-bold text-white transition-all shadow-xl ${
                cart.length === 0 || checkingOut || showPayment
                ? 'bg-gray-300 cursor-not-allowed' 
                : 'bg-slate-900 hover:bg-slate-800 shadow-slate-200 active:scale-95'
              }`}
            >
              {showPayment ? 'Payment Details Open' : 'Finalize Acquisition'}
            </button>

            {showPayment && (
              <form onSubmit={handlePaymentSubmit} className="mt-8 border-t border-gray-100 pt-8 space-y-5">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Payment Option</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'upi', label: 'UPI' },
                      { value: 'credit_card', label: 'Credit' },
                      { value: 'debit_card', label: 'Debit' },
                    ].map((method) => (
                      <button
                        key={method.value}
                        type="button"
                        onClick={() => setPaymentMethod(method.value as PaymentMethod)}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                          paymentMethod === method.value
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-gray-100 bg-gray-50 text-gray-500'
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                {paymentMethod === 'upi' ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">UPI ID</label>
                    <input
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="collector@upi"
                      className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium"
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        value={cardholderName}
                        onChange={(e) => setCardholderName(e.target.value)}
                        className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Card Number</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Expiry</label>
                        <input
                          type="text"
                          required
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">CVV</label>
                        <input
                          type="password"
                          required
                          maxLength={4}
                          placeholder="***"
                          className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-[10px] text-gray-400 leading-relaxed">
                  Demo checkout stores only payment method, amount, time, transaction ID, UPI ID, or card last four digits in MongoDB. Full card numbers and CVV are not saved.
                </p>

                {paymentError && (
                  <div className="bg-rose-50 text-rose-600 p-3 rounded-xl text-xs font-bold">{paymentError}</div>
                )}

                <button
                  type="submit"
                  disabled={checkingOut}
                  className="w-full py-5 rounded-2xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-100 active:scale-95 disabled:bg-gray-300"
                >
                  {checkingOut ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fas fa-spinner fa-spin"></i> Processing Payment...
                    </span>
                  ) : (
                    `Pay ${formatCurrency(total)}`
                  )}
                </button>
              </form>
            )}
            
            <div className="mt-6 flex items-center justify-center gap-2 text-emerald-600 font-bold text-[10px] uppercase tracking-widest">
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
