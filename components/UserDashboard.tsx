
import React, { useState, useEffect } from 'react';
import { User, Order } from '../types';
import { api } from '../services/apiService';
import { formatCurrency } from '../constants';

interface UserDashboardProps {
  user: User | null;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user) {
      api.getOrdersByUser(user.id).then(setOrders).catch(() => setOrders([]));
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="serif text-4xl font-bold text-slate-900 mb-2">Private Collection</h1>
          <p className="text-gray-500">Secure record of your acquired masterpieces.</p>
        </div>
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
          <span className="text-xl font-bold text-slate-900 uppercase">{user.username.charAt(0)}</span>
        </div>
      </div>

      {orders.length > 0 ? (
        <div className="grid grid-cols-1 gap-8">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
              <div className="bg-gray-50 px-8 py-4 flex flex-wrap justify-between items-center border-b border-gray-100 gap-4">
                <div className="flex gap-8">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ref ID</p>
                    <p className="text-sm font-bold text-slate-900">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date of Entry</p>
                    <p className="text-sm font-bold text-slate-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verification</p>
                    <p className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                      <i className="fas fa-check-circle"></i> Authenticated
                    </p>
                  </div>
                  {order.payment && (
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payment</p>
                      <p className="text-sm font-bold text-slate-900 uppercase">{order.payment.method.replace('_', ' ')}</p>
                    </div>
                  )}
                </div>
                <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acquisition Value</p>
                    <p className="text-xl font-bold text-slate-900">{formatCurrency(order.totalPrice)}</p>
                </div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {order.items.map(item => (
                  <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
                    <img src={item.imageUrl} alt={item.title} className="w-16 h-16 object-cover rounded-xl shadow-sm" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-gray-500 text-xs">{item.artist}</p>
                      <p className="text-slate-900 text-xs font-bold mt-1">{formatCurrency(item.price)} (x{item.quantity})</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-box-open text-3xl"></i>
          </div>
          <h2 className="serif text-2xl font-bold text-slate-900 mb-2">Collection is Empty</h2>
          <p className="text-gray-500 mb-8">You haven't initiated any acquisitions yet.</p>
          <button 
            onClick={() => window.location.hash = '#/'} 
            className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-all shadow-lg"
          >
            Explore Gallery
          </button>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
