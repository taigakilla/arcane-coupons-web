'use client';

import { Button, Card, Input } from '@taigakilla/arcane-ui';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { apiClient } from '@/lib/api-client';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await apiClient.register({ email, password });

      router.push('/login?registered=true');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-linear-to-br from-arcane-darker via-arcane-dark to-arcane-blue-dark">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-arcane-purple opacity-5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-arcane-gold opacity-5 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <Card variant="bordered" glow className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-arcane-purple/10 mb-4">
            <div className="w-16 h-16 text-arcane-purple text-5xl flex items-center justify-center">
              ✨
            </div>
          </div>
          <h1 className="text-3xl font-bold text-arcane-gold mb-2">Join the Arcane Circle</h1>
          <p className="text-slate-400">Begin your journey into mystical savings</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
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
            placeholder="Create a secret phrase"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            glow
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Repeat your secret phrase"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            glow
          />

          {error && (
            <div className="p-3 rounded-lg bg-red-900/20 border border-red-700 text-red-400 text-sm">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" glow disabled={loading} className="w-full">
            {loading ? 'Channeling energies...' : 'Unlock Mystical Powers'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          <span>Already attuned to the arcane? </span>
          <button
            type="button"
            onClick={() => router.push('/login')}
            className="text-arcane-gold hover:text-arcane-gold-light transition-colors"
          >
            Enter the gateway
          </button>
        </div>
      </Card>
    </div>
  );
}
