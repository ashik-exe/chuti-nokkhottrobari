import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { clsx } from 'clsx';

type Props = React.ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'ghost' | 'quiet';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
};

/**
 * Pill button that leans toward the cursor (max 6px) and springs back.
 * The pull is small on purpose — motion should feel like weight, not tracking.
 */
export const MagneticButton: React.FC<Props> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  icon,
  ...rest
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 8);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onBlur={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.975 }}
      className={clsx(
        'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight',
        'transition-colors duration-300 will-change-transform',
        size === 'sm' && 'px-4 py-2 text-[0.78rem]',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3.5 text-[0.95rem]',
        variant === 'primary' &&
          'bg-ember text-[color:var(--on-ember)] shadow-[0_10px_30px_-14px_var(--ember)] hover:brightness-105',
        variant === 'ghost' &&
          'border border-line bg-[color:color-mix(in_srgb,var(--paper)_60%,transparent)] text-ink hover:border-ember/50 hover:bg-ember-soft',
        variant === 'quiet' && 'text-ink-soft hover:text-ink',
        className,
      )}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {icon}
      </span>
    </motion.button>
  );
};
