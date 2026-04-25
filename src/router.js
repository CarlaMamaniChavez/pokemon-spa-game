// router.js
import { renderHome } from './views/home.js';
import { renderDetail } from './views/detail.js';
import { renderBattle } from './views/battle.js';
import { renderPokedex } from './views/pokedex.js';

export function router() {
  const app = document.getElementById('app');
  const hash = location.hash.replace('#', '');
  if (hash.startsWith('pokemon/')) {
    const id = hash.split('/')[1];
    renderDetail(app, id);
  } else if (hash === 'battle') {
    renderBattle(app);
  } else if (hash === 'pokedex') {
    renderPokedex(app);
  } else {
    renderHome(app);
  }
}
