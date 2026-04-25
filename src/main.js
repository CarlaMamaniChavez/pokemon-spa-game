// Punto de entrada principal
import { router } from './router.js';
import { initTheme } from './ui/theme.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  router();
});

window.addEventListener('hashchange', router);
