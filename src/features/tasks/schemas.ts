import { z } from 'zod';

export const taskInfoSchema = z.object({
  title: z.string().min(3, 'Donnez un nom à la tâche'),
  description: z.string().min(10, 'Décrivez la tâche en quelques phrases'),
  deadline: z.string().min(1, 'Choisissez une date limite'),
});

export const taskSkillsSchema = z.object({
  skills: z.array(z.string()).min(1, 'Choisissez au moins une compétence'),
  min: z.number().positive(),
  max: z.number().positive(),
}).refine((v) => v.max >= v.min, { path: ['max'], message: 'Le maximum doit être supérieur au minimum' });
