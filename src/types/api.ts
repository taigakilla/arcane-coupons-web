export enum DiscountType {
  Percentage = 1,
  FixedAmount = 2,
}

export interface Coupon {
  id: string;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  minimumOrderAmount: number | null;
  validFrom: string;
  validTo: string;
  maxUsage: number;
  usedCount: number;
  isActive: boolean;
}

export interface User {
  id: string;
  email: string;
  role: 'Admin' | 'User';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  data: {
    token: string;
    user: User;
  };
  message: string;
  statusCode: number;
  success: boolean;
}

export interface CreateCouponRequest {
  code: string;
  discountType: DiscountType;
  discountValue: number;
  minimumOrderAmount: number | null;
  validFrom: string;
  validTo: string;
  maxUsage: number;
}

export interface ApplyCouponRequest {
  code: string;
  originalAmount: number;
}

export interface ApplyCouponResponse {
  data: {
    originalAmount: number;
    finalAmount: number;
    discount: number;
    couponCode: string;
  };
  message: string;
  success: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  statusCode: number;
  success: boolean;
}
