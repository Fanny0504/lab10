function PokemonCard({ pokemon }) {
  const addFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (!favorites.includes(pokemon.name)) {
      favorites.push(pokemon.name);
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  };

  return (
    <div className="pokemon-card">
      <h2>
        {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
      </h2>

      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
      />

      <p><strong>Altura:</strong> {pokemon.height / 10} m</p>
      <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>

      <p>
        <strong>Tipo:</strong>{' '}
        {pokemon.types.map(t => t.type.name).join(', ')}
      </p>

      <button onClick={addFavorite}>⭐ Agregar a favoritos</button>
    </div>
  );
}

export default PokemonCard;
