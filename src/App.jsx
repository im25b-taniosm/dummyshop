import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchBar from './components/SearchBar.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';
import { formatCategory } from './utils/formatCategory.js';
import { toChf } from './utils/toChf.js';

const API_URL =
  'https://dummyjson.com/products?limit=0&select=title,description,price,discountPercentage,rating,stock,brand,category,thumbnail';
const CATEGORIES_URL = 'https://dummyjson.com/products/categories';

// Aufgabe 5.4: Warenkorb beim Start aus localStorage lesen
function loadCart() {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

  const [cart, setCart] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // fetch ist ein Seiteneffekt: Er passiert ausserhalb von React. Stünde er direkt in der
  // Komponente, würde er bei jedem Rendern neu starten, setProducts würde wieder rendern
  // und so weiter – eine Endlosschleife mit hunderten Anfragen. Im useEffect läuft er erst
  // nach dem Rendern. Das leere [] bedeutet: keine Abhängigkeiten, der Effekt läuft nur
  // einmal beim Start (im Dev-Modus wegen StrictMode zweimal).
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Produkte konnten nicht geladen werden (HTTP ${response.status}).`);
        }
        const data = await response.json();
        // Preise einmal beim Laden von USD in CHF umrechnen, danach rechnet alles in Franken
        setProducts(data.products.map((product) => ({ ...product, price: toChf(product.price) })));
      } catch (err) {
        // Netzwerkfehler (offline) haben eine englische Meldung, darum eine eigene
        setError(
          err.message.startsWith('Produkte')
            ? err.message
            : 'Produkte konnten nicht geladen werden. Prüfe deine Internetverbindung.',
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Aufgabe 4.2: Eigener Effekt für die Kategorien. Schlägt er fehl, laufen die Produkte
  // trotzdem, weil die beiden Anfragen unabhängig sind. Es erscheint dann nur «Alle».
  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(CATEGORIES_URL);
        if (!response.ok) return;
        const data = await response.json();
        // Die API liefert englische Namen, darum setzen wir eigene deutsche Namen ein
        setCategories(
          data.map((c) => {
            const slug = typeof c === 'string' ? c : c.slug;
            return { slug, name: formatCategory(slug) };
          }),
        );
      } catch {
        // Kategorien sind nicht nötig, der Shop funktioniert auch ohne
      }
    }

    loadCategories();
  }, []);

  // Aufgabe 5.4: Warenkorb bei jeder Änderung speichern
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Aufgabe 5.1: in den Warenkorb legen, nie mehr als an Lager
  function addToCart(product) {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      if (!existing) {
        return [...prevCart, { ...product, quantity: 1 }];
      }
      if (existing.quantity >= product.stock) {
        return prevCart;
      }
      return prevCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
  }

  // Aufgabe 5.3: Menge ändern (amount ist 1 oder -1)
  function changeQuantity(id, amount) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.min(item.quantity + amount, item.stock) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Aufgaben 3.1 und 3.2: Suche (Titel, Marke, Beschreibung) und Kategorie zusammen
  const searchTerm = search.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    const text = `${product.title} ${product.brand ?? ''} ${product.description}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  // Aufgabe 3.3: zuerst eine Kopie, dann sortieren
  const sortedProducts = [...visibleProducts];
  if (sortOrder === 'price-asc') sortedProducts.sort((a, b) => a.price - b.price);
  if (sortOrder === 'price-desc') sortedProducts.sort((a, b) => b.price - a.price);
  if (sortOrder === 'rating-desc') sortedProducts.sort((a, b) => b.rating - a.rating);

  return (
    <>
      <Header
        itemCount={itemCount}
        isCartOpen={isCartOpen}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="container">
        <div className="toolbar">
          <div className="toolbar-row">
            <SearchBar value={search} onChange={setSearch} />
            <select
              className="sort"
              aria-label="Sortieren"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
              <option value="default">Empfohlen</option>
              <option value="price-asc">Preis aufsteigend</option>
              <option value="price-desc">Preis absteigend</option>
              <option value="rating-desc">Beste Bewertung</option>
            </select>
          </div>
          <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
        </div>

        {isLoading && <p className="loading">Produkte werden geladen…</p>}
        {error && <p className="error">{error}</p>}
        {!isLoading && !error && (
          <>
            <p className="product-count">
              {sortedProducts.length} von {products.length} Produkten
            </p>
            <ProductList
              products={sortedProducts}
              onAddToCart={addToCart}
              showCategory={category === 'all'}
            />
          </>
        )}
      </main>

      <Footer />

      {isCartOpen && (
        <Cart
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      )}
    </>
  );
}
