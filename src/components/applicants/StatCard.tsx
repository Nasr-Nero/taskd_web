import { cn } from '@/lib/utils';

type Props = { value: number; label: string; icon: React.ReactNode; tone: 'green' | 'yellow' | 'orange' };

const tones = {
  green: { box: 'bg-[#EDF8F1]', icon: 'bg-[#8CC9A3]' },
  yellow: { box: 'bg-[#FEF3E0]', icon: 'bg-[#FBB916]' },
  orange: { box: 'bg-[#FEEFE6]', icon: 'bg-[#F9A66B]' },
};

export function StatCard({ value, label, icon, tone }: Props) {
  return (
    <div className={cn('flex items-center gap-4 rounded-xl p-6', tones[tone].box)}>
      <span className={cn('flex h-16 w-16 items-center justify-center rounded-full text-white', tones[tone].icon)}>{icon}</span>
      <div>
        <p className="font-display text-4xl font-bold leading-none text-black">{value}</p>
        <p className="mt-1 text-lg">{label}</p>
      </div>
    </div>
  );
}
