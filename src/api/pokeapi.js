// pokeapi.js
const API = 'https://pokeapi.co/api/v2';

export async function fetchPokemonList(offset = 0, limit = 24) {
  const res = await fetch(`${API}/pokemon?offset=${offset}&limit=${limit}`);
  return res.json();
}

export async function fetchPokemon(idOrName) {
  const res = await fetch(`${API}/pokemon/${idOrName}`);
  return res.json();
}

export async function fetchTypes() {
  const res = await fetch(`${API}/type`);
  return res.json();
}
