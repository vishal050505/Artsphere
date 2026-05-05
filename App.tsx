
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User, Artwork, CartItem, UserRole } from './types';
import { storage } from './services/storageService';
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';
import AdminPanel from './components/AdminPanel';
import Cart from './components/Cart';
import UserDashboard from './components/UserDashboard';
import Login from './components/Login';
import ArtworkDetail from './components/ArtworkDetail';
import Register from './components/Register';
import StatefulCounter from './components/examples/StatefulCounter';
import StatelessDisplay from './components/examples/StatelessDisplay';
import HooksGallery from './components/examples/HooksGallery';
import AdvancedHooks from './components/examples/AdvancedHooks';
import ExamplesIndex from './components/examples/ExamplesIndex';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const session = storage.getSession();
    if (session) setUser(session);

    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => window.clearTimeout(splashTimer);
  }, []);

  const login = (userData: User) => {
    storage.setSession(userData);
    setUser(userData);
  };

  const logout = () => {
    storage.setSession(null);
    setUser(null);
    setCart([]);
  };

  const addToCart = (artwork: Artwork) => {
    if (!user) {
      alert("Please login to add artworks to your acquisition list.");
      window.location.hash = '#/login';
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === artwork.id);
      if (existing) {
        return prev.map(item => item.id === artwork.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...artwork, quantity: 1 }];
    });
  };

  return (
    <Router>
      {showSplash && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 text-white animate-[splashFade_3s_ease-in-out_forwards]">
          <div className="text-center animate-[splashRise_3s_ease-in-out_forwards]">
            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-slate-950 shadow-2xl shadow-white/10">
              <i className="fas fa-palette text-4xl"></i>
            </div>
            <h1 className="serif text-6xl md:text-8xl font-bold tracking-tight">ArtSphere</h1>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.45em] text-slate-400">Gallery & Marketplace</p>
          </div>
        </div>
      )}

      <div className={`min-h-screen flex flex-col transition-all duration-1000 ease-out ${showSplash ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        <Navbar user={user} logout={logout} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Gallery onAddToCart={addToCart} user={user} />} />
            <Route path="/artwork/:id" element={<ArtworkDetail onAddToCart={addToCart} user={user} />} />
            <Route path="/login" element={<Login onLogin={login} />} />
            <Route path="/register" element={<Register onRegister={login} />} />
            <Route path="/cart" element={<Cart cart={cart} setCart={setCart} user={user} />} />
            
            {/* Protected Routes */}
            <Route 
              path="/admin" 
              element={user?.role === UserRole.ADMIN ? <AdminPanel /> : <Navigate to="/" />} 
            />
            <Route 
              path="/profile" 
              element={user ? <UserDashboard user={user} /> : <Navigate to="/login" />} 
            />
            
            {/* Lab Exercise Examples */}
            <Route path="/examples" element={<ExamplesIndex />} />
            <Route path="/examples/stateful" element={<StatefulCounter />} />
            <Route path="/examples/stateless" element={<StatelessDisplay title="Starry Night" artist="Vincent van Gogh" description="A beautiful masterpiece showcasing swirling night sky with vibrant stars over a peaceful village." price={5000000} />} />
            <Route path="/examples/hooks" element={<HooksGallery />} />
            <Route path="/examples/advanced" element={<AdvancedHooks />} />
            
            {/* Catch All */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-100 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="serif text-2xl font-bold text-slate-900 mb-4">ArtSphere</div>
            <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-8">Elevating the Art Experience</p>
            <div className="flex justify-center gap-6 mb-8">
              <a href="#" className="text-gray-400 hover:text-slate-900 transition-colors"><i className="fab fa-instagram text-xl"></i></a>
              <a href="#" className="text-gray-400 hover:text-slate-900 transition-colors"><i className="fab fa-twitter text-xl"></i></a>
              <a href="#" className="text-gray-400 hover:text-slate-900 transition-colors"><i className="fab fa-pinterest text-xl"></i></a>
            </div>
            <p className="text-gray-300 text-xs">&copy; {new Date().getFullYear()} ArtSphere Gallery & Marketplace. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
