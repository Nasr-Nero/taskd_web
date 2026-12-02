import { quizMock } from '@/lib/mock-data';
import type { Quiz } from '@/types';

export async function fetchQuiz(_id: string): Promise<Quiz> {
  return quizMock;
}

/** Score en pourcentage. Une question est juste si l'ensemble des réponses cochées = l'ensemble des bonnes réponses. */
export function computeScore(quiz: Quiz, answers: Record<string, string[]>): number {
  const good = quiz.questions.filter((q) => {
    const expected = q.options.filter((o) => o.correct).map((o) => o.id).sort();
    const given = [...(answers[q.id] ?? [])].sort();
    return expected.length === given.length && expected.every((id, i) => id === given[i]);
  }).length;
  return Math.round((good / quiz.questions.length) * 100);
}
