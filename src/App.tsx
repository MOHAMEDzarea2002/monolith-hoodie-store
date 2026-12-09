import { useCallback, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HoodieCarousel } from './components/HoodieCarousel';
import { DetailPanel } from './components/DetailPanel';
import { BagDrawer } from './components/BagDrawer';
import { PRODUCTS, N } from './data/products';
import type { CartLine, CarouselApi } from './data/products';

export default function App() {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [added, setAdded] = useState(false);
  const [shake, setShake] = useState(0);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const bagBtn = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);
  const api = useRef<CarouselApi>({ go: () => {}, step: () => {}, tap: () => {} });

  const product = PRODUCTS[active];
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const total = cart.reduce((sum, line) => {
    const p = PRODUCTS.find((item) => item.id === line.id);
    return sum + (p ? p.price * line.qty : 0);
  }, 0);

  const onActive = useCallback((i: number) => setActive(i), []);

  function addToBag() {
    if (!size) {
      setMsg('Select a size');
      setShake((s) => s + 1);
      return;
    }
    const key = product.id + '-' + size;
    setCart((prev) => {
      const found = prev.filter((line) => line.key === key)[0];
      if (found) return prev.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line));
      return prev.concat([{ key, id: product.id, size, qty: 1 }]);
    });
    setMsg(product.name + ' · ' + size + ' added');
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  function changeQty(key: string, delta: number) {
    setCart((prev) =>
      prev.flatMap((line) => {
        if (line.key !== key) return [line];
        const qty = line.qty + delta;
        return qty > 0 ? [{ ...line, qty }] : [];
      })
    );
  }

  function openBag() {
    if (stageRef.current) stageRef.current.scrollLeft = 0;
    setCartOpen(true);
  }

  function closeBag() {
    setCartOpen(false);
    bagBtn.current?.focus();
  }

  return (
    <div className="hood-app" ref={stageRef}>
      <div className="hood-glow" aria-hidden="true" />
      <svg className="hood-grain" aria-hidden="true" focusable="false">
        <filter id="hood-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hood-noise)" />
      </svg>

      <Header count={count} onOpenBag={openBag} bagRef={bagBtn} />

      <HoodieCarousel apiRef={api} stageRef={stageRef} activeName={product.name} onActive={onActive} />

      <DetailPanel
        product={product}
        active={active}
        size={size}
        msg={msg}
        added={added}
        shake={shake}
        onSize={(s) => { setSize(s); setMsg(''); }}
        onAdd={addToBag}
        apiRef={api}
      />

      <nav className="hood-dots" aria-label="Slides">
        {PRODUCTS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="hood-dot"
            aria-label={'Go to ' + p.name}
            aria-current={i === active}
            onClick={() => api.current.go(i)}
          />
        ))}
      </nav>

      <p className="hood-sr" aria-live="polite">{product.name + ', ' + product.color + ', $' + product.price}</p>

      <BagDrawer
        open={cartOpen}
        lines={cart}
        count={count}
        total={total}
        checkoutMsg={checkoutMsg}
        onClose={closeBag}
        onQty={changeQty}
        onCheckout={() => setCheckoutMsg('Demo store — nothing was charged.')}
        closeRef={closeBtn}
      />
      {N === 0 && <span className="hidden">No products</span>}
    </div>
  );
}
