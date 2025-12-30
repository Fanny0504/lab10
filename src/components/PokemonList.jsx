
import { useState } from 'react';
import PokemonCard from './PokemonCard';
import { fetchPokemonDetails } from '../services/pokeApi';

function PokemonList({ pokemons }) {
  const [selected, setSelected] = useState(null);

  const select = async (url) => {
    const data = await fetchPokemonDetails(url);
    setSelected(data);
  };

  return (
    <div className="pokemon-list">
      <div className="list">
        {pokemons.map((p, i) => (
          <div key={i} onClick={() => select(p.url)} className="pokemon-item">
            {p.name}
          </div>
        ))}
      </div>
      {selected && <PokemonCard pokemon={selected} />}
    </div>
  );
}

export default PokemonList;
