
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  logout: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ user, logout, cartCount }) => {
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-lg">
                <i className="fas fa-palette text-white text-xl"></i>
              </div>
              <span className="serif text-2xl font-bold tracking-tight text-slate-900">ArtSphere</span>
            </Link>
          </div>

          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-8">
            <Link to="/" className="text-gray-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Gallery</Link>
            
            {user?.role === UserRole.ADMIN ? (
              <Link to="/admin" className="text-gray-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Admin Panel</Link>
            ) : (
              <Link to="/profile" className="text-gray-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">My Orders</Link>
            )}

            <div className="flex items-center gap-4">
              <Link to="/cart" className="relative text-gray-600 hover:text-slate-900 p-2 transition-colors">
                <i className="fas fa-shopping-cart text-lg"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-semibold text-slate-900 leading-none">@{user.username}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                  </div>
                  <button
                    onClick={() => { logout(); navigate('/login'); }}
                    className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all active:scale-95"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 ml-4">
                  <Link to="/login" className="text-gray-600 hover:text-slate-900 px-4 py-2 text-sm font-medium">Login</Link>
                  <Link to="/register" className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
