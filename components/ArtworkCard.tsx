
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Artwork } from '../types';
import { formatCurrency } from '../constants';

interface ArtworkCardProps {
  artwork: Artwork;
  onAddToCart?: (art: Artwork) => void;
  isAdmin?: boolean;
  onDelete?: (id: string) => void;
  onEdit?: (art: Artwork) => void;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork, onAddToCart, isAdmin, onDelete, onEdit }) => {
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      setAdding(true);
      onAddToCart(artwork);
      setTimeout(() => setAdding(false), 800);
    }
  };

  const handleCardClick = () => {
    if (!isAdmin) {
      navigate(`/artwork/${artwork.id}`);
    }
  };

  const isAvailable = artwork.availability === 'available';

  return (
    <div
      onClick={handleCardClick}
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 ${!isAvailable ? 'opacity-75' : ''} ${!isAdmin ? 'cursor-pointer' : ''}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={artwork.imageUrl}
          alt={artwork.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-transform duration-700 ${isAvailable ? 'group-hover:scale-110' : 'grayscale'}`}
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent && !parent.querySelector('.img-fallback')) {
              const fallback = document.createElement('div');
              fallback.className = 'img-fallback w-full h-full flex flex-col items-center justify-center';
              fallback.style.cssText = 'background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 50%, #b0bec5 100%);';
              fallback.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg><span style="color:#94a3b8;font-size:11px;margin-top:8px;font-family:sans-serif;">Image unavailable</span>`;
              parent.appendChild(fallback);
            }
          }}
        />

        {/* Status badge */}
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm ${isAvailable ? 'bg-emerald-500 text-white' : 'bg-gray-400 text-white'
            }`}>
            {isAvailable ? 'Available' : 'Private Collection'}
          </span>
        </div>

        {/* View detail hint (non-admin only) */}
        {!isAdmin && isAvailable && (
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm text-slate-900 font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
              <i className="fas fa-eye text-xs" />
              View Details
            </div>
          </div>
        )}

        {/* Sold overlay */}
        {!isAvailable && !isAdmin && (
          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
            <span className="text-white font-bold text-xs uppercase tracking-[0.2em] border border-white/50 px-4 py-2 rounded backdrop-blur-sm">
              Acquired
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="serif text-base font-bold text-slate-900 truncate pr-2 leading-tight">{artwork.title}</h3>
          <span className={`font-bold whitespace-nowrap text-sm ${isAvailable ? 'text-slate-900' : 'text-slate-400 line-through'}`}>
            {formatCurrency(artwork.price)}
          </span>
        </div>
        <p className="text-gray-400 text-xs mb-3 italic truncate">by {artwork.artist}</p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
            {artwork.category} &bull; {artwork.year || new Date(artwork.createdAt).getFullYear()}
          </span>
          <div className="flex gap-1.5" onClick={e => e.stopPropagation()}>
            {isAdmin ? (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); onEdit?.(artwork); }}
                  title="Edit"
                  className="text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 p-2 rounded-lg transition-colors text-xs"
                >
                  <i className="fas fa-edit" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete?.(artwork.id); }}
                  title="Delete"
                  className="text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 p-2 rounded-lg transition-colors text-xs"
                >
                  <i className="fas fa-trash" />
                </button>
              </>
            ) : isAvailable ? (
              <button
                onClick={handleAdd}
                disabled={adding}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${adding
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-700'
                  }`}
              >
                {adding ? (
                  <><i className="fas fa-check" /> Added</>
                ) : (
                  <><i className="fas fa-cart-plus" /> Cart</>
                )}
              </button>
            ) : (
              <span className="text-slate-400 text-[9px] font-bold tracking-tight uppercase">Authentic Asset</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;
