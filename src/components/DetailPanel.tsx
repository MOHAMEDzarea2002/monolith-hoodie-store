import { PRODUCTS, SIZES, N } from '../data/products';
import type { CarouselApi, Product } from '../data/products';

type Props = {
  product: Product;
  active: number;
  size: string | null;
  msg: string;
  added: boolean;
  shake: number;
  onSize: (s: string) => void;
  onAdd: () => void;
  apiRef: { current: CarouselApi };
};

export function DetailPanel({ product, active, size, msg, added, shake, onSize, onAdd, apiRef }: Props) {
  return (
    <footer className="hood-detail">
      <div className="hood-id">
        <p className="hood-idx">{String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</p>
        <h1 className="hood-name">{product.name}</h1>
        <p className="hood-sub">{product.sub}</p>
      </div>

      <div className="hood-mid">
        <div className="hood-row">
          <span className="hood-lbl">Colour</span>
          <div className="hood-swatches" role="group" aria-label="Colourway">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className="hood-sw"
                style={{ background: p.hex }}
                aria-label={p.name + ', ' + p.color}
                aria-current={i === active}
                onClick={() => apiRef.current.go(i)}
              />
            ))}
          </div>
        </div>
        <div className="hood-row">
          <span className="hood-lbl">Size</span>
          <div className={'hood-sizes' + (shake > 0 ? ' is-shake' : '')} key={shake} role="group" aria-label="Size">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className="hood-sz"
                aria-pressed={size === s}
                onClick={() => onSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="hood-buy">
        <div className="hood-pricing">
          <p className="hood-price">${product.price}</p>
          <p className="hood-msg" aria-live="polite">{msg}</p>
        </div>
        <button type="button" className={'hood-add' + (added ? ' is-added' : '')} onClick={onAdd}>
          {added ? 'Added' : 'Add to bag'}
        </button>
      </div>
    </footer>
  );
}
