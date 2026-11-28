const REPOS = [
  'RbtSwift/Pad2PS-Dock',
  'RbtSwift/Pad2PS-Launcher',
  'RbtSwift/Pad2PS-Controller',
  'RbtSwift/Pad2PS-Connect',
];

const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

function onScroll() {
  if (window.scrollY > 8) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

async function loadRelease(repo) {
  const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  return response.json();
}

function applyRelease(repo, release) {
  const version = release.tag_name || release.name || '';
  document
    .querySelectorAll(`[data-repo="${repo}"] [data-version]`)
    .forEach((node) => { node.textContent = version || '—'; });

  document.querySelectorAll(`[data-release-link="${repo}"]`).forEach((node) => {
    if (release.html_url) node.href = release.html_url;
  });
}

REPOS.forEach((repo) => {
  loadRelease(repo)
    .then((release) => applyRelease(repo, release))
    .catch(() => {
      document
        .querySelectorAll(`[data-repo="${repo}"] [data-version]`)
        .forEach((node) => { node.textContent = 'ver releases'; });
    });
});
