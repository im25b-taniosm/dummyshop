import { useEffect, useRef } from 'react';
import CartItem from './CartItem.jsx';
import { formatPrice } from '../utils/formatPrice.js';

// Bonus Aufgabe 5.5: Versandregeln
const FREE_SHIPPING_FROM = 50;
const SHIPPING_COST = 7;

export default function Cart({ items, onClose, onChangeQuantity, onRemove, onClear }) {
  // Das Total stimmt nach jeder Änderung, weil es bei jedem Rendern neu aus items
  // berechnet wird und React nach jeder Änderung am State cart neu rendert.
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const missingForFreeShipping = FREE_SHIPPING_FROM - subtotal;

  const panelRef = useRef(null);
  const closeRef = useRef(null);
  // onClose in einer Ref, damit der Effekt nur beim Öffnen läuft (nicht bei jeder Änderung)
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Wie ein richtiger Dialog: Fokus ins Panel, Esc schliesst, Tab bleibt im Panel,
  // und die Seite dahinter scrollt nicht mit
  useEffect(() => {
    closeRef.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(event) {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = panelRef.current.querySelectorAll('button:not(:disabled)');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = oldOverflow;
    };
  }, []);

  function handleClear() {
    if (window.confirm('Willst du den Warenkorb wirklich leeren?')) {
      onClear();
    }
  }

  return (
    <>
      <div className="cart-backdrop" onClick={onClose}></div>
      <aside
        ref={panelRef}
        className="cart"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-head">
          <h2 id="cart-title">Dein Warenkorb</h2>
          <button
            ref={closeRef}
            className="cart-close"
            aria-label="Warenkorb schliessen" onClick={onClose}>
            &times;
          </button>
        </div>

        {items.length === 0 ? (
          <p className="cart-empty">
            Dein Warenkorb ist leer. Lege ein Produkt hinein, dann erscheint es hier.
          </p>
        ) : (
          <>
            <ul className="cart-items">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onChangeQuantity={onChangeQuantity}
                  onRemove={onRemove}
                />
              ))}
            </ul>

            <dl className="cart-summary">
              <div>
                <dt>Zwischensumme</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Versand</dt>
                <dd>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</dd>
              </div>
              <div className="cart-total">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            {shipping > 0 && (
              <p className="shipping-hint">
                Noch {formatPrice(missingForFreeShipping)} bis zum Gratisversand.
              </p>
            )}

            <button className="clear-button" onClick={handleClear}>
              Warenkorb leeren
            </button>
          </>
        )}
      </aside>
    </>
  );
}
