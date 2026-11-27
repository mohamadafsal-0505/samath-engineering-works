import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const hasAdminRole = async (userId) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .maybeSingle();

    if (error) throw error;
    return data?.role === 'admin';
  };

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      // Check active Supabase session
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setUser(session.user);
          checkUserRole(session.user.id);
        } else {
          setUser(null);
          setIsAdmin(false);
          setLoading(false);
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser(session.user);
          checkUserRole(session.user.id);
        } else {
          setUser(null);
          setIsAdmin(false);
          setLoading(false);
        }
      });

      return () => subscription.unsubscribe();
    } else {
      // Local fallback session
      const savedAdmin = localStorage.getItem('samath_admin_session');
      if (savedAdmin) {
        try {
          const parsed = JSON.parse(savedAdmin);
          setUser(parsed);
          setIsAdmin(true);
        } catch {
          localStorage.removeItem('samath_admin_session');
        }
      }
      setLoading(false);
    }
  }, []);

  const checkUserRole = async (userId) => {
    try {
      setIsAdmin(await hasAdminRole(userId));
    } catch (error) {
      console.error('Could not verify the Supabase admin role:', error);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      let isAdminUser;
      try {
        isAdminUser = await hasAdminRole(data.user.id);
      } catch (roleError) {
        await supabase.auth.signOut();
        throw new Error(`Signed in, but could not verify admin access. Check the public.profiles table and its SELECT policy. ${roleError.message}`);
      }
      if (!isAdminUser) {
        await supabase.auth.signOut();
        throw new Error('This account is signed in but is not an administrator. Add an admin profile for it in Supabase, then try again.');
      }

      setUser(data.user);
      setIsAdmin(true);
      return data;
    } else {
      // Local Mock Admin Auth
      if (email.trim().toLowerCase() === 'admin@samath.com' && password === 'admin123') {
        const mockUser = {
          id: 'admin-local-1',
          email: email.trim(),
          role: 'admin',
          full_name: 'SAMATH Administrator',
        };
        setUser(mockUser);
        setIsAdmin(true);
        localStorage.setItem('samath_admin_session', JSON.stringify(mockUser));
        return { user: mockUser };
      } else {
        throw new Error('Invalid credentials. (Hint for demo: admin@samath.com / admin123)');
      }
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('samath_admin_session');
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, logout, isSupabaseConfigured }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
