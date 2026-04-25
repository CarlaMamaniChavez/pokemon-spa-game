// pokedex.js
import { fetchPokemon } from '../api/pokeapi.js';
import { renderPokemonCard } from './partials/pokemonCard.js';
import { toggleTheme, getThemeIcon } from '../ui/theme.js';

export async function renderPokedex(app) {
  const pokedex = JSON.parse(localStorage.getItem('pokedex')||'[]');
  const isDark = document.documentElement.classList.contains('dark');
  app.innerHTML = `<div class='p-4'>
    <div class='flex items-center justify-between mb-4'>
      <h1 class='text-2xl font-bold text-pink-400'>Mi Pokédex</h1>
      <button id='themeBtn' class='theme-toggle-btn px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white transition' title='${isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}'>${getThemeIcon()}</button>
    </div>
    <div class='grid grid-cols-2 md:grid-cols-4 gap-4' id='pokedexList'></div>
    <a href='#' class='text-indigo-400 text-sm mt-4 block'>← Volver</a>
  </div>`;
  document.getElementById('themeBtn').onclick = () => toggleTheme();
  const list = document.getElementById('pokedexList');
  if (pokedex.length === 0) {
    list.innerHTML = `<div class='col-span-4 text-center text-gray-500 dark:text-slate-400'>No has capturado ningún Pokémon.</div>`;
    return;
  }
  list.innerHTML = (await Promise.all(pokedex.map(async id => {
    const p = await fetchPokemon(id);
    return `<div class='relative'>${renderPokemonCard({name:p.name}, p.id)}<button class='absolute top-2 right-2 bg-red-500 hover:bg-red-700 text-white text-xs px-2 py-1 rounded' data-id='${p.id}'>Eliminar</button></div>`;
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
