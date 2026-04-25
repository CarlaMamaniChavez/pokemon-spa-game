// pokemonCard.js
export function renderPokemonCard(pokemon, number) {
  const id = number;
  const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
  // Lazy loading y animación
  return `<div class='group relative bg-white dark:bg-slate-800 rounded-lg shadow-lg p-2 flex flex-col items-center cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300' data-name='${pokemon.name}' data-types=''>
    <a href='#pokemon/${id}' class='w-full flex flex-col items-center'>
      <img src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png' alt='${name}' class='w-20 h-20 object-contain mb-2 group-hover:scale-110 transition-transform duration-300' loading='lazy' />
      <span class='text-xs text-gray-500 dark:text-slate-400'>#${id.toString().padStart(3,'0')}</span>
      <span class='font-semibold text-lg text-gray-900 dark:text-white'>${name}</span>
    </a>
  </div>`;
}
