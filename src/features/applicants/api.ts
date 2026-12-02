import { applicants } from '@/lib/mock-data';
import type { Applicant } from '@/types';

export async function fetchApplicants(_offerId: string): Promise<Applicant[]> {
  return applicants;
}
export async function fetchApplicant(id: string): Promise<Applicant | undefined> {
  return applicants.find((a) => a.id === id);
}
