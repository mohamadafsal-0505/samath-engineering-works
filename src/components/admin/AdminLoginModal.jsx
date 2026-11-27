import React, { useState } from 'react';
import { X, Lock, Mail, ShieldAlert, KeyRound, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

export default function AdminLoginModal() {
  const { login, isSupabaseConfigured } = useAuth();
  const { isAdminLoginOpen, setIsAdminLoginOpen, setIsAdminDashboardOpen } = useStore();

  const [email, setEmail] = useState('mohamadafsaljr@gmail.com');
  const [password, setPassword] = useState('576ba275-cc89-44e3-91bb-bf6e8cc5e437');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isAdminLoginOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      setIsAdminLoginOpen(false);
      setIsAdminDashboardOpen(true);
    } catch (err) {
      const message = err.message || 'Failed to authenticate. Please check your credentials.';
      setError(
        isSupabaseConfigured && /invalid login credentials/i.test(message)
          ? 'Supabase rejected this email or password. Create or reset this user in Supabase Dashboard > Authentication > Users. The demo credentials work only in local mode.'
          : message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#121214] border border-[#F5B942]/60 rounded-2xl overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="px-6 py-5 bg-black/60 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gold-gradient text-black flex items-center justify-center shadow-gold-glow-sm">
              <Lock className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Admin Authentication
              </h3>
              <span className="text-[10px] text-zinc-400">
                SAMATH Engineering Works Management
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsAdminLoginOpen(false)}
            className="w-7 h-7 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {error && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/50 text-red-200 text-xs flex items-start space-x-2">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center space-x-1.5">
              <Mail className="w-3.5 h-3.5 text-[#F5B942]" />
              <span>Admin Email</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@samath.com"
              className="w-full bg-black/60 border border-zinc-700 focus:border-[#F5B942] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center space-x-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#F5B942]" />
              <span>Password</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-black/60 border border-zinc-700 focus:border-[#F5B942] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none transition-all"
            />
          </div>

          {isSupabaseConfigured ? (
            <div className="p-3 rounded-xl bg-[#F5B942]/10 border border-[#F5B942]/30 text-zinc-300 text-[11px]">
              Supabase authentication is enabled. Use an account created in Supabase Authentication and assigned the <span className="font-mono text-white">admin</span> role in <span className="font-mono text-white">public.profiles</span>.
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-[#F5B942]/10 border border-[#F5B942]/30 text-zinc-300 text-[11px] space-y-1">
              <span className="font-bold text-[#F5B942] flex items-center space-x-1">
                <CheckCircle className="w-3 h-3" />
                <span>Default Local Demo Credentials:</span>
              </span>
              <div className="font-mono text-zinc-300 text-[11px]">
                Email: <span className="text-white">admin@samath.com</span> <br />
                Password: <span className="text-white">admin123</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gold-gradient hover:bg-gold-gradient-hover text-black font-extrabold text-xs tracking-wider uppercase shadow-gold-glow transition-all disabled:opacity-50"
          >
            <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{loading ? 'Verifying...' : 'Sign In to Dashboard'}</span>
          </button>
        </form>

      </div>
    </div>
  );
}
