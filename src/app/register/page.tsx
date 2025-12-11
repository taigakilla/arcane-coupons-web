'use client';

import { Button, Card, Input } from '@taigakilla/arcane-ui';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { z } from 'zod';
import { apiClient } from '@/lib/api-client';
import { registerSchema } from '@/lib/validations';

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
    setLoading(true);

    try {
      const validatedData = registerSchema.parse({
        email,
        password,
        confirmPassword,
      });

      await apiClient.register({
        email: validatedData.email,
        password: validatedData.password,
      });

      router.push('/login?registered=true');
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-linear-to-br from-arcane-darker via-arcane-dark to-purple-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-pink-500 opacity-10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-arcane-purple opacity-10 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <Card
        variant="bordered"
        glow
        className="w-full max-w-md relative z-10 border-arcane-purple shadow-[0_0_30px_rgba(139,92,246,0.3)]"
      >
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
            className="focus:ring-arcane-purple focus:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
          />

          <Input
            label="Password"
            type="password"
            placeholder="Create a secret phrase"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="focus:ring-arcane-purple focus:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Repeat your secret phrase"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="focus:ring-arcane-purple focus:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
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
