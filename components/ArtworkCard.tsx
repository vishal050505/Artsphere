
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

  const handleAdd = () => {
    if (onAddToCart) {
      setAdding(true);
      onAddToCart(artwork);
      setTimeout(() => setAdding(false), 800);
    }
  };

  const isAvailable = artwork.availability === 'available';

  return (
    <div className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 ${!isAvailable ? 'opacity-75' : ''}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={artwork.imageUrl}
          alt={artwork.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${isAvailable ? 'group-hover:scale-110' : 'grayscale'}`}
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            isAvailable ? 'bg-emerald-500 text-white' : 'bg-gray-400 text-white'
          }`}>
            {isAvailable ? 'Available' : 'Private Collection'}
          </span>
        </div>
        
        {onAddToCart && isAvailable && !isAdmin && (
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
            <button
              onClick={handleAdd}
              disabled={adding}
              className="bg-white text-slate-900 w-full py-4 rounded-xl font-bold shadow-lg hover:bg-slate-900 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
            >
              {adding ? <><i className="fas fa-check mr-2"></i>Added</> : 'Acquire Piece'}
            </button>
          </div>
        )}

        {!isAvailable && !isAdmin && (
          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
             <span className="text-white font-bold text-xs uppercase tracking-[0.2em] border border-white/50 px-4 py-2 rounded">Acquired</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <h3 className="serif text-xl font-bold text-slate-900 truncate pr-2">{artwork.title}</h3>
          <span className={`font-bold whitespace-nowrap ${isAvailable ? 'text-slate-900' : 'text-slate-400 line-through'}`}>
            {formatCurrency(artwork.price)}
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-4 italic">by {artwork.artist}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">{artwork.category}</span>
          <div className="flex gap-2">
            {isAdmin ? (
              <>
                <button 
                  onClick={() => onEdit?.(artwork)} 
                  title="Edit Masterpiece"
                  className="text-blue-500 hover:text-blue-700 bg-blue-50 p-2 rounded-lg transition-colors"
                >
                  <i className="fas fa-edit"></i>
                </button>
                <button 
                  onClick={() => onDelete?.(artwork.id)} 
                  title="Remove from Inventory"
                  className="text-rose-500 hover:text-rose-700 bg-rose-50 p-2 rounded-lg transition-colors"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </>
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
