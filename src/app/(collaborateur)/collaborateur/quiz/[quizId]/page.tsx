import type { Metadata } from 'next';
import { QuizPlayer } from '@/components/quiz/QuizPlayer';

export const metadata: Metadata = { title: 'Quiz' };

export default function QuizPage({ params }: { params: { quizId: string } }) {
  return <div className="mx-auto max-w-[1140px]"><QuizPlayer quizId={params.quizId} /></div>;
}
