import { z } from 'zod';
export const contributionSchema = z.object({ fullName: z.string().trim().min(2, 'Enter your full name.'), email: z.email('Enter a valid email address.'), amount: z.coerce.number().positive('Enter an amount greater than zero.').refine(v => Number.isSafeInteger(Math.round(v * 100)) && Math.abs(v * 100 - Math.round(v * 100)) < 0.0001, 'Use no more than two decimal places.') });
export function validateContribution(input: unknown, minimum = 0) { const result = contributionSchema.safeParse(input); if (!result.success) return { valid: false as const, error: result.error.issues[0]?.message ?? 'Check your details.' }; if (result.data.amount < minimum) return { valid: false as const, error: `The minimum contribution is ₦${minimum}.` }; return { valid: true as const, data: result.data }; }
export function goalPercentage(amount: number, target: number) { return target > 0 ? amount * 100 / target : 0; }
export const naira = (amount: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(amount);
export const contactEmail = 'otemidola@gmail.com';
