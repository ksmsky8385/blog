const links = [...document.querySelectorAll('.chapter-nav a')];
const panels = document.querySelectorAll('.chapters section');

function showChapter() {
  const active = links.find(link => link.hash.toLowerCase() === location.hash.toLowerCase()) || links[0];
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  for (const panel of panels) {
    panel.hidden = panel.id !== decodeURIComponent(active.hash.slice(1));
  }
}

links[0].hidden = false;
showChapter();
window.addEventListener('hashchange', showChapter);
