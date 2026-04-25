// detail.js
import { fetchPokemon } from '../api/pokeapi.js';
import { toggleTheme, getThemeIcon } from '../ui/theme.js';

const TYPE_COLORS = {
  normal: 'bg-gray-400', fire: 'bg-orange-500', water: 'bg-blue-500', grass: 'bg-green-500', electric: 'bg-yellow-400', ice: 'bg-cyan-300', fighting: 'bg-red-700', poison: 'bg-purple-500', ground: 'bg-yellow-700', flying: 'bg-indigo-300', psychic: 'bg-pink-400', bug: 'bg-lime-500', rock: 'bg-yellow-800', ghost: 'bg-indigo-800', dragon: 'bg-indigo-700', dark: 'bg-gray-800', steel: 'bg-gray-500', fairy: 'bg-pink-300'
};

export async function renderDetail(app, id) {
  app.innerHTML = `<div class='flex justify-center items-center min-h-[60vh]'><div class='animate-pulse w-60 h-80 bg-gray-300 dark:bg-slate-700 rounded'></div></div>`;
  const p = await fetchPokemon(id);
  const isDark = document.documentElement.classList.contains('dark');
  app.innerHTML = `<div class='max-w-md mx-auto p-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg flex flex-col gap-4'>
    <div class='flex items-center justify-between'>
      <a href='#' class='text-indigo-400 text-sm'>← Volver</a>
      <button id='themeBtn' class='theme-toggle-btn px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white transition' title='${isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}'>${getThemeIcon()}</button>
    </div>
    <div class='flex flex-col items-center'>
      <img src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png' alt='${p.name}' class='w-40 h-40 object-contain drop-shadow-lg' />
      <span class='text-xs text-gray-500 dark:text-slate-400'>#${p.id.toString().padStart(3,'0')}</span>
      <h2 class='text-2xl font-bold mb-2 text-gray-900 dark:text-white'>${p.name[0].toUpperCase()+p.name.slice(1)}</h2>
      <div class='flex gap-2'>
        ${p.types.map(t => `<span class='px-2 py-1 rounded text-xs font-bold text-white ${TYPE_COLORS[t.type.name]||'bg-slate-500'}'>${t.type.name}</span>`).join('')}
      </div>
    </div>
    <div>
      <h3 class='font-semibold mb-1 text-gray-900 dark:text-white'>Stats</h3>
      <div class='flex flex-col gap-1'>
        ${p.stats.map(s => `<div><span class='text-xs text-gray-700 dark:text-gray-300'>${s.stat.name}</span><div class='w-full bg-gray-200 dark:bg-slate-700 rounded h-3'><div class='h-3 rounded ${s.base_stat>80?'bg-green-400':'bg-yellow-400'}' style='width:${Math.min(s.base_stat,100)}%'></div></div></div>`).join('')}
      </div>
    </div>
    <div>
      <h3 class='font-semibold mb-1 text-gray-900 dark:text-white'>Habilidades</h3>
      <ul class='list-disc list-inside text-sm text-gray-700 dark:text-gray-300'>${p.abilities.map(a=>`<li>${a.ability.name}</li>`).join('')}</ul>
    </div>
    <button id='captureBtn' class='mt-2 px-4 py-2 rounded bg-pink-500 hover:bg-pink-600 text-white transition'>Capturar</button>
  </div>`;
  document.getElementById('themeBtn').onclick = () => toggleTheme();
  document.getElementById('captureBtn').onclick = () => {
    const pokedex = JSON.parse(localStorage.getItem('pokedex')||'[]');
    if (!pokedex.includes(p.id)) {
      pokedex.push(p.id);
      localStorage.setItem('pokedex', JSON.stringify(pokedex));
      alert('¡Capturado!');
    } else {
      alert('Ya está en tu Pokédex');
    }
  };
}
