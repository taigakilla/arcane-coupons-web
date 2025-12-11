'use client';

import { Badge, Button } from '@taigakilla/arcane-ui';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { auth } from '@/lib/auth';

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<{ email: string; roles: string[] } | null>(null);

  useEffect(() => {
    setUser(auth.getUser());
  }, []);

  const handleLogout = () => {
    auth.logout();
  };

  if (pathname === '/login' || pathname === '/register') {
    return null;
  }

  const isAdmin = user?.roles.includes('Admin');
  const primaryRole = user?.roles[0] || 'User'; // Pega primeira role pra exibir

  return (
    <nav className="border-b border-arcane-slate-700 bg-arcane-dark/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="text-2xl font-bold text-arcane-gold hover:text-arcane-gold-light transition-colors"
        >
          🔮 Arcane Coupons
        </button>

        {user && (
          <div className="flex items-center gap-6">
            {isAdmin && (
              <button
                type="button"
                onClick={() => router.push('/dashboard')}
                className="text-slate-300 hover:text-arcane-gold transition-colors"
              >
                Dashboard
              </button>
            )}

            <button
              type="button"
              onClick={() => router.push('/checkout')}
              className="text-slate-300 hover:text-arcane-gold transition-colors"
            >
              Apply Coupon
            </button>
          </div>
        )}

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">{user.email}</span>
                <Badge variant={isAdmin ? 'info' : 'default'} size="sm">
                  {primaryRole}
                </Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Button variant="primary" size="sm" onClick={() => router.push('/login')}>
              Login
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
