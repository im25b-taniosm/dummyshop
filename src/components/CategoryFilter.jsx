// Aufgabe 3.2 / 4.2: categories ist ein Array von Objekten { slug, name } aus der API.
// «Alle» gehört nicht zur API-Antwort und steht deshalb fest davor.
export default function CategoryFilter({ categories, selected, onSelect }) {
  const allCategories = [{ slug: 'all', name: 'Alle' }, ...categories];

  return (
    <div className="category-filter">
      {allCategories.map((category) => (
        <button
          key={category.slug}
          className={category.slug === selected ? 'category-button active' : 'category-button'}
          aria-pressed={category.slug === selected}
          onClick={() => onSelect(category.slug)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
