import type {
  ApiResponse,
  ApplyCouponRequest,
  ApplyCouponResponse,
  Coupon,
  CreateCouponRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from '@/types/api';
import { auth } from './auth';

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api` || 'http://localhost:5000/api';

class ApiClient {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const token = auth.getToken();

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.request<LoginResponse['data']>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    return response as LoginResponse;
  }

  async register(data: RegisterRequest): Promise<ApiResponse<void>> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getCoupons(): Promise<ApiResponse<Coupon[]>> {
    return this.request('/coupons');
  }

  async getCouponById(id: string): Promise<ApiResponse<Coupon>> {
    return this.request(`/coupons/id/${id}`);
  }

  async getCouponByCode(code: string): Promise<ApiResponse<Coupon>> {
    return this.request(`/coupons/code/${code}`);
  }

  async createCoupon(coupon: CreateCouponRequest): Promise<ApiResponse<string>> {
    return this.request('/coupons', {
      method: 'POST',
      body: JSON.stringify(coupon),
    });
  }

  async updateCoupon(id: string, coupon: CreateCouponRequest): Promise<ApiResponse<void>> {
    return this.request(`/coupons/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ ...coupon, id }),
    });
  }

  async deactivateCoupon(id: string): Promise<ApiResponse<void>> {
    return this.request(`/coupons/${id}/deactivate`, {
      method: 'PATCH',
    });
  }

  async applyCoupon(data: ApplyCouponRequest): Promise<ApplyCouponResponse> {
    return this.request('/checkout/apply-coupon', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const apiClient = new ApiClient();
