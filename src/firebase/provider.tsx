
'use client';

import React, { createContext, useContext } from 'react';
import { useUser } from './auth/use-user';

const AuthContext = createContext<{
  user: any;
  loading: boolean;
  isAuthorized: boolean;
  isSuperAdmin: boolean;
} | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const authState = useUser();

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within FirebaseProvider");
  return context;
};
