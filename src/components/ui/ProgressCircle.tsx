import { cn } from '@/lib/utils';

type Props = { value: number; size?: number; stroke?: number; className?: string; showLabel?: boolean };

/** Anneau de score : vert ≥ 50, jaune ≥ 30, rouge en dessous. */
export function ProgressCircle({ value, size = 36, stroke = 4, className, showLabel = true }: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = value >= 50 ? '#16A34A' : value >= 30 ? '#FBB916' : '#E5483B';
  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Score ${value} sur 100`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEE" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * value) / 100}
        />
      </svg>
      {showLabel && <span className="absolute text-[10px] font-bold text-ink">{value}</span>}
    </div>
  );
}
