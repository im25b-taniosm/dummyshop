import { formatPrice } from '../utils/formatPrice.js';

export default function CartItem({ item, onChangeQuantity, onRemove }) {
  const isAtStockLimit = item.quantity >= item.stock;

  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt="" />
      <div className="cart-item-info">
        <p className="cart-item-title">{item.title}</p>
        <p className="cart-item-price">{formatPrice(item.price)} pro Stück</p>

        <div className="cart-item-controls">
          <button
            className="qty-button"
            aria-label={`${item.title}: eins weniger`}
            onClick={() => onChangeQuantity(item.id, -1)}
          >
            −
          </button>
          <span className="cart-item-quantity">{item.quantity}</span>
          <button
            className="qty-button"
            aria-label={`${item.title}: eins mehr`}
            disabled={isAtStockLimit}
            onClick={() => onChangeQuantity(item.id, 1)}
          >
            +
          </button>
          <button
            className="remove-button"
            aria-label={`${item.title} entfernen`}
            onClick={() => onRemove(item.id)}
          >
            Entfernen
          </button>
        </div>
      </div>
      <p className="cart-item-total">{formatPrice(item.price * item.quantity)}</p>
    </li>
  );
}
