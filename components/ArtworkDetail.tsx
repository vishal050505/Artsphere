
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Artwork, User } from '../types';
import { api } from '../services/apiService';
import { formatCurrency } from '../constants';

interface ArtworkDetailProps {
  onAddToCart: (art: Artwork) => void;
  user: User | null;
}

const ArtworkDetail: React.FC<ArtworkDetailProps> = ({ onAddToCart, user }) => {
  const { id } = useParams<{ id: string }>();
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    api.getArtwork(id)
      .then(setArtwork)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
      
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (artwork) {
      setAdding(true);
      onAddToCart(artwork);
      setTimeout(() => setAdding(false), 800);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest animate-pulse">Retrieving Masterpiece...</p>
        </div>
      </div>
    );
  }

  if (error || !artwork) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6">
        <div className="w-20 h-20 bg-rose-50 rounded-3xl flex items-center justify-center mb-6 text-rose-500">
          <i className="fas fa-exclamation-triangle text-3xl" />
        </div>
        <h2 className="serif text-3xl font-bold text-slate-900 mb-2">Artwork Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">{error || "The artwork you are looking for doesn't exist or has been moved."}</p>
        <button 
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-700 transition-all shadow-lg hover:shadow-slate-200"
        >
          Return to Gallery
        </button>
      </div>
    );
  }

  const isAvailable = artwork.availability === 'available';

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Navigation Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <Link to="/" className="hover:text-slate-900 transition-colors">Gallery</Link>
          <i className="fas fa-chevron-right text-[8px]" />
          <span className="text-slate-400">{artwork.category}</span>
          <i className="fas fa-chevron-right text-[8px]" />
          <span className="text-slate-900">{artwork.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Section */}
        <div className="relative group">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gray-50 shadow-2xl shadow-slate-200 ring-1 ring-gray-100">
            <img 
              src={artwork.imageUrl} 
              alt={artwork.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          
          {/* Certificate Stamp */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center p-2 border-4 border-amber-50/50 backdrop-blur-sm">
             <div className="w-full h-full rounded-full border-2 border-dashed border-amber-200 flex flex-col items-center justify-center text-center">
                <i className="fas fa-certificate text-amber-500 text-xl mb-1"></i>
                <span className="text-[7px] font-black uppercase tracking-tighter text-slate-800 leading-tight">Certified<br/>Authentic</span>
             </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col pt-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                {artwork.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                isAvailable ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-500'
              }`}>
                {isAvailable ? 'Available for Acquisition' : 'In Private Collection'}
              </span>
            </div>
            
            <h1 className="serif text-5xl lg:text-6xl font-bold text-slate-900 mb-4 leading-tight">
              {artwork.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white text-lg font-serif">
                {artwork.artist.charAt(0)}
              </div>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-0.5">Artist</p>
                <p className="text-slate-900 font-bold text-lg">{artwork.artist}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-0.5">Year</p>
                <p className="text-slate-900 font-bold text-lg">{artwork.year || new Date(artwork.createdAt).getFullYear()}</p>
              </div>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="bg-slate-50 rounded-3xl p-8 mb-10 border border-slate-100">
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Acquisition Price</p>
                <p className="text-4xl font-bold text-slate-900">{formatCurrency(artwork.price)}</p>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Condition</p>
                <p className="text-sm font-bold text-slate-700">Excellent / Museum Grade</p>
              </div>
            </div>

            {isAvailable ? (
              <button 
                onClick={handleAddToCart}
                disabled={adding}
                className={`w-full py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3 shadow-xl ${
                  adding 
                  ? 'bg-emerald-500 text-white scale-[0.98]' 
                  : 'bg-slate-900 text-white hover:bg-slate-800 hover:shadow-slate-300 active:scale-[0.99]'
                }`}
              >
                {adding ? (
                  <>
                    <i className="fas fa-check-circle animate-bounce" />
                    Added to Collection
                  </>
                ) : (
                  <>
                    <i className="fas fa-shopping-bag" />
                    Acquire Artwork
                  </>
                )}
              </button>
            ) : (
              <button disabled className="w-full py-5 rounded-2xl bg-gray-200 text-gray-500 font-bold uppercase tracking-[0.2em] text-sm cursor-not-allowed">
                Piece Unavailable
              </button>
            )}
            
            <p className="mt-4 text-center text-[10px] text-slate-400 font-medium">
              <i className="fas fa-shield-alt mr-1.5" /> 
              Secure checkout & Insured white-glove shipping included
            </p>
          </div>

          {/* Details Tabs-like Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-4">The Narrative</h3>
              <p className="text-slate-600 leading-relaxed text-lg font-light italic">
                "{artwork.description}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
              <div>
                <h3 className="text-slate-900 text-xs font-bold uppercase tracking-widest mb-3">Specifications</h3>
                <ul className="text-gray-500 text-xs space-y-2">
                  <li><span className="font-bold text-slate-400">Medium:</span> Oil on Canvas</li>
                  <li><span className="font-bold text-slate-400">Dimensions:</span> 120 x 150 cm</li>
                  <li><span className="font-bold text-slate-400">Signature:</span> Hand-signed by artist</li>
                </ul>
              </div>
              <div>
                <h3 className="text-slate-900 text-xs font-bold uppercase tracking-widest mb-3">Provenance</h3>
                <ul className="text-gray-500 text-xs space-y-2">
                  <li><span className="font-bold text-slate-400">Origin:</span> Private Collection, Paris</li>
                  <li><span className="font-bold text-slate-400">Exhibitions:</span> Louvre 2024</li>
                  <li><span className="font-bold text-slate-400">Authentication:</span> Blockchain Secured</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Featured Suggestion Section could go here */}
    </div>
  );
};

export default ArtworkDetail;
