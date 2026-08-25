import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── MÍDIA ──────────────────────────────────────────────────────────────────
 * Fotos e vídeos ficam em  public/images  →  na web viram  /images/arquivo.ext
 * Renomeie seus arquivos com os nomes abaixo (ou troque os nomes aqui).
 * O que não existir mostra o bloco colorido no lugar — nada quebra.
 * ────────────────────────────────────────────────────────────────────────── */

const IMG = '/images';

// Você tem 7 fotos + 3 vídeos. É só isso que o site usa — reaproveitadas
// entre hero, antes/depois, serviços e galeria. Nada de sobra.
const media = {
  hero:   `${IMG}/hero.jpg`,    // foto principal (pet tosado/fofo)
  antes:  `${IMG}/antes.jpg`,   // ANTES do banho (comparador)
  depois: `${IMG}/depois.jpg`,  // DEPOIS do banho (comparador)
  foto1:  `${IMG}/foto1.jpg`,
  foto2:  `${IMG}/foto2.jpg`,
  foto3:  `${IMG}/foto3.jpg`,
  foto4:  `${IMG}/foto4.jpg`,
  // vídeos dos reels (9:16)
  videos: [`${IMG}/video1.mp4`, `${IMG}/video2.mp4`, `${IMG}/video3.mp4`],
};

/* ─── DADOS ─────────────────────────────────────────────────────────────── */

const WHATSAPP  = '5547999182679';
const INSTAGRAM = 'https://www.instagram.com/peticapetshop/';
const MAPS_EMBED =
  'https://www.google.com/maps?q=R.+Ip%C3%AA,+210+-+Tabuleiro,+Cambori%C3%BA+-+SC,+88348-222&output=embed';

const wa = (text = 'Ol%C3%A1!%20Vi%20o%20site%20da%20Petica') => `https://wa.me/${WHATSAPP}?text=${text}`;

const navLinks = [
  ['#antes-depois', 'Antes & Depois'],
  ['#servicos',     'Serviços'],
  ['#avaliacoes',   'Avaliações'],
  ['#reels',        'No Insta'],
  ['#local',        'Onde estamos'],
];

const marquee = ['Banho', 'Tosa', 'Estética', 'Acessórios', 'Petiscos', 'Leva & Traz'];

const servicos = [
  { title: 'Banho',      src: media.foto1, art: 't1', ph: 'Foto — banho',      desc: 'Banho relaxante com produtos de qualidade. Seu pet sai limpinho e cheiroso.' },
  { title: 'Tosa',       src: media.foto2, art: 't2', ph: 'Foto — tosa',       desc: 'Tosa higiênica, na máquina ou na tesoura, do jeitinho que combina com ele.' },
  { title: 'Estética',   src: media.foto3, art: 't3', ph: 'Foto — estética',   desc: 'Hidratação, desembolo e finalização caprichada pra um pelo macio e brilhante.' },
  { title: 'Acessórios', src: media.foto4, art: 't4', ph: 'Foto — acessórios', desc: 'Coleiras, roupinhas e mimos pra deixar seu amigo ainda mais estiloso.' },
];

const galeria = [
  { src: media.foto1,  art: 't1', ph: 'Foto vertical', cls: 'tall', depth: 0.12 },
  { src: media.foto2,  art: 't4', ph: 'Foto',          cls: '',     depth: 0.16 },
  { src: media.depois, art: 't3', ph: 'Foto ampla',    cls: 'wide', depth: 0.10 },
  { src: media.foto3,  art: 't2', ph: 'Foto',          cls: '',     depth: 0.18 },
  { src: media.foto4,  art: 't6', ph: 'Foto',          cls: '',     depth: 0.14 },
  { src: media.hero,   art: 't5', ph: 'Foto ampla',    cls: 'wide', depth: 0.12 },
];

const diferenciais = [
  { title: 'Amor e qualidade', desc: 'Cada pet é tratado como se fosse nosso. Carinho e capricho do começo ao fim.' },
  { title: 'Leva e traz',      desc: 'Buscamos e devolvemos seu amigo em casa. Praticidade total pra sua rotina.' },
  { title: 'No seu horário',   desc: 'Atendimento com hora marcada pelo WhatsApp, sem fila e sem estresse.' },
];

// Avaliações reais do Google (texto dos próprios clientes)
const depoimentos = [
  {
    letra: 'C', nome: 'Cristina Peres Rocco', meta: 'Google · Camboriú SC', feat: true,
    texto: 'Adorei o trabalho! Cuidaram bem dos meus pestinhas (Chinelo e Sandália) e ainda observaram algumas lesões de pele que eu não tinha visto. Depois do banho ficaram tão relaxados que só dormiram a tarde toda.',
  },
  {
    letra: 'E', nome: 'Emerson Elias Pinheiro', meta: 'Google · Camboriú SC', feat: false,
    texto: 'O pessoal do pet é super atencioso com nossos pets! Volta e meia preciso de horário sem agendar e sempre consegui. O banho é muito bom, os pelos da minha cachorrinha ficam bem cheirosos.',
  },
  {
    letra: 'R', nome: 'Renata Albuquerque', meta: 'Google · Camboriú SC', feat: false,
    texto: 'Moro perto da Petica e sempre levo meus dogs pra tomar banho e cortar as unhas. As meninas são muito simpáticas e sempre recebem meus bebês com alegria e muito carinho.',
  },
];

/* ─── ÍCONES (apenas WhatsApp e Instagram) ──────────────────────────────── */

const WhatsappIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
  </svg>
);

const InstagramIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.668-.014 4.948-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0m0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324M12 16a4 4 0 110-8 4 4 0 010 8m6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881" />
  </svg>
);

/* ─── MÍDIA COM FALLBACK ─────────────────────────────────────────────────── */

function Photo({ src, art, ph, depth }) {
  const [ok, setOk] = useState(Boolean(src));
  return (
    <div className={`art ${art}`} data-depth={depth}>
      {src && ok && <img src={src} alt="" className="art-img" loading="lazy" onError={() => setOk(false)} />}
      {(!src || !ok) && <div className="ph">{ph}</div>}
    </div>
  );
}

function Reel({ src, art }) {
  const ref = useRef(null);
  const [ok, setOk] = useState(Boolean(src));
  useEffect(() => {
    const el = ref.current;
    if (!el || !ok) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ok]);
  return (
    <a className="pt-reel" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
      <div className={`art ${art}`}>
        {src && ok && <video ref={ref} src={src} className="art-img" muted loop playsInline preload="metadata" onError={() => setOk(false)} />}
        {(!src || !ok) && <div className="ph">Reel do Instagram</div>}
      </div>
      {(!src || !ok) && <div className="play"><b>▶</b></div>}
      <div className="handle-t">@peticapetshop</div>
    </a>
  );
}

/* Antes & Depois — comparador arrastável (assinatura) */
function BeforeAfter({ antes, depois }) {
  const boxRef = useRef(null);
  const beforeRef = useRef(null);
  const handleRef = useRef(null);
  const [okA, setOkA] = useState(Boolean(antes));
  const [okD, setOkD] = useState(Boolean(depois));

  useEffect(() => {
    const box = boxRef.current, before = beforeRef.current, handle = handleRef.current;
    if (!box) return;
    let dragging = false;
    const setPos = clientX => {
      const r = box.getBoundingClientRect();
      let pos = ((clientX - r.left) / r.width) * 100;
      pos = Math.max(0, Math.min(100, pos));
      before.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
      handle.style.left = pos + '%';
    };
    const start = e => { dragging = true; setPos((e.touches ? e.touches[0] : e).clientX); };
    const move  = e => { if (dragging) setPos((e.touches ? e.touches[0] : e).clientX); };
    const end   = () => { dragging = false; };
    box.addEventListener('mousedown', start); box.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('mousemove', move); window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', end);    window.addEventListener('touchend', end);
    return () => {
      box.removeEventListener('mousedown', start); box.removeEventListener('touchstart', start);
      window.removeEventListener('mousemove', move); window.removeEventListener('touchmove', move);
      window.removeEventListener('mouseup', end);    window.removeEventListener('touchend', end);
    };
  }, []);

  return (
    <div className="pt-ba" id="ba" ref={boxRef}>
      <div className="side after">
        <div className="art t3">
          {depois && okD && <img src={depois} alt="Depois" className="art-img" onError={() => setOkD(false)} />}
          {(!depois || !okD) && <div className="ph">Foto — DEPOIS</div>}
        </div>
        <span className="lab">Depois</span>
      </div>
      <div className="side before" ref={beforeRef}>
        <div className="art t-dull">
          {antes && okA && <img src={antes} alt="Antes" className="art-img" onError={() => setOkA(false)} />}
          {(!antes || !okA) && <div className="ph">Foto — ANTES</div>}
        </div>
        <span className="lab">Antes</span>
      </div>
      <div className="handle" ref={handleRef}><b>⟺</b></div>
    </div>
  );
}

/* ─── APP ────────────────────────────────────────────────────────────────── */

export default function App() {
  const rootRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const q = sel => rootRef.current.querySelectorAll(sel);
    if (prefersReduced) {
      q('.pt-hero .line > span').forEach(el => { el.style.transform = 'none'; });
      q('#h-eye, .pt-hero-sub, .pt-hero-actions, .pt-hero-chips').forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .to('#h-eye', { opacity: 1, duration: 0.7, delay: 0.1 })
        .to('.pt-hero .line > span', { y: 0, duration: 1, stagger: 0.12 }, '-=0.3')
        .to('.pt-hero-sub', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to('.pt-hero-actions', { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
        .to('.pt-hero-chips', { opacity: 1, duration: 0.7 }, '-=0.4');

      gsap.utils.toArray('.pt-hero-visual [data-depth]').forEach(el => {
        const d = parseFloat(el.dataset.depth);
        gsap.to(el, { yPercent: -d * 40, ease: 'none', scrollTrigger: { trigger: '.pt-hero', start: 'top top', end: 'bottom top', scrub: 1 } });
      });

      gsap.from('#ba', { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '#ba', start: 'top 85%' } });

      gsap.utils.toArray('.pt-gal-item [data-depth]').forEach(el => {
        const d = parseFloat(el.dataset.depth);
        gsap.fromTo(el, { yPercent: -d * 100 }, { yPercent: d * 100, ease: 'none', scrollTrigger: { trigger: el.closest('.pt-gal-item'), start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });

      gsap.utils.toArray('.pt-card, .pt-gal-item, .pt-reel, .pt-plus-item, .pt-rev-card, .pt-lrow').forEach(el => {
        gsap.from(el, { y: 48, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
      });

      gsap.utils.toArray('.pt-serv-head h2, .pt-ba-sec h2, .pt-gal-head h2, .pt-reels-head h2, .pt-plus h2, .pt-rev-head h2, .pt-local-info h2, .pt-cta h2').forEach(el => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });

      ScrollTrigger.refresh();
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="pt-app" ref={rootRef}>

      {/* HEADER */}
      <header className={`pt-hdr${isScrolled ? ' scrolled' : ''}`}>
        <a href="#top" className="pt-logo">Pet<span className="heart">♥</span><b>ica</b></a>
        <nav className="pt-nav">
          {navLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="cta" href={wa('Ol%C3%A1!%20Quero%20agendar%20um%20banho%20e%20tosa')} target="_blank" rel="noopener noreferrer">Agendar</a>
        </nav>
        <button className={`pt-burger${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(o => !o)} aria-label="Abrir menu">
          <span /><span /><span />
        </button>
      </header>

      <nav className={`pt-mob${menuOpen ? ' open' : ''}`}>
        {navLinks.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Agendar ↗</a>
      </nav>

      {/* HERO */}
      <section className="pt-hero" id="top">
        <div className="pt-hero-inner">
          <div className="pt-hero-copy">
            <div className="pt-eyebrow" id="h-eye" style={{ opacity: 0 }}>Banho &amp; Tosa · Camboriú SC</div>
            <h1>
              <span className="line"><span>Seu pet lindo,</span></span>
              <span className="line"><span>cheiroso e <em>feliz</em>.</span></span>
            </h1>
            <p className="pt-hero-sub">Banho &amp; tosa com amor e qualidade — estética, acessórios e petiscos. E a gente ainda <strong>leva e traz</strong> o seu melhor amigo.</p>
            <div className="pt-hero-actions">
              <a className="pt-btn pt-btn-orange" href={wa('Ol%C3%A1!%20Quero%20agendar%20um%20banho%20e%20tosa')} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon /> Agendar no WhatsApp
              </a>
              <a className="pt-btn pt-btn-ghost" href="#antes-depois">Ver antes &amp; depois</a>
            </div>
            <div className="pt-hero-chips">
              <span className="pt-chip">Leva &amp; Traz</span>
              <span className="pt-chip">Só WhatsApp</span>
              <span className="pt-chip">Com hora marcada</span>
            </div>
          </div>

          <div className="pt-hero-visual">
            <div className="pt-hero-photo" data-depth="0.12"><Photo src={media.hero} art="t1" ph="Foto — pet recém-tosado" /></div>
            <div className="pt-hero-blob" data-depth="0.4"><b>Petica<br />♥</b></div>
            <div className="pt-hero-badge" data-depth="0.3"><b>Leva &amp; Traz</b><span>buscamos e devolvemos</span></div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="pt-marquee">
        <div className="pt-marquee-track">
          {[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      {/* ANTES & DEPOIS */}
      <section className="pt-ba-sec" id="antes-depois">
        <div className="pt-eyebrow">A transformação</div>
        <h2>Do banho ao <em>xodó</em></h2>
        <p className="cap">Arraste para ver o antes e o depois ✨</p>
        <BeforeAfter antes={media.antes} depois={media.depois} />
      </section>

      {/* SERVIÇOS */}
      <section className="pt-serv" id="servicos">
        <div className="pt-serv-head">
          <div className="pt-eyebrow">O que fazemos</div>
          <h2>Cuidado <em>de verdade</em></h2>
          <p>Tudo pra deixar seu pet limpo, bonito e mimado — do banho ao petisco.</p>
        </div>
        <div className="pt-serv-grid">
          {servicos.map((s, i) => (
            <div className="pt-card" key={i}>
              <div className="thumb"><Photo src={s.src} art={s.art} ph={s.ph} /></div>
              <div className="txt"><h3>{s.title}</h3><p>{s.desc}</p></div>
            </div>
          ))}
          <div className="pt-card wide">
            <div className="thumb"><Photo src={media.depois} art="t5" ph="Foto — leva e traz" /></div>
            <div className="txt">
              <h3>Leva &amp; <em>Traz</em></h3>
              <p>Sem tempo? A gente busca o seu pet em casa, cuida de tudo com carinho e devolve limpinho na sua porta. É só agendar pelo WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOFURAS */}
      <section className="pt-gal">
        <div className="pt-gal-head">
          <div>
            <div className="pt-eyebrow">Fofuras</div>
            <h2>Nossos <em>clientes</em> mais fofos</h2>
          </div>
          <p>Um cantinho pros pets que já passaram por aqui e saíram um arraso.</p>
        </div>
        <div className="pt-gal-grid">
          {galeria.map((g, i) => (
            <div className={`pt-gal-item ${g.cls}`} key={i}>
              <Photo src={g.src} art={g.art} ph={g.ph} depth={g.depth} />
            </div>
          ))}
        </div>
      </section>

      {/* REELS */}
      <section className="pt-reels" id="reels">
        <div className="pt-reels-head">
          <div className="pt-eyebrow">Bastidores</div>
          <h2>Veja a <em>mágica</em> acontecer</h2>
        </div>
        <div className="pt-reels-grid">
          {[0, 1, 2].map(i => <Reel key={i} src={media.videos[i]} art={['t1', 't2', 't3'][i]} />)}
        </div>
        <div className="pt-reels-cta">
          <a className="pt-btn pt-btn-white" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Ver no Instagram
          </a>
        </div>
      </section>

      {/* DIFERENCIAIS + COMUNIDADE */}
      <section className="pt-plus">
        <div className="pt-eyebrow">Por que a Petica</div>
        <h2>Feito com <em>amor</em></h2>
        <p className="sub">O que faz a gente diferente de um banho e tosa comum.</p>
        <div className="pt-plus-grid">
          {diferenciais.map((d, i) => (
            <div className="pt-plus-item" key={i}><h4>{d.title}</h4><p>{d.desc}</p></div>
          ))}
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section className="pt-rev" id="avaliacoes">
        <div className="pt-rev-head">
          <div className="pt-eyebrow">Quem confia, indica</div>
          <h2>Tutores <em>apaixonados</em></h2>
          <div className="pt-rating"><span className="stars">★★★★★</span> 5.0 no Google</div>
        </div>
        <div className="pt-rev-grid">
          {depoimentos.map((d, i) => (
            <div className={`pt-rev-card${d.feat ? ' feat' : ''}`} key={i}>
              <div className="pt-rev-stars">★★★★★</div>
              <p className="pt-rev-text">“{d.texto}”</p>
              <div className="pt-rev-author">
                <div className="pt-rev-av">{d.letra}</div>
                <div><div className="pt-rev-name">{d.nome}</div><div className="pt-rev-meta">{d.meta}</div></div>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-rev-cta">
          <a className="pt-btn pt-btn-teal" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> +1.000 tutores no Instagram
          </a>
        </div>
      </section>

      {/* LOCAL */}
      <section className="pt-local" id="local">
        <div className="pt-local-info">
          <div className="pt-eyebrow">Onde estamos</div>
          <h2>Venha nos <em>visitar</em></h2>
          <div className="pt-lrow"><h4>Endereço</h4><p>R. Ipê, 210 — Tabuleiro<br />Camboriú / SC · 88348-222</p></div>
          <div className="pt-lrow"><h4>Horários</h4><p>Ter a Sex · 08:00–12:00 e 13:00–18:30<br />Sábado · 08:00–12:00 e 13:30–18:30<br />Domingo e Segunda · fechado</p></div>
          <div className="pt-lrow"><h4>Atendimento</h4><p>Só por WhatsApp, com hora marcada<br />(47) 99918-2679 · @peticapetshop</p></div>
          <a className="pt-btn pt-btn-orange pt-local-cta" href={wa('Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio')} target="_blank" rel="noopener noreferrer">Agendar horário</a>
        </div>
        <div className="pt-local-map">
          <iframe src={MAPS_EMBED} loading="lazy" title="Localização da Petica Pet Shop" allowFullScreen />
        </div>
      </section>

      {/* CTA */}
      <section className="pt-cta">
        <div className="pt-cta-in">
          <div className="pt-eyebrow">Bora agendar?</div>
          <h2>Deixe seu pet no <em>capricho</em></h2>
          <p>Banho, tosa, estética e leva e traz — é só chamar no WhatsApp e escolher o melhor horário.</p>
          <div className="pt-cta-actions">
            <a className="pt-btn pt-btn-orange" href={wa('Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20agendar')} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon /> Agendar no WhatsApp
            </a>
            <a className="pt-btn pt-btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Ver o Instagram</a>
          </div>
          <div className="pt-cta-social">
            <a className="pt-social" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon size={19} /> (47) 99918-2679
            </a>
            <a className="pt-social" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={19} /> @peticapetshop
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-footer">
        <div className="pt-footer-in">
          <div>
            <a href="#top" className="pt-logo">Pet<span className="heart">♥</span><b>ica</b></a>
            <p className="pt-footer-tag">Banho &amp; Tosa com amor e qualidade. Estética, acessórios e petiscos — em Camboriú, no Tabuleiro.</p>
          </div>
          <div className="pt-footer-col">
            <h5>Navegar</h5>
            {navLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </div>
          <div className="pt-footer-col">
            <h5>Contato</h5>
            <p>R. Ipê, 210 — Tabuleiro<br />Camboriú / SC · 88348-222</p>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">(47) 99918-2679</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@peticapetshop</a>
          </div>
        </div>
        <div className="pt-footer-bot">© {new Date().getFullYear()} Petica Pet Shop · Camboriú SC · Todos os direitos reservados.</div>
      </footer>

      {/* FLOAT WA */}
      <div className="pt-float">
        <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsappIcon size={26} /></a>
      </div>

    </div>
  );
}