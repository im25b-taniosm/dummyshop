import { formatPrice } from '../utils/formatPrice.js';
import { formatCategory } from '../utils/formatCategory.js';

export default function ProductCard({ product, onAddToCart, showCategory }) {
  // Bedingungen vor dem return berechnen (Aufgabe 2.2)
  const hasBrand = Boolean(product.brand);
  const hasDiscount = product.discountPercentage >= 10;
  const isSoldOut = product.stock === 0;
  const isLowStock = product.stock >= 1 && product.stock <= 9;

  // Kategorie nur zeigen, wenn «Alle» gewählt ist – sonst steht sie schon im Filter
  const meta = [showCategory && formatCategory(product.category), hasBrand && product.brand]
    .filter(Boolean)
    .join(' · ');

  return (
    <article className={isSoldOut ? 'product-card sold-out' : 'product-card'}>
      <div className="product-card-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {hasDiscount && (
          <span className="discount-badge">−{Math.round(product.discountPercentage)} %</span>
        )}
      </div>

      {meta && <p className="product-card-meta">{meta}</p>}
      <h2 className="product-card-title">{product.title}</h2>
      {/* Zusatz 1.3: Bewertung mit einer Nachkommastelle */}
      <p className="product-card-rating">
        <span aria-hidden="true">&#9733;</span> {product.rating.toFixed(1)}
      </p>

      <div className="product-card-buy">
        <div>
          <p className="product-card-price">{formatPrice(product.price)}</p>
          {isLowStock && <p className="low-stock">Nur noch {product.stock} an Lager</p>}
          {isSoldOut && <p className="sold-out-label">Ausverkauft</p>}
        </div>
        <button
          className="add-button"
          disabled={isSoldOut}
          aria-label={isSoldOut ? `${product.title} ist ausverkauft` : `${product.title} in den Warenkorb`}
          title={isSoldOut ? 'Ausverkauft' : 'In den Warenkorb'}
          onClick={() => onAddToCart(product)}
        >
          +
        </button>
      </div>
    </article>
  );
}
