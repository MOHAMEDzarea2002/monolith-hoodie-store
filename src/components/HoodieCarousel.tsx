import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { PRODUCTS, N } from '../data/products';
import type { CarouselApi } from '../data/products';
import { mix } from '../lib/color';

type Props = {
  apiRef: { current: CarouselApi };
  stageRef: RefObject<HTMLDivElement | null>;
  activeName: string;
  onActive: (i: number) => void;
};

function circular(d: number): number {
  let v = ((d % N) + N) % N;
  if (v > N / 2) v -= N;
  return v;
}

export function HoodieCarousel({ apiRef, stageRef, activeName, onActive }: Props) {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const slider = sliderRef.current;
    if (!stage || !slider) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = { pos: 0, target: 0, vel: 0, drag: false, startX: 0, startPos: 0, lastX: 0, lastT: 0, pVel: 0, moved: 0 };
    const geo = { gap: 300, cw: 300, ch: 400 };
    let rafId: number | null = null;
    let captured = false;
    let lastFrame = 0;
    let shown = 0;

    function measure() {
      const w = slider!.clientWidth;
      const h = slider!.clientHeight;
      const narrow = w < 760;
      let cw = narrow ? Math.min(w * 0.72, 340) : Math.min(w * 0.33, 420);
      const ch = Math.min(cw * (4 / 3), h * 0.94);
      cw = ch * 0.75;
      geo.cw = cw;
      geo.ch = ch;
      geo.gap = narrow ? Math.min(w * 0.8, cw * 1.08) : Math.max(cw * 0.8, w * 0.245);
      stage!.style.setProperty('--hood-cw', cw.toFixed(1) + 'px');
      stage!.style.setProperty('--hood-ch', ch.toFixed(1) + 'px');
    }

    function paint() {
      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const d = circular(i - st.pos);
        const ad = Math.abs(d);
        el.style.setProperty('--x', (d * geo.gap).toFixed(2) + 'px');
        el.style.setProperty('--z', (-ad * geo.cw * 0.55).toFixed(1) + 'px');
        el.style.setProperty('--ry', Math.max(-46, Math.min(46, -d * 20)).toFixed(2) + 'deg');
        el.style.setProperty('--s', (1 - Math.min(ad * 0.1, 0.42)).toFixed(3));
        el.style.setProperty('--o', Math.max(0, 1 - ad * 0.3).toFixed(3));
        el.style.setProperty('--b', (reduced ? 0 : Math.min(ad * 1.4, 3)).toFixed(2) + 'px');
        el.style.setProperty('--px', (d * -16).toFixed(1) + 'px');
        el.style.setProperty('--sat', (1 - Math.min(ad * 0.12, 0.3)).toFixed(2));
        el.style.zIndex = String(200 - Math.round(ad * 10));
        el.style.visibility = ad > 2.6 ? 'hidden' : 'visible';
        el.style.pointerEvents = ad > 1.7 ? 'none' : 'auto';
        el.tabIndex = ad < 0.9 ? 0 : -1;
        if (ad < 0.5) el.setAttribute('data-active', '1');
        else el.removeAttribute('data-active');
      }

      const base = Math.floor(st.pos);
      const f = st.pos - base;
      const a = ((base % N) + N) % N;
      const b = (a + 1) % N;
      stage!.style.backgroundColor = mix(PRODUCTS[a].bg, PRODUCTS[b].bg, f);
      stage!.style.setProperty('--hood-accent', mix(PRODUCTS[a].accent, PRODUCTS[b].accent, f));

      const nearest = ((Math.round(st.pos) % N) + N) % N;
      if (nearest !== shown) {
        shown = nearest;
        onActive(nearest);
      }
    }

    function tick(now: number) {
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (!st.drag) {
        const k = reduced ? 260 : 150;
        const c = reduced ? 40 : 20;
        st.vel += ((st.target - st.pos) * k - st.vel * c) * dt;
        st.pos += st.vel * dt;
        if (Math.abs(st.target - st.pos) < 0.0008 && Math.abs(st.vel) < 0.006) {
          st.pos = st.target;
          st.vel = 0;
          paint();
          rafId = null;
          return;
        }
      }
      paint();
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (rafId !== null) return;
      lastFrame = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function go(i: number) {
      st.target = i;
      if (Math.abs(st.pos - i) < 0.001) {
        st.pos = i;
        st.vel = 0;
        paint();
        return;
      }
      start();
    }

    apiRef.current.go = go;
    apiRef.current.step = (d: number) => go(Math.round(st.pos) + d);
    apiRef.current.tap = (i: number) => {
      if (st.moved > 8) return;
      if (Math.abs(circular(i - st.pos)) > 0.35) go(i);
    };

    function onDown(e: PointerEvent) {
      if (e.button !== undefined && e.button !== 0) return;
      st.drag = true;
      st.moved = 0;
      st.startX = e.clientX;
      st.startPos = st.pos;
      st.lastX = e.clientX;
      st.lastT = performance.now();
      st.pVel = 0;
      captured = false;
      start();
    }

    function onMove(e: PointerEvent) {
      if (!st.drag) return;
      const now = performance.now();
      const dx = e.clientX - st.startX;
      st.moved = Math.max(st.moved, Math.abs(dx));
      if (!captured && Math.abs(dx) > 6) {
        try { slider!.setPointerCapture(e.pointerId); captured = true; } catch { /* ignore */ }
      }
      st.pos = st.startPos - dx / geo.gap;
      const dt = now - st.lastT;
      if (dt > 0) {
        st.pVel = st.pVel * 0.7 + (-(e.clientX - st.lastX) / dt / geo.gap) * 0.3;
        st.lastX = e.clientX;
        st.lastT = now;
      }
      paint();
    }

    function onUp(e: PointerEvent) {
      if (!st.drag) return;
      st.drag = false;
      const proj = st.pos + st.pVel * 0.16;
      const dir = st.pVel > 0.25 ? 1 : st.pVel < -0.25 ? -1 : 0;
      let t = Math.round(proj);
      if (dir !== 0 && Math.abs(t - st.pos) < 0.35) t = Math.round(st.pos) + dir;
      if (Math.abs(t - st.pos) > 3) t = Math.round(st.pos) + 3 * Math.sign(t - st.pos);
      st.target = t;
      st.vel = Math.max(-9, Math.min(9, st.pVel));
      start();
      if (captured) {
        try { slider!.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
        captured = false;
      }
    }

    slider.addEventListener('pointerdown', onDown);
    slider.addEventListener('pointermove', onMove);
    slider.addEventListener('pointerup', onUp);
    slider.addEventListener('pointercancel', onUp);

    const ro = new ResizeObserver(() => { measure(); paint(); });
    ro.observe(slider);
    measure();
    paint();
    start();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(st.pos) + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(st.pos) - 1); }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      slider.removeEventListener('pointerdown', onDown);
      slider.removeEventListener('pointermove', onMove);
      slider.removeEventListener('pointerup', onUp);
      slider.removeEventListener('pointercancel', onUp);
      document.removeEventListener('keydown', onKey);
      ro.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [apiRef, stageRef, onActive]);

  return (
    <main className="hood-slider" ref={sliderRef} aria-roledescription="carousel" aria-label="Hoodie collection">
      <div className="hood-giant" aria-hidden="true">{activeName}</div>
      <div className="hood-track">
        {PRODUCTS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="hood-card"
            ref={(el) => { cardRefs.current[i] = el; }}
            aria-label={p.name + ' hoodie, $' + p.price}
            onClick={() => apiRef.current.tap(i)}
          >
            <span className="hood-num">{String(i + 1).padStart(2, '0')}</span>
            <img src={p.img} alt={p.name + ' oversized hoodie in ' + p.color} draggable={false} />
          </button>
        ))}
      </div>
      <button type="button" className="hood-arrow hood-prev" onClick={() => apiRef.current.step(-1)} aria-label="Previous hoodie">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg>
      </button>
      <button type="button" className="hood-arrow hood-next" onClick={() => apiRef.current.step(1)} aria-label="Next hoodie">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
      </button>
    </main>
  );
}
