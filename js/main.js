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

// Galeria: amplia a foto na própria página (sem JS, o link abre a imagem)
const ampliada = document.querySelector('.ampliada');
document.querySelector('.mural').addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const { alt } = link.querySelector('img');
  Object.assign(ampliada.querySelector('img'), { src: link.href, alt });
  ampliada.querySelector('p').textContent = alt;
  ampliada.showModal();
});
ampliada.addEventListener('click', (e) => { if (e.target === ampliada) ampliada.close(); });

// Cards de preço: viram ao passar o mouse, tocar ou apertar Enter, e não desviram
for (const card of document.querySelectorAll('.vira')) {
  const virar = () => card.classList.add('virou');
  card.addEventListener('click', virar);
  card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') virar(); });
}

// Empresa: as colunas da semana sobem e os números contam juntos, devagar, quando aparecem na tela
const dias = document.querySelector('.dias');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver(([entrada], observador) => {
    if (!entrada.isIntersecting) return;
    observador.disconnect();
    dias.classList.add('visivel');
    const inicio = performance.now();
    const numeros = document.querySelectorAll('.numero');
    const passo = (agora) => {
      const p = Math.min(1, Math.max(0, agora - inicio) / 4500);
      for (const el of numeros) el.textContent = Math.round(el.dataset.alvo * (1 - (1 - p) ** 3)) + el.dataset.sufixo;
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }, { threshold: 0.4 }).observe(dias);
}
