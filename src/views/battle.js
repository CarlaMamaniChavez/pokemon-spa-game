// battle.js
import { fetchPokemon } from '../api/pokeapi.js';
import { toggleTheme, getThemeIcon } from '../ui/theme.js';

function getRandomId() {
  return Math.floor(Math.random()*151)+1;
}

export async function renderBattle(app) {
  const isDark = document.documentElement.classList.contains('dark');
  app.innerHTML = `<div class='p-4 flex flex-col items-center'>
    <div class='w-full flex justify-end mb-2'>
      <button id='themeBtn' class='theme-toggle-btn px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white transition' title='${isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}'>${getThemeIcon()}</button>
    </div>
    <h1 class='text-2xl font-bold text-green-400 mb-4'>Modo Batalla</h1>
    <div class='flex gap-4 mb-4'>
      <button id='chooseBtn' class='px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white transition'>Elegir Pokémon</button>
      <button id='randomBtn' class='px-4 py-2 rounded bg-pink-500 hover:bg-pink-600 text-white transition'>Rival Aleatorio</button>
    </div>
    <div id='battleField' class='flex gap-8 items-center'></div>
    <div id='result' class='mt-4 text-xl font-bold'></div>
    <a href='#' class='text-indigo-400 text-sm mt-4 block'>← Volver</a>
  </div>`;
  let player = null, rival = null;
  document.getElementById('themeBtn').onclick = () => toggleTheme();
  document.getElementById('chooseBtn').onclick = async () => {
    const id = prompt('Elige un número de Pokémon (1-151):');
    if (!id) return;
    player = await fetchPokemon(id);
    renderField();
  };
  document.getElementById('randomBtn').onclick = async () => {
    rival = await fetchPokemon(getRandomId());
    renderField();
  };
  function renderField() {
    const field = document.getElementById('battleField');
    field.innerHTML = '';
    if (player) field.innerHTML += `<div class='flex flex-col items-center text-gray-900 dark:text-white'><img src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${player.id}.png' class='w-32 h-32 animate-bounce' /><span>${player.name}</span></div>`;
    if (rival) field.innerHTML += `<div class='flex flex-col items-center text-gray-900 dark:text-white'><img src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${rival.id}.png' class='w-32 h-32 animate-bounce' /><span>${rival.name}</span></div>`;
    if (player && rival) simulateBattle();
  }
  function simulateBattle() {
    const playerPower = player.stats.reduce((a,s)=>a+s.base_stat,0);
    const rivalPower = rival.stats.reduce((a,s)=>a+s.base_stat,0);
    const result = document.getElementById('result');
    setTimeout(() => {
      if (playerPower > rivalPower) {
        result.textContent = '¡Ganaste! 🎉';
        playSound('win');
      } else if (playerPower < rivalPower) {
        result.textContent = 'Perdiste 😢';
        playSound('lose');
      } else {
        result.textContent = '¡Empate!';
        playSound('draw');
      }
    }, 1200);
  }
  function playSound(type) {
    const audio = new Audio(type==='win' ? 'https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7b2.mp3' : type==='lose' ? 'https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7b2.mp3' : 'https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7b2.mp3');
    audio.play();
  }
}
