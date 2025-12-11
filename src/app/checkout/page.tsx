'use client';

import { Badge, Button, Card, Input } from '@taigakilla/arcane-ui';
import { Calculator, Sparkles, Tag } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { z } from 'zod';
import { apiClient } from '@/lib/api-client';
import { auth } from '@/lib/auth';
import { applyCouponSchema } from '@/lib/validations';

export default function CheckoutPage() {
  const router = useRouter();
  const [orderAmount, setOrderAmount] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    discountAmount: number;
    failureReason: string;
    finalAmount: number;
    originalAmount: number;
  } | null>(null);

  useEffect(() => {
    if (!auth.isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const validatedData = applyCouponSchema.parse({
        code: couponCode,
        originalAmount: Number(orderAmount),
      });

      const response = await apiClient.applyCoupon(validatedData);
      setResult(response.data);
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'Failed to apply coupon');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setOrderAmount('');
    setCouponCode('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 bg-gradient-to-br from-arcane-darker via-arcane-dark to-arcane-blue-dark">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-arcane-gold opacity-5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-arcane-blue opacity-5 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="w-full max-w-2xl relative z-10 space-y-6">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-arcane-gold/10 mb-4">
            <Tag className="w-12 h-12 text-arcane-gold" />
          </div>
          <h1 className="text-4xl font-bold text-arcane-gold mb-2">Apply Mystical Discount</h1>
          <p className="text-slate-400">Channel the arcane power of savings</p>
        </div>

        <Card variant="bordered" glow className="space-y-6">
          <form onSubmit={handleApply} className="space-y-6">
            <div>
              <Input
                label="Order Amount"
                type="number"
                placeholder="100.00"
                value={orderAmount}
                onChange={(e) => setOrderAmount(e.target.value)}
                required
                glow
                step="0.01"
                min="0"
              />
              <p className="text-xs text-slate-500 mt-1">Enter your total order value</p>
            </div>

            <div>
              <Input
                label="Coupon Code"
                placeholder="ARCANE2024"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                required
                glow
                className="uppercase"
              />
              <p className="text-xs text-slate-500 mt-1">Enter your mystical discount code</p>
            </div>

            {error && (
              <div className="p-4 rounded-lg bg-red-900/20 border border-red-700 text-red-400">
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <Button type="submit" variant="primary" glow disabled={loading} className="flex-1">
                {loading ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Channeling...
                  </>
                ) : (
                  <>
                    <Calculator className="w-4 h-4 mr-2" />
                    Apply Coupon
                  </>
                )}
              </Button>
              {result && (
                <Button type="button" variant="ghost" onClick={handleReset}>
                  Try Another
                </Button>
              )}
            </div>
          </form>
        </Card>

        {result && (
          <Card
            variant="elevated"
            className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <div className="text-center pb-4 border-b border-arcane-slate-700">
              <div className="inline-block p-3 rounded-full bg-green-900/20 mb-3">
                <Sparkles className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-green-400 mb-1">
                Coupon Applied Successfully!
              </h3>
              <Badge variant="success" size="md">
                {couponCode}
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-slate-300">
                <span>Original Amount:</span>
                <span className="text-xl font-semibold">${result.originalAmount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center text-green-400">
                <span className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Discount:
                </span>
                <span className="text-xl font-semibold">-${result.discountAmount.toFixed(2)}</span>
              </div>

              <div className="h-px bg-arcane-gold/30" />

              <div className="flex justify-between items-center">
                <span className="text-arcane-gold text-lg font-semibold">Final Amount:</span>
                <span className="text-3xl font-bold text-arcane-gold">
                  ${result.finalAmount.toFixed(2)}
                </span>
              </div>

              <div className="text-center p-4 rounded-lg bg-arcane-gold/10 border border-arcane-gold/30">
                <p className="text-sm text-slate-400 mb-1">You saved</p>
                <p className="text-2xl font-bold text-arcane-gold">
                  {((result.discountAmount / result.originalAmount) * 100).toFixed(1)}%
                </p>
                <p className="text-xs text-slate-500 mt-1">on this mystical order</p>
              </div>
            </div>

            <div className="text-center pt-4 border-t border-arcane-slate-700">
              <p className="text-slate-400 italic">
                ✨ The arcane energies have blessed your purchase ✨
              </p>
            </div>
          </Card>
        )}

        {!result && (
          <div className="text-center text-sm text-slate-500">
            <p>
              Don't have a coupon?{' '}
              {auth.isAdmin() ? (
                <button
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  className="text-arcane-gold hover:text-arcane-gold-light transition-colors"
                >
                  Create one in the Dashboard
                </button>
              ) : (
                <span>Contact your mystical advisor for exclusive codes</span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
