// theme.js
export function initTheme() {
  const dark = localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.body.classList.toggle('bg-slate-900', dark);
  document.body.classList.toggle('bg-white', !dark);
}

export function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  document.body.classList.toggle('bg-slate-900', isDark);
  document.body.classList.toggle('bg-white', !isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
