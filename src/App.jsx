
import { useEffect, useState } from 'react';
import { fetchPokemons } from './services/pokeApi';
import PokemonList from './components/PokemonList';
import SearchBar from './components/SearchBar';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(20);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchPokemons(limit);
      setPokemons(data);
      setFiltered(data);
      setLoading(false);
    };
    load();
  }, [limit]);

  useEffect(() => {
    setFiltered(
      pokemons.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, pokemons]);

  if (loading) return <div className="loader">Cargando Pokémon...</div>;

  return (
    <div className="app">
      <h1>Pokédex</h1>
      <SearchBar onSearch={setSearch} />
      <PokemonList pokemons={filtered} />
      <button onClick={() => setLimit(limit + 20)}>Cargar más</button>
    </div>
  );
}

export default App;
