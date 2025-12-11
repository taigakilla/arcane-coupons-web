'use client';

import { Button, Card, Input } from '@taigakilla/arcane-ui';
import { Loader2, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { z } from 'zod';
import { couponSchema } from '@/lib/validations';
import type { Coupon, CreateCouponRequest, DiscountType } from '@/types/api';

interface CouponFormProps {
  coupon?: Coupon;
  onSubmit: (data: CreateCouponRequest) => Promise<void>;
  onCancel: () => void;
}

export function CouponForm({ coupon, onSubmit, onCancel }: CouponFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<DiscountType>(1); // 1 = Percentage
  const [discountValue, setDiscountValue] = useState('');
  const [minimumOrderAmount, setMinimumOrderAmount] = useState('');
  const [validFrom, setValidFrom] = useState('');
  const [validTo, setValidTo] = useState('');
  const [maxUsage, setMaxUsage] = useState('');

  useEffect(() => {
    if (coupon) {
      setCode(coupon.code);
      setDiscountType(coupon.discountType);
      setDiscountValue(coupon.discountValue.toString());
      setMinimumOrderAmount(coupon.minimumOrderAmount?.toString() || '');
      setValidFrom(coupon.validFrom.slice(0, 16));
      setValidTo(coupon.validTo.slice(0, 16));
      setMaxUsage(coupon.maxUsage.toString());
    }
  }, [coupon]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const validatedData = couponSchema.parse({
        code,
        discountType,
        discountValue: Number(discountValue),
        minimumOrderAmount: minimumOrderAmount ? Number(minimumOrderAmount) : null,
        validFrom: new Date(validFrom).toISOString(),
        validTo: new Date(validTo).toISOString(),
        maxUsage: Number(maxUsage),
      });

      await onSubmit(validatedData);
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'Failed to save coupon');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card variant="bordered" glow className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center">
          <div className="inline-block p-3 rounded-full bg-arcane-gold/10 mb-4">
            <span className="text-4xl">🎟️</span>
          </div>
          <h2 className="text-2xl font-bold text-arcane-gold">
            {coupon ? 'Edit Mystical Coupon' : 'Forge New Coupon'}
          </h2>
          <p className="text-slate-400 mt-2">
            {coupon ? 'Modify the arcane discount' : 'Create a new mystical discount'}
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-red-900/20 border border-red-700 text-red-400 text-sm">
            {error}
          </div>
        )}

        <Input
          label="Coupon Code"
          placeholder="ARCANE2024"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
          glow
          className="uppercase"
        />

        <div className="space-y-2">
          <label htmlFor="discountType" className="block text-sm font-medium text-arcane-gold">
            Discount Type
          </label>
          <div id="discountType" className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setDiscountType(1)}
              className={`p-4 rounded-lg border-2 transition-all ${
                discountType === 1
                  ? 'border-arcane-gold bg-arcane-gold/10 text-arcane-gold shadow-arcane-glow'
                  : 'border-arcane-slate-700 text-slate-400 hover:border-arcane-gold/50'
              }`}
            >
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold">Percentage</div>
              <div className="text-xs opacity-75">e.g., 20% OFF</div>
            </button>
            <button
              type="button"
              onClick={() => setDiscountType(2)}
              className={`p-4 rounded-lg border-2 transition-all ${
                discountType === 2
                  ? 'border-arcane-gold bg-arcane-gold/10 text-arcane-gold shadow-arcane-glow'
                  : 'border-arcane-slate-700 text-slate-400 hover:border-arcane-gold/50'
              }`}
            >
              <div className="text-2xl mb-2">💰</div>
              <div className="font-semibold">Fixed Amount</div>
              <div className="text-xs opacity-75">e.g., $10 OFF</div>
            </button>
          </div>
        </div>

        <Input
          label={discountType === 1 ? 'Percentage (%)' : 'Amount ($)'}
          type="number"
          placeholder={discountType === 1 ? '20' : '10'}
          value={discountValue}
          onChange={(e) => setDiscountValue(e.target.value)}
          required
          glow
          min="0"
          step={discountType === 1 ? '1' : '0.01'}
        />

        <Input
          label="Minimum Order Amount (Optional)"
          type="number"
          placeholder="50.00"
          value={minimumOrderAmount}
          onChange={(e) => setMinimumOrderAmount(e.target.value)}
          glow
          min="0"
          step="0.01"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="validFrom" className="block text-sm font-medium text-arcane-gold">
              Valid From
            </label>
            <input
              id="validFrom"
              type="datetime-local"
              value={validFrom}
              onChange={(e) => setValidFrom(e.target.value)}
              required
              className="w-full rounded-lg px-4 py-2.5 text-slate-100 bg-arcane-darker border border-arcane-slate-700 focus:outline-none focus:ring-2 focus:ring-arcane-gold focus:border-transparent transition-all shadow-arcane-glow"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="validTo" className="block text-sm font-medium text-arcane-gold">
              Valid To
            </label>
            <input
              id="validTo"
              type="datetime-local"
              value={validTo}
              onChange={(e) => setValidTo(e.target.value)}
              required
              className="w-full rounded-lg px-4 py-2.5 text-slate-100 bg-arcane-darker border border-arcane-slate-700 focus:outline-none focus:ring-2 focus:ring-arcane-gold focus:border-transparent transition-all shadow-arcane-glow"
            />
          </div>
        </div>

        <Input
          label="Maximum Usage"
          type="number"
          placeholder="100"
          value={maxUsage}
          onChange={(e) => setMaxUsage(e.target.value)}
          required
          glow
          min="1"
        />

        <div className="flex gap-4 pt-4">
          <Button type="submit" variant="primary" glow disabled={loading} className="flex-1">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Channeling...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                {coupon ? 'Update Coupon' : 'Create Coupon'}
              </>
            )}
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
