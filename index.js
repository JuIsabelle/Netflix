const toggleButton = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme');
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}

applyTheme(initialTheme);

if (toggleButton) {
  toggleButton.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

function savePerfilAtivo(link) {
  const nome = link.dataset.perfilNome || '';
  const imagem = link.dataset.perfilImagem || '';

  if (nome) {
    localStorage.setItem('perfilAtivoNome', nome);
  }

  if (imagem) {
    localStorage.setItem('perfilAtivoImagem', imagem);
  }
}

const profileLinks = document.querySelectorAll('.profile a');
profileLinks.forEach(link => {
  link.addEventListener('click', () => savePerfilAtivo(link));
});