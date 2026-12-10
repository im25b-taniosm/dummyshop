// Deutsche Namen für die Kategorien von DummyJSON
const CATEGORY_NAMES = {
  beauty: 'Beauty',
  fragrances: 'Düfte',
  furniture: 'Möbel',
  groceries: 'Lebensmittel',
  'home-decoration': 'Wohndeko',
  'kitchen-accessories': 'Küche',
  laptops: 'Laptops',
  'mens-shirts': 'Herrenhemden',
  'mens-shoes': 'Herrenschuhe',
  'mens-watches': 'Herrenuhren',
  'mobile-accessories': 'Handyzubehör',
  motorcycle: 'Motorräder',
  'skin-care': 'Hautpflege',
  smartphones: 'Smartphones',
  'sports-accessories': 'Sport',
  sunglasses: 'Sonnenbrillen',
  tablets: 'Tablets',
  tops: 'Oberteile',
  vehicle: 'Fahrzeuge',
  'womens-bags': 'Damentaschen',
  'womens-dresses': 'Damenkleider',
  'womens-jewellery': 'Schmuck',
  'womens-shoes': 'Damenschuhe',
  'womens-watches': 'Damenuhren',
};

// Macht aus «mens-shoes» den Text «Herrenschuhe».
// Unbekannte Kategorien werden zu «Mens Shoes» (Zusatz Aufgabe 3.2).
export function formatCategory(category) {
  if (CATEGORY_NAMES[category]) return CATEGORY_NAMES[category];
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
