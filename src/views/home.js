// home.js
import { fetchPokemonList, fetchTypes } from '../api/pokeapi.js';
import { renderPokemonCard } from './partials/pokemonCard.js';
import { toggleTheme, getThemeIcon } from '../ui/theme.js';

export async function renderHome(app) {
  const isDark = document.documentElement.classList.contains('dark');
  app.innerHTML = `<div class='p-4 flex flex-col gap-4'>
    <div class='flex flex-col md:flex-row gap-2 items-center justify-between'>
      <h1 class='text-3xl font-bold text-yellow-400 drop-shadow'>Pokémon</h1>
      <div class='flex gap-2'>
        <input id='search' type='text' placeholder='Buscar por nombre...' class='rounded px-2 py-1 text-black' />
        <select id='typeFilter' class='rounded px-2 py-1 text-black'></select>
        <button id='themeBtn' class='theme-toggle-btn ml-2 px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white transition' title='${isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}'>${getThemeIcon()}</button>
        <a href='#pokedex' class='ml-2 px-2 py-1 rounded bg-pink-500 hover:bg-pink-600 text-white transition'>Mi Pokédex</a>
        <a href='#battle' class='ml-2 px-2 py-1 rounded bg-green-500 hover:bg-green-600 text-white transition'>Batalla</a>
      </div>
    </div>
    <div id='pokemonList' class='grid grid-cols-2 md:grid-cols-4 gap-4'></div>
    <div id='skeletons' class='grid grid-cols-2 md:grid-cols-4 gap-4'></div>
  </div>`;

  // Skeleton loading
  const skeletons = Array.from({length: 24}, (_,i) => `<div class='animate-pulse bg-gray-300 dark:bg-slate-700 h-40 rounded'></div>`).join('');
  document.getElementById('skeletons').innerHTML = skeletons;

  // Cargar tipos
  const types = await fetchTypes();
  const typeFilter = document.getElementById('typeFilter');
  typeFilter.innerHTML = `<option value=''>Todos</option>` + types.results.map(t => `<option value='${t.name}'>${t.name[0].toUpperCase()+t.name.slice(1)}</option>`).join('');

  // Cargar Pokémon
  const data = await fetchPokemonList();
  const list = document.getElementById('pokemonList');
  document.getElementById('skeletons').innerHTML = '';
  list.innerHTML = data.results.map((p, i) => renderPokemonCard(p, i+1)).join('');

  // Eventos
  document.getElementById('themeBtn').onclick = () => toggleTheme();
  document.getElementById('search').oninput = e => {
    const val = e.target.value.toLowerCase();
    Array.from(list.children).forEach(card => {
      card.style.display = card.dataset.name.includes(val) ? '' : 'none';
    });
  };
  typeFilter.onchange = e => {
    const val = e.target.value;
    Array.from(list.children).forEach(card => {
      card.style.display = !val || card.dataset.types.includes(val) ? '' : 'none';
    });
  };
}
