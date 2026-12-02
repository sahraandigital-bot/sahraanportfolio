import type { ReactNode } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/** Wraps children in an inline-flex span that applies the magnetic effect. */
export function Magnetic({ children, strength = 0.3, className = '' }: MagneticProps) {
  const ref = useMagnetic<HTMLSpanElement>(strength);
  return (
    <span ref={ref} className={`magnetic ${className}`.trim()}>
      {children}
    </span>
  );
}
