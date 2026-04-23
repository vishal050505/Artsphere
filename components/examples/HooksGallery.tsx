import React, { useState, useEffect } from 'react';

interface Artwork {
  id: number;
  title: string;
  artist: string;
  price: number;
}

const HooksGallery: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Component mounted - useEffect with []');
    loadArtworks();
    return () => console.log('Component will unmount');
  }, []);

  useEffect(() => {
    console.log(`Filter changed to: ${filter}`);
  }, [filter]);

  useEffect(() => {
    document.title = `Gallery (${count} views)`;
  }, [count]);

  const loadArtworks = () => {
    setTimeout(() => {
      setArtworks([
        { id: 1, title: 'Sunset Dreams', artist: 'John Doe', price: 1200 },
        { id: 2, title: 'Ocean Waves', artist: 'Jane Smith', price: 1500 },
        { id: 3, title: 'Mountain Peak', artist: 'Bob Wilson', price: 1800 },
        { id: 4, title: 'City Lights', artist: 'Alice Brown', price: 2000 }
      ]);
      setLoading(false);
    }, 1000);
  };

  const filteredArtworks = artworks.filter(art =>
    art.title.toLowerCase().includes(filter.toLowerCase()) ||
    art.artist.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading artworks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-2 text-gray-800">Ex 3a: useState & useEffect Hooks</h2>
        <p className="text-gray-600 mb-8">Artwork Gallery with State Management</p>
        
        <div className="mb-6 flex gap-4 bg-white p-4 rounded-lg shadow">
          <input
            type="text"
            placeholder="🔍 Search artworks or artists..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
          >
            👁️ Views: {count}
          </button>
        </div>

        <div className="mb-4 text-sm text-gray-600 bg-blue-50 p-3 rounded">
          Showing {filteredArtworks.length} of {artworks.length} artworks
          {filter && ` (filtered by "${filter}")`}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map(art => (
            <div key={art.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{art.title}</h3>
                <p className="text-gray-600 mb-4">by {art.artist}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">${art.price}</span>
                  <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-xl text-gray-500">No artworks found matching "{filter}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HooksGallery;
