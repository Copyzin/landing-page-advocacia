import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  FileText,
  LockKeyhole,
  MessageCircle,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';

import {
  articles,
  attorneys,
  navItems,
  officeStats,
  specialties,
  whatsappUrl,
} from './content.js';

const heroImage =
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=86';

const iconMap = [
  BriefcaseBusiness,
  FileText,
  Scale,
  ShieldCheck,
  LockKeyhole,
  Building2,
];

function LogoMark({ className = '' }) {
  return (
    <span className={`logo-mark ${className}`} aria-hidden="true">
      <span>A</span>
      <span>A</span>
    </span>
  );
}

function InteractiveButton({
  children,
  href,
  className = '',
  variant = 'primary',
  icon: Icon = ArrowRight,
  onClick,
  type = 'button',
  ariaLabel,
}) {
  const ref = useRef(null);

  const setOrigin = (event) => {
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const maxDistance = Math.max(
      Math.hypot(x, y),
      Math.hypot(rect.width - x, y),
      Math.hypot(x, rect.height - y),
      Math.hypot(rect.width - x, rect.height - y),
    );

    node.style.setProperty('--bubble-x', `${x}px`);
    node.style.setProperty('--bubble-y', `${y}px`);
    node.style.setProperty('--bubble-scale', String(Math.ceil((maxDistance * 2) / 18) + 2));
  };

  const clearPressState = () => {
    const node = ref.current;
    if (!node) return;

    node.classList.remove('is-pressing');
    node.blur();
  };

  const handlePointerDown = (event) => {
    setOrigin(event);
    ref.current?.classList.add('is-pressing');
  };

  const handleClick = (event) => {
    onClick?.(event);
    window.setTimeout(clearPressState, 140);
  };

  const content = (
    <>
      <span className="button-label">{children}</span>
      {Icon ? <Icon size={18} aria-hidden="true" /> : null}
    </>
  );

  const sharedProps = {
    className: `interactive-button ${variant} ${className}`,
    'data-cursor': 'button',
    onPointerEnter: setOrigin,
    onPointerMove: setOrigin,
    onPointerDown: handlePointerDown,
    onPointerUp: clearPressState,
    onPointerCancel: clearPressState,
    onPointerLeave: clearPressState,
    onClick: handleClick,
    'aria-label': ariaLabel,
    ref,
  };

  if (href) {
    return (
      <a {...sharedProps} href={href}>
        {content}
      </a>
    );
  }

  return (
    <button {...sharedProps} type={type}>
      {content}
    </button>
  );
}

function AnimatedMenuIcon({ isOpen }) {
  return (
    <span className={`animated-menu-icon ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line className="menu-line line-one" x1="4" x2="20" y1="6" y2="6" />
        <line className="menu-line line-two" x1="4" x2="20" y1="12" y2="12" />
        <line className="menu-line line-three" x1="4" x2="20" y1="18" y2="18" />
      </svg>
    </span>
  );
}

function LoadingScreen({ isHidden }) {
  return (
    <div className={`loading-screen ${isHidden ? 'is-hidden' : ''}`} aria-hidden={isHidden}>
      <div className="loading-shell">
        <div className="loading-mark-stage" aria-label="Logo Almeida Digital">
          <img className="loading-logo-image" src="/almeida-logo-mark.png" alt="" />
        </div>

        <div className="loading-spotlight-word" aria-label="Almeida Advogados">
          <span>Almeida Advogados</span>
        </div>
      </div>
    </div>
  );
}

function CursorFollower() {
  const orbRef = useRef(null);

  useEffect(() => {
    if (
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let orbX = x;
    let orbY = y;
    let rafId = 0;
    let activeButton = null;
    let activeGlowText = null;

    const clearActiveButton = () => {
      activeButton?.classList.remove('is-hovering');
      activeButton = null;
      orbRef.current?.classList.remove('is-button');
    };

    const clearActiveGlowText = () => {
      activeGlowText?.classList.remove('is-glowing');
      activeGlowText = null;
    };

    const activateButton = (button, eventX, eventY) => {
      if (activeButton && activeButton !== button) {
        activeButton.classList.remove('is-hovering');
      }

      activeButton = button;
      activeButton.classList.add('is-hovering');
      orbRef.current?.classList.add('is-button');

      const rect = activeButton.getBoundingClientRect();
      const localX = eventX - rect.left;
      const localY = eventY - rect.top;
      const maxDistance = Math.hypot(
        Math.max(localX, rect.width - localX),
        Math.max(localY, rect.height - localY),
      );

      activeButton.style.setProperty('--bubble-x', `${localX}px`);
      activeButton.style.setProperty('--bubble-y', `${localY}px`);
      activeButton.style.setProperty('--bubble-scale', String(Math.ceil((maxDistance * 2) / 18) + 2));
    };

    const activateGlowText = (textNode, eventX, eventY) => {
      if (activeGlowText && activeGlowText !== textNode) {
        activeGlowText.classList.remove('is-glowing');
      }

      activeGlowText = textNode;
      const rect = activeGlowText.getBoundingClientRect();
      activeGlowText.style.setProperty('--glow-x', `${eventX - rect.left}px`);
      activeGlowText.style.setProperty('--glow-y', `${eventY - rect.top}px`);
      activeGlowText.classList.add('is-glowing');
    };

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      orbRef.current?.style.setProperty('opacity', '1');

      const button = document.elementFromPoint(x, y)?.closest?.('[data-cursor="button"]');
      if (button) {
        activateButton(button, x, y);
      } else {
        clearActiveButton();
      }

      const glowText = document.elementFromPoint(x, y)?.closest?.('.hero-glow-text');
      if (glowText) {
        activateGlowText(glowText, x, y);
      } else {
        clearActiveGlowText();
      }
    };

    const animate = () => {
      orbX += (x - orbX) * 0.28;
      orbY += (y - orbY) * 0.28;
      orbRef.current?.style.setProperty('transform', `translate3d(${orbX}px, ${orbY}px, 0)`);
      rafId = window.requestAnimationFrame(animate);
    };

    const over = (event) => {
      if (event.target.closest?.('[data-cursor="button"]')) {
        orbRef.current?.classList.add('is-button');
      }
    };

    const out = (event) => {
      if (event.target.closest?.('[data-cursor="button"]')) {
        clearActiveButton();
      }
    };

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
      clearActiveButton();
      clearActiveGlowText();
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div className="cursor-orb" ref={orbRef} aria-hidden="true" />;
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Almeida Advogados - Home" onClick={closeMenu}>
        <LogoMark />
        <span>Almeida Advogados</span>
      </a>

      <nav className={`main-nav ${isOpen ? 'is-open' : ''}`} aria-label="Principal">
        {navItems.map((item) => (
          <a data-cursor="button" href={item.href} key={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <InteractiveButton href={whatsappUrl} className="header-cta" variant="secondary" icon={MessageCircle}>
          WhatsApp
        </InteractiveButton>
        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <AnimatedMenuIcon isOpen={isOpen} />
        </button>
      </div>
    </header>
  );
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.unobserve(node);
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home" aria-label="Home">
      <div className="hero-media" style={{ backgroundImage: `url(${heroImage})` }} />
      <div className="hero-vignette" />
      <div className="hero-content">
        <div className="hero-copy">
          <h1 className="hero-glow-text">
            Almeida Advogados
          </h1>
          <p className="hero-lead hero-glow-text">
            Estratégia jurídica empresarial para decisões que exigem precisão, discrição e
            visão de longo prazo.
          </p>
          <div className="hero-buttons">
            <InteractiveButton href={whatsappUrl} icon={MessageCircle}>
              Falar pelo WhatsApp
            </InteractiveButton>
            <InteractiveButton href="#especialidade" variant="outline">
              Ver especialidades
            </InteractiveButton>
          </div>
        </div>

        <div className="hero-proof" aria-label="Resumo de atuação">
          {officeStats.map((item) => (
            <div className="proof-item" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const sectionRef = useRef(null);
  const [activeAttorney, setActiveAttorney] = useState(0);

  useEffect(() => {
    if (
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(max-width: 920px)').matches
    ) {
      return undefined;
    }

    let frameId = 0;

    const updateActiveAttorney = () => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = [...section.querySelectorAll('.attorney-card')];
      const viewportCenter = window.innerHeight / 2;
      let nextIndex = 0;
      let bestScore = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        if (visible <= 0) return;

        const cardCenter = rect.top + rect.height / 2;
        const score = Math.abs(cardCenter - viewportCenter) - visible * 0.2;
        if (score < bestScore) {
          bestScore = score;
          nextIndex = index;
        }
      });

      setActiveAttorney(nextIndex);
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveAttorney);
    };

    updateActiveAttorney();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return (
    <section className="section about-section" id="sobre" aria-label="Sobre" ref={sectionRef}>
      <Reveal className="section-heading narrow">
        <p className="section-label">Sobre</p>
        <h2 id="sobre-title">Uma banca criada para acompanhar decisões empresariais sensíveis.</h2>
        <p>
          A Almeida Advogados é apresentada aqui como um escritório boutique, com atuação mockada
          em consultoria jurídica preventiva para empresas, sócios e lideranças que precisam de
          clareza antes de assumir compromissos relevantes.
        </p>
      </Reveal>

      <div className="attorney-grid">
        {attorneys.map((attorney, index) => (
          <Reveal
            className={`attorney-card ${activeAttorney === index ? 'is-mobile-active' : ''}`}
            key={attorney.name}
          >
            <figure>
              <img src={attorney.image} alt={`Retrato institucional de ${attorney.name}`} />
            </figure>
            <div>
              <span>{attorney.role}</span>
              <h3>{attorney.name}</h3>
              <p>{attorney.focus}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SpecialtySection() {
  return (
    <section className="section specialty-section" id="especialidade" aria-label="Especialidade">
      <Reveal className="section-heading">
        <p className="section-label">Especialidade</p>
        <h2 id="especialidade-title">Atuação empresarial com leitura preventiva de risco.</h2>
        <p>
          A estrutura mockada prioriza áreas em que o jurídico participa da estratégia, reduz ruídos
          operacionais e documenta decisões com consistência.
        </p>
      </Reveal>

      <div className="specialty-list">
        {specialties.map((item, index) => {
          const Icon = iconMap[index] ?? BriefcaseBusiness;
          return (
            <Reveal className="specialty-item" key={item.title}>
              <span className="specialty-index">{String(index + 1).padStart(2, '0')}</span>
              <Icon className="specialty-icon" size={28} aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function BlogSection({ onOpenArticle }) {
  return (
    <section className="section blog-section" id="blog" aria-label="Blog">
      <Reveal className="section-heading split-heading">
        <div>
          <p className="section-label">Blog</p>
          <h2 id="blog-title">Notas breves do time sobre rotinas jurídicas empresariais.</h2>
        </div>
        <p>
          Artigos mockados para demonstrar páginas internas, tom técnico-informativo e assinatura
          individual dos profissionais.
        </p>
      </Reveal>

      <div className="blog-grid">
        {articles.map((article) => (
          <Reveal className="blog-card" key={article.slug}>
            <button type="button" onClick={() => onOpenArticle(article)} data-cursor="button">
              <img src={article.image} alt="" />
              <span className="blog-meta">
                {article.author} · {article.readTime}
              </span>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <span className="read-more">
                Ler artigo <ArrowRight size={17} aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section" aria-labelledby="contact-title">
      <Reveal className="contact-inner">
        <div>
          <p className="section-label">Contato</p>
          <h2 id="contact-title">Converse com a banca pelo WhatsApp.</h2>
          <p>
            O primeiro contato é direcionado para entender o contexto e organizar a melhor forma de
            atendimento, sem promessas de resultado ou análise jurídica automática.
          </p>
        </div>
        <InteractiveButton href={whatsappUrl} icon={MessageCircle}>
          Falar pelo WhatsApp
        </InteractiveButton>
      </Reveal>
    </section>
  );
}

function ArticleDialog({ article, onClose }) {
  useEffect(() => {
    if (!article) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <article
        className="article-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" type="button" aria-label="Fechar artigo" onClick={onClose}>
          <X size={22} />
        </button>
        <img src={article.image} alt="" />
        <div className="article-content">
          <span className="blog-meta">
            {article.author} · {article.date} · {article.readTime}
          </span>
          <h2 id="article-title">{article.title}</h2>
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <InteractiveButton variant="outline" icon={BookOpen} onClick={onClose}>
            Voltar para o Blog
          </InteractiveButton>
        </div>
      </article>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <LogoMark />
        <div>
          <strong>Almeida Advogados</strong>
          <p>Conteúdo institucional mockado para portfólio. Substitua por dados reais antes de publicar.</p>
        </div>
      </div>
      <nav aria-label="Rodapé">
        <a href="#sobre">Sobre</a>
        <a href="#especialidade">Especialidades</a>
        <a href="#blog">Blog</a>
        <a href={whatsappUrl}>WhatsApp</a>
      </nav>
      <p className="copyright">© 2026 Almeida Advogados. Todos os direitos reservados.</p>
    </footer>
  );
}

export default function App() {
  const shouldSkipLoading =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('skipLoading');
  const [isLoadingHidden, setIsLoadingHidden] = useState(shouldSkipLoading);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  useEffect(() => {
    if (shouldSkipLoading) return undefined;
    const timeout = window.setTimeout(() => setIsLoadingHidden(true), prefersReducedMotion ? 250 : 3600);
    return () => window.clearTimeout(timeout);
  }, [prefersReducedMotion, shouldSkipLoading]);

  useEffect(() => {
    if (!window.location.hash) return undefined;

    const timeout = window.setTimeout(() => {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }, shouldSkipLoading ? 80 : 3700);

    return () => window.clearTimeout(timeout);
  }, [shouldSkipLoading]);

  return (
    <>
      <CursorFollower />
      <LoadingScreen isHidden={isLoadingHidden} />
      <Header />
      <main className={shouldSkipLoading ? 'qa-skip-loading' : undefined}>
        <Hero />
        <AboutSection />
        <SpecialtySection />
        <BlogSection onOpenArticle={setSelectedArticle} />
        <ContactSection />
      </main>
      <Footer />
      <ArticleDialog article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </>
  );
}
