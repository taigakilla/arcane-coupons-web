'use client';

import { Button, Card, Input } from '@taigakilla/arcane-ui';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { auth } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiClient.login({ email, password });

      auth.setToken(response.data.token);
      auth.setUser(response.data.email, response.data.roles);

      if (response.data.roles.includes('Admin')) {
        router.push('/dashboard');
      } else {
        router.push('/checkout');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-linear-to-br from-arcane-darker via-arcane-dark to-arcane-blue-dark">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-arcane-gold opacity-5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-arcane-blue opacity-5 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <Card variant="bordered" glow className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-arcane-gold/10 mb-4">
            <div className="w-16 h-16 text-arcane-gold text-5xl flex items-center justify-center">
              🃏
            </div>
          </div>
          <h1 className="text-3xl font-bold text-arcane-gold mb-2">The Arcane Gateway</h1>
          <p className="text-slate-400">Reveal your mystical discounts</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <Input
            label="Email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            glow
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your secret phrase"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            glow
          />

          {error && (
            <div className="p-3 rounded-lg bg-red-900/20 border border-red-700 text-red-400 text-sm">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" glow disabled={loading} className="w-full">
            {loading ? 'Unveiling...' : 'Enter the Arcane Realm'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          <span>New to the mystical arts? </span>
          <button
            type="button"
            onClick={() => router.push('/register')}
            className="text-arcane-gold hover:text-arcane-gold-light transition-colors"
          >
            Begin your journey
          </button>
        </div>

        <div className="mt-8 p-4 rounded-lg bg-arcane-blue-dark/20 border border-arcane-blue-dark text-xs space-y-2">
          <p className="text-arcane-gold font-semibold">🔮 Demo Credentials:</p>
          <div className="text-slate-400 space-y-1">
            <p>Admin: admin1@arcane.com / ArcaneAdmin1!</p>
            <p>User: user1@arcane.com / ArcaneUser1!</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
