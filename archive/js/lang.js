// Langue commune à toutes les pages (chargé au début de <body> pour éviter un flash)
{
  const root = document.documentElement;
  let lang = root.dataset.default || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en');
  try { lang = localStorage.getItem('lang') || lang; } catch (e) {}
  const apply = () => {
    const fr = lang === 'fr';
    root.lang = lang;
    document.body.classList.toggle('fr', fr);
    document.title = fr ? root.dataset.titleFr : root.dataset.titleEn;
    const btn = document.getElementById('langBtn');
    if (btn) btn.textContent = fr ? 'EN' : 'FR';
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('y').textContent = new Date().getFullYear();
    document.getElementById('langBtn').addEventListener('click', () => {
      lang = lang === 'fr' ? 'en' : 'fr';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      apply();
    });
  });
}
