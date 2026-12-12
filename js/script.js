document.getElementById('y').textContent = new Date().getFullYear();
const btn = document.getElementById('langBtn');
function setLang(fr) {
  document.body.classList.toggle('fr', fr);
  document.documentElement.lang = fr ? 'fr' : 'en';
  btn.textContent = fr ? 'EN' : 'FR';
}
let initialFr = false;
try { initialFr = localStorage.getItem('lang') === 'fr'; } catch (e) {}
setLang(initialFr);
btn.addEventListener('click', () => {
  const fr = !document.body.classList.contains('fr');
  setLang(fr);
  try { localStorage.setItem('lang', fr ? 'fr' : 'en'); } catch (e) {}
});
