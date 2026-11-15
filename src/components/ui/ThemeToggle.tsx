import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext.tsx';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { clsx } from 'clsx';

/**
 * The signature control: a two-world switch.
 * Daylight = sun disc with radiating ticks. Starlight = lantern moon with
 * three constellations that twinkle in only at night.
 */
export const ThemeToggle: React.FC<{
  showLabel?: boolean;
  className?: string;
  /** Render for a dark photograph header rather than paper. */
  onDark?: boolean;
}> = ({ showLabel = false, className, onDark = false }) => {
  const { isNight, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <div className={clsx('flex items-center gap-2.5', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={isNight}
        aria-label={t.meta.themeAria}
        onClick={toggleTheme}
        className={clsx(
          'group relative h-9 w-[60px] shrink-0 rounded-full border transition-colors duration-500 ease-silk',
          isNight
            ? 'border-[color:rgba(243,202,134,0.42)] bg-[#131b34]'
            : onDark
              ? 'border-white/30 bg-white/20'
              : 'border-[color:rgba(27,33,26,0.16)] bg-[#f4e7cd]',
        )}
      >
        {/* Ambient sky wash inside the rail */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <motion.span
            className="absolute inset-0"
            animate={{
              opacity: isNight ? 1 : 0,
            }}
            transition={{ duration: 0.5 }}
            style={{
              background:
                'radial-gradient(120% 160% at 78% 24%, rgba(96,124,212,.55), transparent 62%)',
            }}
          />
          <motion.span
            className="absolute inset-0"
            animate={{ opacity: isNight ? 0 : 1 }}
            transition={{ duration: 0.5 }}
            style={{
              background:
                'radial-gradient(120% 160% at 22% 26%, rgba(255,214,140,.9), transparent 66%)',
            }}
          />
        </span>

        {/* Thumb */}
        <motion.span
          aria-hidden
          className="absolute left-1 top-1 grid h-7 w-7 place-items-center rounded-full shadow-[0_2px_8px_rgba(20,20,20,.28)]"
          animate={{
            x: isNight ? 24 : 0,
            backgroundColor: isNight ? '#f3ca86' : '#fffaf0',
          }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: 'spring', stiffness: 420, damping: 26, mass: 0.6 }
          }
        >
          {isNight ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
              <path
                d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.7 8.7 0 1 0 11 11Z"
                fill="#2a1f0c"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
              <circle cx="12" cy="12" r="4.1" fill="#c8871f" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <motion.line
                  key={deg}
                  x1="12"
                  y1="3.1"
                  x2="12"
                  y2="1.4"
                  stroke="#c8871f"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 12 12)`}
                  animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 4, repeat: Infinity, delay: deg / 800 }}
                />
              ))}
            </svg>
          )}
        </motion.span>

        {/* Constellation specks, only alive at night */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: isNight ? 1 : 0 }}
          transition={{ duration: 0.45 }}
        >
          {[
            { x: 11, y: 9, s: 2 },
            { x: 16, y: 15, s: 1.4 },
            { x: 8, y: 20, s: 1.2 },
          ].map((d, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-[#f6e2b6]"
              style={{ left: d.x, top: d.y, width: d.s, height: d.s }}
              animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.7 }}
            />
          ))}
        </motion.span>
      </button>

      {showLabel && (
        <span
          className={clsx(
            'eyebrow hidden text-[0.62rem] lg:inline',
            onDark && '!text-[#fdf8ee]/70',
          )}
        >
          {isNight ? t.meta.themeNight : t.meta.themeDay}
        </span>
      )}
    </div>
  );
};
