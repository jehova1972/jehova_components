import "./search.css";

export default function SearchBar() {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        placeholder="Buscar..."
        className="search-input neumo"
      />
    </div>
  );
}
