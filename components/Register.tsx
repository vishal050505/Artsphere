
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/apiService';
import { User, UserRole } from '../types';

interface RegisterProps {
  onRegister: (user: User) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.USER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const newUser = await api.register(username, password, role);
      onRegister(newUser);
      navigate(role === UserRole.ADMIN ? '/admin' : '/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create account.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 bg-gray-50">
      <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-xl shadow-slate-200 border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="serif text-4xl font-bold text-slate-900 mb-2">Join ArtSphere</h1>
          <p className="text-gray-500 font-medium">Create your credentials to continue.</p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-600 p-4 rounded-xl text-sm font-bold mb-6 flex items-center gap-3">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium transition-all"
              placeholder="choose_username"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-medium transition-all"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Account Role</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole(UserRole.USER)}
                className={`py-3 rounded-xl text-sm font-bold border-2 transition-all ${
                  role === UserRole.USER 
                  ? 'border-slate-900 bg-slate-900 text-white' 
                  : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200'
                }`}
              >
                Collector (User)
              </button>
              <button
                type="button"
                onClick={() => setRole(UserRole.ADMIN)}
                className={`py-3 rounded-xl text-sm font-bold border-2 transition-all ${
                  role === UserRole.ADMIN 
                  ? 'border-slate-900 bg-slate-900 text-white' 
                  : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200'
                }`}
              >
                Curator (Admin)
              </button>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed text-center">
            Admins can manage gallery inventory, while Users can acquire artworks for their private collection.
          </p>
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-slate-900 text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-slate-200 active:scale-[0.98] ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-slate-800'}`}
          >
            {loading ? <i className="fas fa-spinner fa-spin mr-2"></i> : 'Create Account'}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-gray-400 text-sm font-medium">
            Already a member? {' '}
            <Link to="/login" className="text-slate-900 font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
