'use client';

import { useRouter } from 'next/navigation';
import { CouponForm } from '@/components/CouponForm';
import { apiClient } from '@/lib/api-client';
import type { CreateCouponRequest } from '@/types/api';

export default function CreateCouponPage() {
  const router = useRouter();

  const handleSubmit = async (data: CreateCouponRequest) => {
    await apiClient.createCoupon(data);
    router.push('/dashboard');
  };

  const handleCancel = () => {
    router.push('/dashboard');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <CouponForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}
