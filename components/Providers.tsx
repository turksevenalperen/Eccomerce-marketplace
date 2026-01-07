'use client';

import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from '@/store/AuthStore';
import { useCartStore } from '@/store/CartStore';

export default function Providers({ children }: { children: React.ReactNode }) {
  const { initAuth, user } = useAuthStore();
  const { fetchCart } = useCartStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  useEffect(() => {
    if (user) {
      fetchCart().catch(console.error);
    }
  }, [user, fetchCart]);

  return (
    <>
      <Toaster position="top-right" />
      {children}
    </>
  );
}