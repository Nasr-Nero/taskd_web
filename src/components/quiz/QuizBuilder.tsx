'use client';

import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { questionSchema } from '@/features/quiz/schemas';
import { useTaskForm } from '@/store/task-form';
import { QuestionEditor } from './QuestionEditor';
import { QuestionSidebar } from './QuestionSidebar';
import type { QuizQuestion } from '@/types';

const blank = (): QuizQuestion => ({
  id: crypto.randomUUID(), prompt: '',
  options: Array.from({ length: 4 }, () => ({ id: crypto.randomUUID(), label: '' })),
});

export function QuizBuilder({ onFinish }: { onFinish: () => void }) {
  const { questions, setField } = useTaskForm();
  const [error, setError] = useState('');
  const list = questions.length ? questions : [blank()];
  const [activeId, setActiveId] = useState(list[0].id);
  const active = list.find((q) => q.id === activeId) ?? list[0];

  const update = (q: QuizQuestion) => setField('questions', list.map((x) => (x.id === q.id ? q : x)));
  const add = () => { const q = blank(); setField('questions', [...list, q]); setActiveId(q.id); };
  const remove = (id: string) => {
    const rest = list.filter((q) => q.id !== id);
    setField('questions', rest); setActiveId(rest[0].id);
  };

  const finish = () => {
    for (const [i, q] of list.entries()) {
      const r = questionSchema.safeParse({ prompt: q.prompt, options: q.options });
      if (!r.success) { setActiveId(q.id); return setError(`Question ${i + 1} : ${r.error.issues[0].message}`); }
    }
    setError('');
    onFinish();
  };

  return (
    <div className="card p-10">
      <div className="ml-[225px]">
        <Button variant="outline" size="sm" onClick={add}><PlusCircle className="h-4 w-4" /> Ajouter une question</Button>
      </div>
      <div className="mt-5 flex gap-4">
        <QuestionSidebar questions={list} activeId={active.id} onSelect={setActiveId} onRemove={remove} />
        <div className="flex-1"><QuestionEditor question={active} onChange={update} /></div>
      </div>
      {error && <p role="alert" className="ml-[225px] mt-4 text-sm text-danger">{error}</p>}
      <Button className="ml-[225px] mt-8 w-[260px]" onClick={finish}>Terminer</Button>
    </div>
  );
}
