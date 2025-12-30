
function SearchBar({ onSearch }) {
  return (
    <input
      className="search-bar"
      placeholder="Buscar Pokémon..."
      onChange={e => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;
