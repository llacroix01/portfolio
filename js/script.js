document.getElementById('y').textContent = new Date().getFullYear();
const btn = document.getElementById('langBtn');
function setLang(fr) {
  document.body.classList.toggle('fr', fr);
  document.documentElement.lang = fr ? 'fr' : 'en';
  btn.textContent = fr ? 'EN' : 'FR';
}
// Langue du navigateur par défaut, sauf si le visiteur a déjà choisi
let initialFr = (navigator.language || '').toLowerCase().startsWith('fr');
try {
  const saved = localStorage.getItem('lang');
  if (saved) initialFr = saved === 'fr';
} catch (e) {}
setLang(initialFr);
btn.addEventListener('click', () => {
  const fr = !document.body.classList.contains('fr');
  setLang(fr);
  try { localStorage.setItem('lang', fr ? 'fr' : 'en'); } catch (e) {}
});
