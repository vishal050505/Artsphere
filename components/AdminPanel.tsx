
import React, { useState, useEffect } from 'react';
import { Artwork, Order, UserRole, User } from '../types';
import { api } from '../services/apiService';
import { ART_CATEGORIES, formatCurrency } from '../constants';
import { generateArtDescription } from '../services/geminiService';
import ArtworkCard from './ArtworkCard';

const AdminPanel: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentArt, setCurrentArt] = useState<Partial<Artwork>>({
    title: '', artist: '', description: '', price: 0, category: 'Painting', imageUrl: 'https://picsum.photos/seed/' + Math.random() + '/800/1000', availability: 'available'
  });
  const [loadingAI, setLoadingAI] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getArtworks(), api.getOrders(), api.getUsers()])
      .then(([artworkData, orderData, userData]) => {
        setArtworks(artworkData);
        setOrders(orderData);
        setUsers(userData);
      })
      .catch((err) => setError(err.message));
  }, []);

  const handleSave = async () => {
    setSaveStatus('saving');
    setError('');

    try {
      const saved = await api.saveArtwork(currentArt);
      setArtworks(prev => (
        isEditing
          ? prev.map(a => a.id === saved.id ? saved : a)
          : [saved, ...prev]
      ));
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus('idle');
        resetForm();
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save artwork.');
      setSaveStatus('idle');
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentArt({ title: '', artist: '', description: '', price: 0, category: 'Painting', imageUrl: 'https://picsum.photos/seed/' + Math.random() + '/800/1000', availability: 'available' });
  };

  const handleEdit = (art: Artwork) => {
    setIsEditing(true);
    setCurrentArt(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to remove this piece from inventory?")) {
      await api.deleteArtwork(id);
      setArtworks(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleAIGenerate = async () => {
    if (!currentArt.title) return alert("Please enter a title first.");
    setLoadingAI(true);
    const desc = await generateArtDescription(currentArt.title, currentArt.category || 'Painting');
    setCurrentArt({ ...currentArt, description: desc });
    setLoadingAI(false);
  };

  const totalSales = orders.reduce((acc, o) => acc + o.totalPrice, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="serif text-4xl font-bold text-slate-900 mb-2">Curator's Dashboard</h1>
        <p className="text-gray-500">Master inventory management and financial tracking.</p>
      </div>

      {error && (
        <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-sm font-bold mb-8 border border-rose-100">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Sales (INR)</p>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalSales)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Inventory Count</p>
          <p className="text-3xl font-bold text-slate-900">{artworks.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Unique Collectors</p>
          <p className="text-3xl font-bold text-slate-900">{users.filter(u => u.role === UserRole.USER).length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Gallery Status</p>
          <p className="text-sm font-bold text-emerald-500 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span> Live & Reliable
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
            <h2 className="serif text-2xl font-bold mb-6">{isEditing ? 'Modify Artwork' : 'Curate New Asset'}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Title</label>
                <input
                  type="text"
                  value={currentArt.title}
                  onChange={(e) => setCurrentArt({...currentArt, title: e.target.value})}
                  className="w-full border-gray-200 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Artist Name</label>
                <input
                  type="text"
                  value={currentArt.artist}
                  onChange={(e) => setCurrentArt({...currentArt, artist: e.target.value})}
                  className="w-full border-gray-200 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={currentArt.price}
                    onChange={(e) => setCurrentArt({...currentArt, price: Number(e.target.value)})}
                    className="w-full border-gray-200 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Category</label>
                  <select
                    value={currentArt.category}
                    onChange={(e) => setCurrentArt({...currentArt, category: e.target.value})}
                    className="w-full border-gray-200 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 outline-none transition-all"
                  >
                    {ART_CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Story / Desc</label>
                  <button onClick={handleAIGenerate} disabled={loadingAI} className="text-[10px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <i className={`fas ${loadingAI ? 'fa-spinner fa-spin' : 'fa-magic'}`}></i> AI ASSIST
                  </button>
                </div>
                <textarea
                  value={currentArt.description}
                  onChange={(e) => setCurrentArt({...currentArt, description: e.target.value})}
                  className="w-full border-gray-200 border rounded-xl px-4 py-3 h-32 focus:ring-2 focus:ring-slate-900 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Image URL</label>
                <input
                  type="text"
                  value={currentArt.imageUrl}
                  onChange={(e) => setCurrentArt({...currentArt, imageUrl: e.target.value})}
                  className="w-full border-gray-200 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 outline-none"
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  onClick={handleSave}
                  disabled={saveStatus !== 'idle'}
                  className={`flex-1 text-white font-bold py-4 rounded-xl shadow-lg transition-all ${saveStatus === 'success' ? 'bg-emerald-500' : 'bg-slate-900 hover:bg-slate-800'}`}
                >
                  {saveStatus === 'saving' ? <i className="fas fa-spinner fa-spin"></i> : saveStatus === 'success' ? 'Synchronized!' : isEditing ? 'Update Piece' : 'Commit to Gallery'}
                </button>
                {isEditing && (
                  <button onClick={resetForm} className="px-6 py-4 bg-gray-100 text-gray-500 font-bold rounded-xl hover:bg-gray-200 transition-all">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h2 className="serif text-2xl font-bold mb-6">Inventory Management</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {artworks.map(art => (
                  <ArtworkCard key={art.id} artwork={art} isAdmin={true} onDelete={handleDelete} onEdit={handleEdit} />
                ))}
              </div>
           </div>

           <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h2 className="serif text-2xl font-bold mb-6">Acquisition History</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-50">
                      <th className="pb-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">ID</th>
                      <th className="pb-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Collector</th>
                      <th className="pb-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Net Value</th>
                      <th className="pb-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Payment</th>
                      <th className="pb-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.map(order => (
                      <tr key={order.id} className="group hover:bg-gray-50 transition-colors">
                        <td className="py-4 text-sm font-medium text-slate-600">#{order.id}</td>
                        <td className="py-4 text-sm font-medium text-slate-900">@{order.username}</td>
                        <td className="py-4 text-sm font-bold text-slate-900">{formatCurrency(order.totalPrice)}</td>
                        <td className="py-4 text-sm text-slate-500 uppercase">{order.payment?.method.replace('_', ' ') || 'N/A'}</td>
                        <td className="py-4 text-sm text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-gray-400 italic">No acquisitions recorded yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
