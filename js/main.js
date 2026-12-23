document.documentElement.classList.add('js');

// Menu do celular
const botao = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu');
function abrirMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botao.setAttribute('aria-expanded', abrir);
}
botao.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrirMenu(false); botao.focus(); }
});

// Sombra no topo ao rolar
const topo = document.querySelector('.topo');
addEventListener('scroll', () => topo.classList.toggle('rolou', scrollY > 8), { passive: true });

// Revela blocos quando entram na tela
const observador = new IntersectionObserver((entradas) => {
  for (const entrada of entradas) {
    if (!entrada.isIntersecting) continue;
    entrada.target.classList.add('visivel');
    observador.unobserve(entrada.target);
  }
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));

// Bolhas de sabão do hero: estouram ao passar o mouse ou tocar, e voltam na volta seguinte
const bolhas = document.querySelector('.bolhas');
for (let i = 0; i < 14; i++) {
  const bolha = document.createElement('span');
  const duracao = 11 + Math.random() * 10;
  bolha.className = 'bolha';
  bolha.style.cssText = `--t:${1 + Math.random() * 3.5}rem;--x:${(i / 14) * 96 + Math.random() * 4}%;--d:${duracao}s;--atraso:-${Math.random() * duracao}s`;
  bolha.addEventListener('pointerenter', () => bolha.classList.add('estourou'));
  bolha.addEventListener('animationiteration', () => bolha.classList.remove('estourou'));
  bolhas.append(bolha);
}
