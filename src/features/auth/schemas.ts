import { z } from 'zod';

export const loginSchema = z.object({
  identifier: z.string().min(1, 'Saisissez votre nom d’utilisateur ou votre email'),
  password: z.string().min(1, 'Saisissez votre mot de passe'),
});

export const signupSchema = z.object({
  lastName: z.string().min(2, 'Saisissez votre nom'),
  firstName: z.string().min(2, 'Saisissez vos prénoms'),
  phone: z.string().min(8, 'Numéro de téléphone invalide'),
  email: z.string().email('Adresse email invalide'),
  profession: z.string().min(2, 'Saisissez votre profession'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
