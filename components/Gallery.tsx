
import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  const collectionRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    api.getArtworks()
      .then(setArtworks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    // Trigger hero animation
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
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

  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateScrollButtons = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  const slide = (dir: 'left' | 'right') => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 340 : -340, behavior: 'smooth' });
    setTimeout(updateScrollButtons, 350);
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollButtons);
    updateScrollButtons();
    return () => el.removeEventListener('scroll', updateScrollButtons);
  }, [filteredArt, updateScrollButtons]);

  return (
    <div>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background with parallax-like dark overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1800&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        {/* Hero content */}
        <div
          className={`relative z-10 text-center px-6 max-w-4xl mx-auto transition-all duration-1000 ease-out ${
            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p
            className="text-amber-400 text-xs font-bold uppercase tracking-[0.45em] mb-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Curated Excellence
          </p>
          <h1
            className="text-white font-bold mb-6 leading-tight"
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2.8rem, 7vw, 6rem)',
            }}
          >
            Discover the Art<br />of Tomorrow.
          </h1>
          <p className="text-white/60 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto font-light">
            An exclusive collection of contemporary masterpieces,<br className="hidden md:block" />
            tailored for the modern collector.
          </p>
          <button
            onClick={scrollToCollection}
            className="inline-flex items-center gap-3 px-8 py-4 font-bold text-xs uppercase tracking-[0.25em] border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-100"
            style={{
              background: '#b8860b',
              borderColor: '#b8860b',
              color: '#fff',
              boxShadow: '0 8px 32px rgba(184,134,11,0.3)',
            }}
          >
            <i className="fas fa-compass text-sm" />
            Explore Collection
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
          <span className="text-[9px] uppercase tracking-widest font-semibold">Scroll</span>
          <i className="fas fa-chevron-down text-xs" />
        </div>
      </div>

      {/* ═══════════════════════ COLLECTION ═══════════════════════ */}
      <div ref={collectionRef} className="bg-white">
        {/* Sticky filter bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Category pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide w-full sm:w-auto">
              {ART_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                    filter === cat
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search + Sort */}
            <div className="flex gap-3 w-full sm:w-auto shrink-0">
              <div className="relative flex-1 sm:w-52">
                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
                <input
                  type="text"
                  placeholder="Search artists or titles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-xs font-bold text-gray-600 focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer shrink-0"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section heading */}
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-6 flex items-end justify-between">
          <div>
            <p className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-1">
              {filter === 'All' ? 'Full Collection' : filter}
            </p>
            <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              {loading ? 'Loading…' : `${filteredArt.length} Works`}
            </h2>
          </div>
          {!loading && filteredArt.length > 0 && (
            <div className="flex gap-2">
              <button
                onClick={() => slide('left')}
                disabled={!canScrollLeft}
                className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all ${
                  canScrollLeft
                    ? 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
                    : 'border-gray-200 text-gray-200 cursor-default'
                }`}
              >
                <i className="fas fa-chevron-left" />
              </button>
              <button
                onClick={() => slide('right')}
                disabled={!canScrollRight}
                className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all ${
                  canScrollRight
                    ? 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
                    : 'border-gray-200 text-gray-200 cursor-default'
                }`}
              >
                <i className="fas fa-chevron-right" />
              </button>
            </div>
          )}
        </div>

        {/* ── Slider ── */}
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">Loading gallery…</p>
            </div>
          </div>
        ) : error ? (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-8 text-center text-rose-600 font-bold">{error}</div>
          </div>
        ) : filteredArt.length > 0 ? (
          <div className="relative pb-16">
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto px-6 pb-4 scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredArt.map(art => (
                <div key={art.id} className="flex-none w-[280px] sm:w-[300px]">
                  <ArtworkCard
                    artwork={art}
                    onAddToCart={onAddToCart}
                    isAdmin={user?.role === 'admin'}
                  />
                </div>
              ))}
            </div>

            {/* Fade edges */}
            <div className="absolute top-0 left-0 bottom-4 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-6 py-24 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-ghost text-gray-300 text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              No masterpieces found
            </h3>
            <p className="text-gray-400 mb-6">Try adjusting your filters or search term.</p>
            <button
              onClick={() => { setFilter('All'); setSearch(''); }}
              className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* ═══════════════════════ FOOTER / INFO ═══════════════════════ */}
        <div className="bg-[#0a0a0a] text-white pt-20 pb-12 mt-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
            
            {/* About Us */}
            <div>
              <h3 className="text-amber-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">About Us</h3>
              <div className="text-white/60 text-sm leading-relaxed space-y-4">
                <p>
                  ArtSphere is a premier digital gallery dedicated to bridging the gap between historical masterpieces and contemporary collectors. We believe that true art transcends time.
                </p>
                <p>
                  Every piece in our collection is meticulously curated, verified for authenticity, and presented with the respect it deserves.
                </p>
              </div>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-amber-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Contact Us</h3>
              <ul className="text-white/60 text-sm space-y-4">
                <li className="flex items-start gap-3">
                  <i className="fas fa-map-marker-alt mt-1 text-white/40" />
                  <span>128 Gallery Row, Art District<br/>Metropolis, NY 10012</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fas fa-envelope text-white/40" />
                  <a href="mailto:curator@artsphere.com" className="hover:text-amber-400 transition-colors">curator@artsphere.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fas fa-phone text-white/40" />
                  <span>+1 (555) 019-8273</span>
                </li>
              </ul>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-amber-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">FAQ</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-white/90 text-sm font-bold mb-1">How is authenticity verified?</h4>
                  <p className="text-white/50 text-xs leading-relaxed">Each artwork comes with a physical certificate of authenticity, verified by independent art historians and registered on the global registry.</p>
                </div>
                <div>
                  <h4 className="text-white/90 text-sm font-bold mb-1">What is the delivery process?</h4>
                  <p className="text-white/50 text-xs leading-relaxed">We use climate-controlled, white-glove art logistics for global shipping. Delivery is fully insured.</p>
                </div>
              </div>
            </div>

          </div>
          
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-white/40 text-[10px] uppercase tracking-wider">
            <p>&copy; {new Date().getFullYear()} ArtSphere. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-amber-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
