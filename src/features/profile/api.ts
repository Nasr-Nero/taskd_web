import { api } from '@/lib/api-client';
import type { CvValues } from './schemas';

export const saveCv = (cv: CvValues) => api.put('/profile/cv', cv);
