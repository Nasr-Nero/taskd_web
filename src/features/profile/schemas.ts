import { z } from 'zod';

export const cvSchema = z.object({
  role: z.string().min(2, 'Saisissez votre fonction'),
  bio: z.string().min(10, 'Présentez-vous en quelques phrases'),
  experiences: z.array(z.object({
    name: z.string().min(2), fromMonth: z.string(), fromYear: z.string(), toMonth: z.string(), toYear: z.string(), activity: z.string(),
  })),
  skills: z.array(z.object({ name: z.string().min(2), description: z.string() })),
});
export type CvValues = z.infer<typeof cvSchema>;
