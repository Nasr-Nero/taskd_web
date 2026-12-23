import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Attachment, Currency, Level, QuizQuestion } from '@/types';

interface TaskFormState {
  title: string;
  description: string;
  deadline: string;
  attachments: Attachment[];
  skills: string[];
  level: Level;
  currency: Currency;
  min: number;
  max: number;
  questions: QuizQuestion[];
  setField: <K extends keyof Omit<TaskFormState, 'setField' | 'addAttachment' | 'removeAttachment' | 'toggleSkill' | 'reset'>>(
    key: K, value: TaskFormState[K],
  ) => void;
  addAttachment: (a: Attachment) => void;
  removeAttachment: (id: string) => void;
  toggleSkill: (skill: string) => void;
  reset: () => void;
}

const initial = {
  title: '',
  description: '',
  deadline: '',
  attachments: [] as Attachment[],
  skills: [] as string[],
  level: 'Expert' as Level,
  currency: 'XOF' as Currency,
  min: 30000,
  max: 60000,
  questions: [] as QuizQuestion[],
};

export const useTaskForm = create<TaskFormState>()(
  persist(
    (set) => ({
      ...initial,
      setField: (key, value) => set({ [key]: value } as Partial<TaskFormState>),
      addAttachment: (a) => set((s) => ({ attachments: [...s.attachments, a] })),
      removeAttachment: (id) => set((s) => ({ attachments: s.attachments.filter((a) => a.id !== id) })),
      toggleSkill: (skill) =>
        set((s) => ({ skills: s.skills.includes(skill) ? s.skills.filter((x) => x !== skill) : [...s.skills, skill] })),
      reset: () => set(initial),
    }),
    { name: 'taskd-task-form', partialize: (s) => ({ ...s, attachments: s.attachments.map(({ previewUrl: _previewUrl, ...a }) => a) }) },
  ),
);
