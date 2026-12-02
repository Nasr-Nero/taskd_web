import { z } from 'zod';

export const questionSchema = z.object({
  prompt: z.string().min(5, 'Saisissez la question'),
  options: z
    .array(z.object({ label: z.string().min(1, 'Réponse vide'), correct: z.boolean().optional() }))
    .min(2, 'Ajoutez au moins deux réponses')
    .refine((o) => o.some((x) => x.correct), 'Cochez au moins une bonne réponse'),
});
