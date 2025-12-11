'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CouponForm } from '@/components/CouponForm';
import { apiClient } from '@/lib/api-client';
import type { Coupon, CreateCouponRequest } from '@/types/api';

export default function EditCouponPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCoupon = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getCouponById(id);
        setCoupon(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load coupon');
      } finally {
        setLoading(false);
      }
    };

    loadCoupon();
  }, [id]);

  const handleSubmit = async (data: CreateCouponRequest) => {
    await apiClient.updateCoupon(id, data);
    router.push('/dashboard');
  };

  const handleCancel = () => {
    router.push('/dashboard');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center text-arcane-gold">Loading coupon details...</div>
      </div>
    );
  }

  if (error || !coupon) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-red-400 mb-4">{error || 'Coupon not found'}</p>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="text-arcane-gold hover:text-arcane-gold-light"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <CouponForm coupon={coupon} onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}
