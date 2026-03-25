import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, ShieldAlert, User, Key } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || !trimmedPassword) {
      setError('Please enter both username and password');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      await login(trimmedUsername, trimmedPassword);
      navigate(from === '/login' ? '/' : from);
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-12 pb-12 min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-[#1a472a] p-6 text-center text-white">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock size={32} className="text-[#f1c40f]" />
          </div>
          <h2 className="text-2xl font-bold">Admin Login</h2>
          <p className="text-gray-200 text-sm mt-1">Please enter your credentials</p>
        </div>
        
        <div className="p-8">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 mb-6">
              <ShieldAlert size={16} />
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Username</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all"
                  placeholder="Enter username"
                />
                <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all"
                  placeholder="Enter password"
                />
                <Key className="absolute left-3 top-2.5 text-gray-400" size={18} />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#1a472a] text-white py-3 rounded-lg font-medium text-lg hover:bg-[#2c5e3b] transition-colors shadow-sm flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-gray-500 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="font-bold text-[#1a472a] mb-2">Demo Credentials:</p>
            <div className="flex justify-center gap-4">
              <p>User: <span className="font-mono bg-gray-200 px-1 rounded">demo</span></p>
              <p>Pass: <span className="font-mono bg-gray-200 px-1 rounded">demo</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

