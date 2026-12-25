// Monta os componentes do React Bits por cima do HTML pronto; sem JS, o HTML original continua valendo.
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import Grainient from './reactbits/Grainient';
import DepthText from './reactbits/DepthText';
import Magnet from './reactbits/Magnet';
import GooeyNav from './reactbits/GooeyNav';
import BounceCards from './reactbits/BounceCards';
import BorderGlow from './reactbits/BorderGlow';
import FoldSend from './reactbits/FoldSend';
import ElasticMesh from './reactbits/ElasticMesh';

const $ = (seletor) => document.querySelector(seletor);
const montar = (el, conteudo) => flushSync(() => createRoot(el).render(conteudo));

// Fundo do hero
montar($('.hero-fundo'), (
  <Grainient
    colors={['#120f17', '#091a36', '#164ca4', '#2760bd', '#99bdf7']}
    type="linear"
    angle={55}
    bands={1}
    softness={1}
    flow={0.8}
    scale={1}
    speed={1}
    silk={0.35}
    grainAmount={0.08}
    grainSize={1.2}
    grainAnimated
    contrast={1}
    saturation={1}
    variation={0}
    interactive
    stir={1}
    clickSwirl
    intro
    lightMode={false}
  />
));

// Título em profundidade, uma peça por linha; faceColor tinge só o relevo, a face branca vem do style.css
for (const linha of document.querySelectorAll('.hero h1 span')) {
  montar(linha, (
    <DepthText text={linha.textContent} layers={16} depth={1.4} depthColor="#0f2266" faceColor="#5b8fe8" tilt={7} fontSize="1em" fontWeight={800} />
  ));
}

// Botão do hero puxado pelo mouse
const agendar = $('.hero .ima');
const { href, textContent } = agendar.querySelector('a');
montar(agendar, (
  <Magnet padding={70} magnetStrength={4}>
    <a className="botao" href={href} target="_blank" rel="noopener">{textContent}</a>
  </Magnet>
));

// Menu: a gota acompanha a seção que está na tela
const menu = $('#menu');
const links = [...menu.querySelectorAll('a')].map((a) => ({ label: a.textContent, href: a.getAttribute('href') }));
const secoes = links.map((l) => $(l.href));

function Menu() {
  const [ativo, setAtivo] = useState(0);
  useEffect(() => {
    menu.querySelector('nav').setAttribute('aria-label', 'Principal');
    const aoRolar = () => {
      const noFim = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const atual = secoes.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight * 0.4);
      setAtivo(noFim ? secoes.length - 1 : Math.max(0, atual));
    };
    aoRolar();
    addEventListener('scroll', aoRolar, { passive: true });
    return () => removeEventListener('scroll', aoRolar);
  }, []);
  return (
    <GooeyNav items={links} activeIndex={ativo} color="#ffc938" activeTextColor="#0f2266" colors={['#ffc938', '#a9e4df', '#ffffff']} particleCount={10} style={{ '--gn-muted': '#eef7f6', '--gn-font': '1rem' }} />
  );
}
montar(menu, <Menu />);

// Cartas da galeria: só saltam quando aparecem na tela
const cartas = $('.cartas');
const fotos = [...cartas.querySelectorAll('img')].map((img) => img.getAttribute('src'));
new IntersectionObserver(([entrada], observador) => {
  if (!entrada.isIntersecting) return;
  observador.disconnect();
  const largura = Math.min(cartas.clientWidth, 560);
  montar(cartas, (
    <BounceCards images={fotos} containerWidth="100%" containerHeight={largura * 0.5} cardSize={largura * 0.34} spread={largura * 0.155} pushDistance={largura * 0.08} rotation={9} radius={22} animationDelay={0.1} />
  ));
}, { threshold: 0.3 }).observe(cartas);

// Quadros de informação do contato
for (const quadro of document.querySelectorAll('.quadro')) {
  montar(quadro, (
    <BorderGlow backgroundColor="#14296f" glowColor="44 100 70" colors={['#ffc938', '#a9e4df', '#99bdf7']} borderRadius={24} glowRadius={30} animated>
      <div className="quadro-texto" dangerouslySetInnerHTML={{ __html: quadro.innerHTML }} />
    </BorderGlow>
  ));
}

// Aviãozinho: dobra, voa e abre o WhatsApp
const enviar = $('.contato .enviar');
const conversa = enviar.querySelector('a').href;
const abrirConversa = () => {
  const aba = window.open(conversa, '_blank');
  if (aba) aba.opener = null;
  else location.href = conversa; // aba bloqueada pelo navegador
};
montar(enviar, (
  <FoldSend label="Agendar pelo WhatsApp" pendingLabel="Abrindo o WhatsApp" successLabel="Até já!" onSuccess={abrirConversa} background="#ffc938" color="#0f2266" successColor="#0f2266" width={280} height={58} radius={29} />
));

// Rodapé: "Pet Shop" de gelatina, montado só quando aparece para a entrada ser vista
const gelatina = $('.gelatina');
const texto = gelatina.textContent;
function Gelatina() {
  const [semWebgl, setSemWebgl] = useState(false);
  if (semWebgl) return <span>{texto}</span>;
  return (
    <div style={{ width: '100%', height: '100%' }} ref={(el) => el?.addEventListener('webglcontextlost', () => setSemWebgl(true), true)}>
      <ElasticMesh text={texto} material="jelly" color="#ff5a36" theme="dark" fontFamily="Rubik, sans-serif" fontWeight={900} intro />
    </div>
  );
}
if (document.createElement('canvas').getContext('webgl2')) {
  new IntersectionObserver(([entrada], observador) => {
    if (!entrada.isIntersecting) return;
    observador.disconnect();
    montar(gelatina, <Gelatina />);
  }, { threshold: 0.3 }).observe(gelatina);
}
