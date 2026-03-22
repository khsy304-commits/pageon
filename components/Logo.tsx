function PowerIcon({ size, color }: { size: number; color: string }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.36;
  const sw = size * 0.108;
  const halfGapRad = (30 * Math.PI) / 180;

  const sx = cx + r * Math.sin(halfGapRad);
  const sy = cy - r * Math.cos(halfGapRad);
  const ex = cx - r * Math.sin(halfGapRad);
  const ey = sy;
  const lineTopY = cy - r * 1.3;
  const lineBotY = cy - r * 0.08;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Arc — large arc clockwise, leaving 60° gap at top */}
      <path
        d={`M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`}
        stroke={color}
        strokeWidth={sw.toFixed(2)}
        strokeLinecap="round"
      />
      {/* Vertical line through the gap */}
      <line
        x1={cx.toFixed(2)} y1={lineTopY.toFixed(2)}
        x2={cx.toFixed(2)} y2={lineBotY.toFixed(2)}
        stroke={color}
        strokeWidth={sw.toFixed(2)}
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  textSize?: string;
  iconSize?: number;
  variant?: 'light' | 'dark';
}

export default function Logo({
  className = '',
  textSize = 'text-2xl',
  iconSize = 22,
  variant = 'light',
}: LogoProps) {
  const pageColor = variant === 'dark' ? '#FFFFFF' : '#1B2464';
  const onColor = variant === 'dark' ? '#60A5FA' : '#4B9CD3';

  return (
    <span
      className={`inline-flex items-center font-extrabold tracking-tight select-none ${textSize} ${className}`}
    >
      <span style={{ color: pageColor }}>Page</span>
      <span className="inline-flex items-center mx-px">
        <PowerIcon size={iconSize} color={onColor} />
      </span>
      <span style={{ color: onColor }}>n</span>
    </span>
  );
}
