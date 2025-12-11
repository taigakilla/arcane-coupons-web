'use client';

import { Badge, Button, Card } from '@taigakilla/arcane-ui';
import { Edit2, Plus, PowerOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { auth } from '@/lib/auth';
import type { Coupon } from '@/types/api';

export default function DashboardPage() {
  const router = useRouter();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCoupons = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.getCoupons();
      setCoupons(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load coupons');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeactivate = async (id: string) => {
    if (!confirm('Are you sure you want to deactivate this coupon?')) return;

    try {
      await apiClient.deactivateCoupon(id);
      await loadCoupons();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to deactivate');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDiscountLabel = (coupon: Coupon) => {
    if (coupon.discountType === 1) {
      return `${coupon.discountValue}% OFF`;
    }
    return `$${coupon.discountValue} OFF`;
  };

  useEffect(() => {
    if (!auth.isAdmin()) {
      router.push('/checkout');
      return;
    }

    loadCoupons();
  }, [router, loadCoupons]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center text-arcane-gold">Loading mystical coupons...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-arcane-gold mb-2">Arcane Dashboard</h1>
          <p className="text-slate-400">Manage your mystical discounts</p>
        </div>
        <Button variant="primary" glow onClick={() => router.push('/dashboard/create')}>
          <Plus className="w-4 h-4 mr-2" />
          Create Coupon
        </Button>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-900/20 border border-red-700 text-red-400">
          {error}
        </div>
      )}

      {coupons.length === 0 ? (
        <Card variant="elevated" className="text-center py-12">
          <div className="text-6xl mb-4">🔮</div>
          <p className="text-slate-400 mb-4">No coupons created yet</p>
          <Button variant="primary" onClick={() => router.push('/dashboard/create')}>
            Create Your First Coupon
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <Card
              key={coupon.id}
              variant={coupon.isActive ? 'bordered' : 'default'}
              glow={coupon.isActive}
              className="space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-arcane-gold mb-1">{coupon.code}</h3>
                  <p className="text-2xl font-semibold text-slate-100">
                    {getDiscountLabel(coupon)}
                  </p>
                </div>
                <Badge variant={coupon.isActive ? 'success' : 'error'} size="sm">
                  {coupon.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>

              <div className="space-y-2 text-sm text-slate-400">
                <div className="flex justify-between">
                  <span>Usage:</span>
                  <span className="text-slate-100">
                    {coupon.usedCount} / {coupon.maxUsage}
                  </span>
                </div>
                {coupon.minimumOrderAmount && (
                  <div className="flex justify-between">
                    <span>Min. Order:</span>
                    <span className="text-slate-100">${coupon.minimumOrderAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Valid From:</span>
                  <span className="text-slate-100">{formatDate(coupon.validFrom)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Valid To:</span>
                  <span className="text-slate-100">{formatDate(coupon.validTo)}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-arcane-slate-700">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex-1"
                  onClick={() => router.push(`/dashboard/edit/${coupon.id}`)}
                >
                  <Edit2 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                {coupon.isActive && (
                  <Button variant="ghost" size="sm" onClick={() => handleDeactivate(coupon.id)}>
                    <PowerOff className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
