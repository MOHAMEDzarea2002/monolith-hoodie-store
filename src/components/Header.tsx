import type { RefObject } from 'react';

type Props = {
  count: number;
  onOpenBag: () => void;
  bagRef: RefObject<HTMLButtonElement | null>;
};

export function Header({ count, onOpenBag, bagRef }: Props) {
  return (
    <header className="hood-bar">
      <a className="hood-mark" href="#" onClick={(e) => e.preventDefault()}>
        MONOLITH<sup>®</sup>
      </a>
      <p className="hood-season">S/S 26 — Oversized hoodie series</p>
      <button type="button" className="hood-bag" ref={bagRef} onClick={onOpenBag} aria-haspopup="dialog">
        Bag <b>{count}</b>
      </button>
    </header>
  );
}
