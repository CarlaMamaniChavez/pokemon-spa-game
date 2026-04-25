// pokedex.js
import { fetchPokemon } from '../api/pokeapi.js';
import { renderPokemonCard } from './partials/pokemonCard.js';

export async function renderPokedex(app) {
  const pokedex = JSON.parse(localStorage.getItem('pokedex')||'[]');
  app.innerHTML = `<div class='p-4'>
    <h1 class='text-2xl font-bold text-pink-400 mb-4'>Mi Pokédex</h1>
    <div class='grid grid-cols-2 md:grid-cols-4 gap-4' id='pokedexList'></div>
    <a href='#' class='text-indigo-400 text-sm mt-4 block'>← Volver</a>
  </div>`;
  const list = document.getElementById('pokedexList');
  if (pokedex.length === 0) {
    list.innerHTML = `<div class='col-span-4 text-center text-slate-400'>No has capturado ningún Pokémon.</div>`;
    return;
  }
  list.innerHTML = (await Promise.all(pokedex.map(async id => {
    const p = await fetchPokemon(id);
    return `<div class='relative'>${renderPokemonCard({name:p.name}, p.id)}<button class='absolute top-2 right-2 bg-red-500 hover:bg-red-700 text-xs px-2 py-1 rounded' data-id='${p.id}'>Eliminar</button></div>`;
  }))).join('');
  list.querySelectorAll('button[data-id]').forEach(btn => {
    btn.onclick = () => {
      const id = parseInt(btn.dataset.id);
      const newPokedex = pokedex.filter(pid => pid !== id);
      localStorage.setItem('pokedex', JSON.stringify(newPokedex));
      renderPokedex(app);
    };
  });
}
