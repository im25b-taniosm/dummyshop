import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, onAddToCart, showCategory }) {
  // Zusatz 2.1: Meldung bei leerem Array
  if (products.length === 0) {
    return <p className="empty">Keine Produkte gefunden.</p>;
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          showCategory={showCategory}
        />
      ))}
    </section>
  );
}
