import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserRole, Profile } from '../types/database';
import { supabase, isSupabaseConfigured } from '../integrations/supabase/client';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  studentId?: string;
  teacherCode?: string;
  avatarUrl?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  login: (email: string, password?: string, overrideRole?: UserRole) => Promise<boolean>;
  registerStudent: (email: string, password: string, fullName: string, cnic: string) => Promise<boolean>;
  logout: () => Promise<void>;
  switchDemoRole: (newRole: UserRole) => void;
}

const AUTH_STORAGE_KEY = 'bq_ryk_auth_user_v1';

// Pre-configured role profiles for institutional demonstration & staff testing
export const DEMO_USERS: Record<UserRole, AuthUser> = {
  super_admin: {
    id: 'usr-super-admin',
    email: 'superadmin@banoqabil.pk',
    fullName: 'Engr. Muhammad Tariq (Super Admin)',
    role: 'super_admin',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
  },
  institute_admin: {
    id: 'usr-inst-admin',
    email: 'admin.ryk@banoqabil.pk',
    fullName: 'Prof. Rashid Mehmood (Administrator)',
    role: 'institute_admin',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  admission_officer: {
    id: 'usr-admission-officer',
    email: 'admissions@banoqabil.pk',
    fullName: 'Asif Farooq (Admissions Desk)',
    role: 'admission_officer',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  accountant: {
    id: 'usr-accountant',
    email: 'accounts@banoqabil.pk',
    fullName: 'M. Kashif (Accounts & Security Deposits)',
    role: 'accountant',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
  },
  teacher: {
    id: 'prof-tch-01',
    email: 'zeeshan.ali@banoqabil.pk',
    fullName: 'Engr. Zeeshan Ali (Instructor)',
    role: 'teacher',
    teacherCode: 'TCH-RYK-01',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  student: {
    id: 'usr-student-01',
    email: 'hamza.student@banoqabil.pk',
    fullName: 'Hamza Farooq',
    role: 'student',
    studentId: 'BQ-ST-2026-001',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
  },
  guest: {
    id: 'usr-guest',
    email: 'visitor@banoqabil.pk',
    fullName: 'Visitor / Applicant',
    role: 'guest',
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    // Default to guest/unauthenticated for realistic security
    return null;
  });

  const role: UserRole = user?.role || 'guest';
  const isAuthenticated = !!user && user.role !== 'guest';

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const login = async (email: string, password?: string, overrideRole?: UserRole): Promise<boolean> => {
    const cleanEmail = email.toLowerCase().trim();

    // 1. Try Supabase Auth if configured
    if (isSupabaseConfigured() && password) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (!error && data.user) {
          // Fetch user profile and role from Supabase user_roles
          const roleQuery = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', data.user.id)
            .single();

          const assignedRole = (roleQuery.data?.role as UserRole) || 'student';

          const authUser: AuthUser = {
            id: data.user.id,
            email: data.user.email || cleanEmail,
            fullName: data.user.user_metadata?.full_name || 'Bano Qabil User',
            role: assignedRole,
          };
          setUser(authUser);
          return true;
        }
      } catch (err) {
        console.warn('Supabase auth fallback active:', err);
      }
    }

    // 2. Local State Authentication & Matching
    if (overrideRole && DEMO_USERS[overrideRole]) {
      setUser(DEMO_USERS[overrideRole]);
      return true;
    }

    if (cleanEmail.includes('superadmin') || cleanEmail.includes('admin')) {
      setUser(DEMO_USERS.super_admin);
      return true;
    }
    if (cleanEmail.includes('admission')) {
      setUser(DEMO_USERS.admission_officer);
      return true;
    }
    if (cleanEmail.includes('account')) {
      setUser(DEMO_USERS.accountant);
      return true;
    }
    if (cleanEmail.includes('teacher') || cleanEmail.includes('zeeshan')) {
      setUser(DEMO_USERS.teacher);
      return true;
    }

    // Default to student user
    setUser({
      ...DEMO_USERS.student,
      email: cleanEmail,
    });
    return true;
  };

  const registerStudent = async (
    email: string,
    password: string,
    fullName: string,
    cnic: string
  ): Promise<boolean> => {
    const cleanEmail = email.toLowerCase().trim();

    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { full_name: fullName, cnic_number: cnic },
          },
        });
      } catch (err) {
        console.warn('Supabase sign up fallback:', err);
      }
    }

    const newStudentUser: AuthUser = {
      id: `usr-std-${Date.now()}`,
      email: cleanEmail,
      fullName,
      role: 'student',
      studentId: `BQ-ST-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    };

    setUser(newStudentUser);
    return true;
  };

  const logout = async () => {
    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signOut();
      } catch {
        // ignore
      }
    }
    setUser(null);
  };

  const switchDemoRole = (newRole: UserRole) => {
    if (DEMO_USERS[newRole]) {
      setUser(DEMO_USERS[newRole]);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        login,
        registerStudent,
        logout,
        switchDemoRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
