import { z } from 'zod';

export const applicantDecisionSchema = z.object({ applicantId: z.string(), decision: z.enum(['accept', 'refuse']) });
