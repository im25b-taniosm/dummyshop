export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      type="search"
      placeholder="Produkte suchen…"
      aria-label="Produkte suchen"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
