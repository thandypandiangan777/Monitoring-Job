
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';

/**
 * SUPER_ADMIN_EMAIL: The primary administrator account with bypass privileges.
 */
const SUPER_ADMIN_EMAIL = "thandypandiangan777@gmail.com";

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        
        // 1. Check if user is the hardcoded Super Admin
        if (user.email === SUPER_ADMIN_EMAIL) {
          setIsSuperAdmin(true);
          setIsAuthorized(true);
        } else {
          setIsSuperAdmin(false);
          // 2. Check authorization for regular technicians in Firestore
          const docRef = doc(db, 'authorized_users', user.email || '');
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            setIsAuthorized(true);
          } else {
            setIsAuthorized(false);
          }
        }
      } else {
        setUser(null);
        setIsAuthorized(false);
        setIsSuperAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, loading, isAuthorized, isSuperAdmin };
}
