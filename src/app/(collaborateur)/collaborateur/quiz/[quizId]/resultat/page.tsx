import type { Metadata } from 'next';
import { ScoreResult } from '@/components/quiz/ScoreResult';

export const metadata: Metadata = { title: 'Votre score' };

export default function QuizResultPage({ searchParams }: { searchParams: { score?: string } }) {
  const score = Math.min(100, Math.max(0, Number(searchParams.score ?? 0) || 0));
  return <ScoreResult score={score} />;
}
