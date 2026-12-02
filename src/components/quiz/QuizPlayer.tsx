'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { ProgressCircle } from '@/components/ui/ProgressCircle';
import { computeScore } from '@/features/quiz/api';
import { useQuiz } from '@/features/quiz/hooks';
import { ROUTES } from '@/lib/constants';

export function QuizPlayer({ quizId }: { quizId: string }) {
  const router = useRouter();
  const { data: quiz, isLoading } = useQuiz(quizId);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  if (isLoading || !quiz) return <p className="text-muted">Chargement du quiz…</p>;

  const q = quiz.questions[index];
  const multiple = q.options.filter((o) => o.correct).length > 1;
  const selected = answers[q.id] ?? [];
  const last = index === quiz.questions.length - 1;
  const total = quiz.questions.length;

  const toggle = (id: string) =>
    setAnswers((a) => {
      const cur = a[q.id] ?? [];
      const next = multiple ? (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]) : [id];
      return { ...a, [q.id]: next };
    });

  const next = () => (last ? router.push(ROUTES.collaborateur.quizResult(quizId, computeScore(quiz, answers))) : setIndex(index + 1));

  return (
    <div className="card p-12">
      <header className="flex items-center justify-between">
        <h1 className="font-display text-[28px] font-normal">Quiz <strong>{index + 1}</strong><span className="text-lg font-bold">/{total}</span></h1>
        <ProgressCircle value={Math.round(((index + 1) / total) * 100)} size={44} showLabel={false} />
      </header>

      <div className="mx-auto mt-12 max-w-[700px]">
        <p className="text-base leading-6">{q.prompt}</p>
        {multiple && <p className="mt-1 text-sm text-muted">Plusieurs réponses possibles.</p>}
        <ul className="mt-6 space-y-5">
          {q.options.map((o) => (
            <li key={o.id} className="flex items-center gap-4">
              <Checkbox checked={selected.includes(o.id)} onChange={() => toggle(o.id)} label={o.label} />
              <button onClick={() => toggle(o.id)} className="h-[50px] flex-1 rounded-lg border border-line px-5 text-left text-sm hover:border-primary">{o.label}</button>
            </li>
          ))}
        </ul>
        <Button className="mt-14 w-[260px]" disabled={!selected.length} onClick={next}>{last ? 'Terminer' : 'Suivant'}</Button>
      </div>
    </div>
  );
}
