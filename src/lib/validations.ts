import { z } from 'zod';

export const couponSchema = z
  .object({
    code: z
      .string()
      .min(3, 'Code must be at least 3 characters')
      .max(20, 'Code must be less than 20 characters')
      .regex(/^[A-Z0-9]+$/, 'Code must contain only uppercase letters and numbers')
      .transform((val) => val.toUpperCase()),

    discountType: z.union([z.literal(1), z.literal(2)]),

    discountValue: z.number().positive('Discount value must be positive'),

    minimumOrderAmount: z.number().positive().nullable(),

    validFrom: z.string(),

    validTo: z.string(),

    maxUsage: z.number().int().positive('Max usage must be at least 1'),
  })
  .refine(
    (data) => {
      if (data.discountType === 1) {
        return data.discountValue <= 100;
      }
      return true;
    },
    {
      message: 'Percentage discount cannot exceed 100%',
      path: ['discountValue'],
    },
  )
  .refine((data) => new Date(data.validFrom) < new Date(data.validTo), {
    message: 'Valid to date must be after valid from date',
    path: ['validTo'],
  });

export type CouponFormData = z.infer<typeof couponSchema>;

export const registerSchema = z
  .object({
    email: z.email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const applyCouponSchema = z.object({
  code: z
    .string()
    .min(1, 'Coupon code is required')
    .transform((val) => val.toUpperCase()),

  originalAmount: z
    .number()
    .positive('Order amount must be positive')
    .min(0.01, 'Minimum order is $0.01'),
});
