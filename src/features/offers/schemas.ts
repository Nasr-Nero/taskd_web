import { z } from 'zod';

export const offerSchema = z
  .object({
    name: z.string().min(3, 'Donnez un nom à votre offre'),
    city: z.string().min(2, 'Saisissez la ville'),
    currency: z.enum(['XOF', 'EUR', 'USD']),
    min: z.coerce.number().positive('Montant invalide'),
    max: z.coerce.number().positive('Montant invalide'),
  })
  .refine((v) => v.max >= v.min, { path: ['max'], message: 'Le maximum doit être supérieur au minimum' });

export type OfferValues = z.infer<typeof offerSchema>;
