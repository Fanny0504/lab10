
import axios from 'axios';

const API = 'https://pokeapi.co/api/v2/pokemon';

export const fetchPokemons = async (limit) => {
  const res = await axios.get(`${API}?limit=${limit}`);
  return res.data.results;
};

export const fetchPokemonDetails = async (url) => {
  const res = await axios.get(url);
  return res.data;
};
