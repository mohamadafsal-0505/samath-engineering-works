import React, { useEffect } from 'react';
import AdminDashboard from './AdminDashboard';
import AdminLoginModal from './AdminLoginModal';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

export default function PrivateAdminPage() {
  const { user, isAdmin, loading, isSupabaseConfigured, logout } = useAuth();
  const { setIsAdminLoginOpen, setIsAdminDashboardOpen } = useStore();

  useEffect(() => {
    if (loading) return;

    setIsAdminLoginOpen(isSupabaseConfigured && !user);
    setIsAdminDashboardOpen(isAdmin);
  }, [
    isAdmin,
    isSupabaseConfigured,
    loading,
    setIsAdminDashboardOpen,
    setIsAdminLoginOpen,
    user,
  ]);

  const returnToCatalog = () => {
    window.location.assign('/');
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <p className="text-sm text-zinc-300">Checking admin access…</p>
      </main>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-xl font-bold">Admin access is not configured</h1>
        <p className="max-w-md text-sm text-zinc-400">
          Configure Supabase authentication before signing in to manage products or upload images.
        </p>
        <a href="/" className="text-sm text-[#F5B942] hover:underline">
          Return to catalog
        </a>
      </main>
    );
  }

  if (user && !isAdmin) {
    return (
      <main className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-xl font-bold">Admin access required</h1>
        <p className="max-w-md text-sm text-zinc-400">
          This account does not have the administrator role.
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={logout}
            className="text-sm text-[#F5B942] hover:underline"
          >
            Sign out
          </button>
          <a href="/" className="text-sm text-zinc-300 hover:underline">
            Return to catalog
          </a>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808]">
      <AdminLoginModal onClose={returnToCatalog} />
      <AdminDashboard onClose={returnToCatalog} />
    </div>
  );
}
