interface WashiTapeProps {
  color?: 'pink' | 'mint' | 'yellow' | 'lavender';
  className?: string;
}

const COLOR_MAP = {
  pink: 'bg-pink-soft/80 border-pink-main/30',
  mint: 'bg-note-mint/85 border-emerald-300/40',
  yellow: 'bg-note-yellow/85 border-amber-300/40',
  lavender: 'bg-note-lavender/85 border-purple-300/40',
};

export function WashiTape({ color = 'pink', className = '' }: WashiTapeProps) {
  return (
    <div
      className={`h-6 w-24 border-x border-dashed backdrop-blur-[1px] shadow-xs pointer-events-none select-none ${COLOR_MAP[color]} ${className}`}
      aria-hidden="true"
    />
  );
}
