import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { clsx } from 'clsx';

export type AccordionItem = { q: string; a: string };

export const Accordion: React.FC<{ items: AccordionItem[]; className?: string }> = ({
  items,
  className,
}) => {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <div className={clsx('divide-y divide-line border-y border-line', className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left"
              >
                <span
                  className={clsx(
                    'text-[0.95rem] font-semibold leading-snug transition-colors duration-300',
                    isOpen ? 'text-ink' : 'text-ink-soft group-hover:text-ink',
                  )}
                >
                  {item.q}
                </span>
                <span
                  className={clsx(
                    'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'rotate-45 border-ember bg-ember text-[color:var(--on-ember)]'
                      : 'border-line text-ink-soft group-hover:border-ember/50',
                  )}
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 pr-10 text-[0.9rem] leading-relaxed text-ink-soft">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
