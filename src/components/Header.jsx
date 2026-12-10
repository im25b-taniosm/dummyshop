import { useEffect, useRef } from 'react';

export default function Header({ itemCount, isCartOpen, onCartClick }) {
  const cartButtonRef = useRef(null);
  const wasOpen = useRef(false);

  // Wird der Warenkorb geschlossen, springt der Fokus zurück auf den Button
  useEffect(() => {
    if (wasOpen.current && !isCartOpen) cartButtonRef.current?.focus();
    wasOpen.current = isCartOpen;
  }, [isCartOpen]);

  return (
    <header className="header">
      <a className="logo" href="/">
        DummyShop
      </a>
      <button
        ref={cartButtonRef}
        className="cart-button"
        aria-haspopup="dialog"
        aria-expanded={isCartOpen}
        onClick={onCartClick}
      >
        Warenkorb
        {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
      </button>
    </header>
  );
}
