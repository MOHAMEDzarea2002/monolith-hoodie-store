import { useEffect } from 'react';
import type { RefObject } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import type { CartLine } from '../data/products';

type Props = {
  open: boolean;
  lines: CartLine[];
  count: number;
  total: number;
  checkoutMsg: string;
  onClose: () => void;
  onQty: (key: string, delta: number) => void;
  onCheckout: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
};

const EASE = [0.22, 0.61, 0.36, 1] as const;

export function BagDrawer({ open, lines, count, total, checkoutMsg, onClose, onQty, onCheckout, closeRef }: Props) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => closeRef.current?.focus(), 500);
    return () => window.clearTimeout(id);
  }, [open, closeRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="scrim"
          className="hood-scrim pointer-events-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      {open && (
        <motion.aside
          key="bag"
          className="hood-cart"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          initial={{ x: '101%' }}
          animate={{ x: '0%' }}
          exit={{ x: '101%' }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 32, mass: 0.9 }}
        >
          <div className="flex items-center justify-between border-b border-[var(--hood-hair)] px-[18px] pt-4 pb-[14px]">
            <h2 className="m-0 text-[11px] font-semibold uppercase tracking-[0.26em]">Your bag</h2>
            <button
              type="button"
              ref={closeRef}
              onClick={onClose}
              aria-label="Close bag"
              className="grid h-[34px] w-[34px] place-items-center rounded-full border border-[var(--hood-hair)] text-[13px] leading-none transition-colors hover:bg-white/8"
            >
              ✕
            </button>
          </div>

          <div className="overflow-y-auto px-[18px] py-1.5">
            {lines.length === 0 ? (
              <p className="m-0 py-[30px] text-xs leading-[1.6] opacity-45">Your bag is empty. Pick a hoodie, choose a size, and add it.</p>
            ) : (
              lines.map((line) => {
                const p = PRODUCTS.filter((item) => item.id === line.id)[0];
                return (
                  <div key={line.key} className="grid grid-cols-[56px_1fr_auto] items-center gap-3 border-b border-white/8 py-3.5">
                    <img src={p.img} alt="" className="h-[70px] w-[56px] rounded-[5px] bg-white object-cover" />
                    <div>
                      <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em]">{p.name}</p>
                      <p className="mt-1 mb-0 text-[10px] uppercase tracking-[0.08em] opacity-45">Size {line.size} · {p.color}</p>
                      <div className="mt-2 inline-flex items-center gap-[9px]">
                        <button type="button" aria-label={'Remove one ' + p.name} onClick={() => onQty(line.key, -1)}
                          className="grid h-6 w-6 place-items-center rounded border border-[var(--hood-hair)] text-xs leading-none transition-colors hover:bg-white/8">−</button>
                        <span className="text-[11px] tabular-nums">{line.qty}</span>
                        <button type="button" aria-label={'Add one more ' + p.name} onClick={() => onQty(line.key, 1)}
                          className="grid h-6 w-6 place-items-center rounded border border-[var(--hood-hair)] text-xs leading-none transition-colors hover:bg-white/8">+</button>
                      </div>
                    </div>
                    <p className="mt-0.5 mb-0 self-start text-xs tabular-nums">${p.price * line.qty}</p>
                  </div>
                );
              })
            )}
          </div>

          <div className="border-t border-[var(--hood-hair)] px-[18px] pt-4 pb-[18px]">
            <p className="m-0 flex items-baseline justify-between text-[11px] uppercase tracking-[0.2em] opacity-60">
              Subtotal <b className="text-[15px] tracking-normal text-[var(--hood-ink)] tabular-nums opacity-100">${total}</b>
            </p>
            <p className="mt-2 mb-3.5 text-[9px] uppercase tracking-[0.12em] opacity-35">Demo store · no payment is taken</p>
            <button
              type="button"
              disabled={count === 0}
              onClick={onCheckout}
              className="min-h-[46px] w-full rounded-full bg-[var(--hood-ink)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0b0b0c] transition-opacity duration-200 disabled:pointer-events-none disabled:opacity-30"
            >
              Checkout
            </button>
            <p className="mt-2.5 mb-0 min-h-3 text-center text-[10px] uppercase tracking-[0.12em] opacity-70" aria-live="polite">{checkoutMsg}</p>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
