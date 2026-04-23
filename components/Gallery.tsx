
import React, { useState, useEffect } from 'react';
import { Artwork, User } from '../types';
import { api } from '../services/apiService';
import { ART_CATEGORIES } from '../constants';
import ArtworkCard from './ArtworkCard';

interface GalleryProps {
  onAddToCart: (art: Artwork) => void;
  user: User | null;
}

const Gallery: React.FC<GalleryProps> = ({ onAddToCart, user }) => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    api.getArtworks()
      .then(setArtworks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredArt = artworks
    .filter(art => filter === 'All' || art.category === filter)
    .filter(art => 
      art.title.toLowerCase().includes(search.toLowerCase()) || 
      art.artist.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="serif text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">Curation of <br/><span className="text-slate-400 italic">Masterful Art</span></h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
          Secure, handpicked masterpieces for the modern collector. All prices listed in Indian Rupees (₹).
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
          {ART_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                filter === cat 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' 
                : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-slate-900 transition-colors"></i>
            <input
              type="text"
              placeholder="Search artists or titles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl w-full sm:w-64 focus:ring-2 focus:ring-slate-900 outline-none transition-all text-sm font-medium"
            />
          </div>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-900 outline-none text-sm font-medium cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400 font-bold">
          <i className="fas fa-spinner fa-spin mr-2"></i> Loading gallery from MongoDB...
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-rose-50 text-rose-600 rounded-3xl font-bold">{error}</div>
      ) : filteredArt.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredArt.map(art => (
            <ArtworkCard 
              key={art.id} 
              artwork={art} 
              onAddToCart={onAddToCart}
              isAdmin={user?.role === 'admin'} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-ghost text-gray-300 text-2xl"></i>
          </div>
          <h3 className="serif text-2xl font-bold text-slate-900 mb-2">No masterpieces found</h3>
          <p className="text-gray-500">Adjust your filters or try a different search term.</p>
          <button 
            onClick={() => {setFilter('All'); setSearch('');}}
            className="mt-6 text-slate-900 font-bold underline decoration-2 underline-offset-4"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
