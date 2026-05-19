import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import App from '../App.jsx';
import { articles, locationInfo, navItems, whatsappUrl } from '../content.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.pushState({}, '', '/');
});

describe('Almeida Advogados landing', () => {
  it('uses the approved navigation and WhatsApp target', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Sobre',
      'Especialidade',
      'Blog',
      'Visite-nos',
    ]);
    expect(whatsappUrl).toContain('https://wa.me/5514996295522');
    expect(whatsappUrl).toContain('text=');
  });

  it('renders the impact hero, core sections, and contact CTA', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { name: /almeida advogados/i })).toBeInTheDocument();
    expect(screen.getByText(/estrat[eé]gia jur[ií]dica empresarial/i)).toBeInTheDocument();
    expect(container.querySelector('.loading-spotlight-word')).toBeInTheDocument();
    expect(container.querySelector('.loading-logo-mark')).toBeInTheDocument();
    expect(container.querySelector('.loading-logo-image')).not.toBeInTheDocument();
    expect(container.querySelector('.loading-line')).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /principal/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /sobre/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /especialidade/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /blog/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /localizacao/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /falar pelo whatsapp/i })[0]).toHaveAttribute(
      'href',
      expect.stringContaining('wa.me/5514996295522'),
    );
  });

  it('exposes three internal blog articles and opens an article view', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(articles).toHaveLength(3);
    await user.click(screen.getByRole('button', { name: new RegExp(articles[0].title, 'i') }));

    expect(screen.getByRole('dialog', { name: new RegExp(articles[0].title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /voltar para o blog/i })).toBeInTheDocument();
  });

  it('animates the mobile menu state on the same control', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /abrir menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton.querySelector('.animated-menu-icon')).not.toHaveClass('is-open');

    await user.click(menuButton);

    expect(screen.getByRole('button', { name: /fechar menu/i })).toHaveAttribute('aria-expanded', 'true');
    expect(menuButton.querySelector('.animated-menu-icon')).toHaveClass('is-open');
  });

  it('fully expands and clears the mobile tap fill state on CTA buttons', () => {
    vi.useFakeTimers();
    render(<App />);

    const whatsappButton = screen.getAllByRole('link', { name: /falar pelo whatsapp/i })[0];
    whatsappButton.getBoundingClientRect = () => ({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 344,
      bottom: 52,
      width: 344,
      height: 52,
      toJSON: () => {},
    });

    fireEvent.pointerDown(whatsappButton, { clientX: 2, clientY: 2 });
    expect(whatsappButton).toHaveClass('is-pressing');
    expect(Number(whatsappButton.style.getPropertyValue('--bubble-scale'))).toBeGreaterThan(38);

    whatsappButton.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(whatsappButton);
    vi.runAllTimers();

    expect(whatsappButton).not.toHaveClass('is-pressing');
    vi.useRealTimers();
  });

  it('uses one filled cursor orb and marks the homepage text for glow interaction', () => {
    window.history.pushState({}, '', '/?skipLoading=1');
    const { container } = render(<App />);

    expect(container.querySelectorAll('.cursor-orb')).toHaveLength(1);
    expect(container.querySelector('.cursor-dot')).not.toBeInTheDocument();
    expect(container.querySelector('.cursor-ring')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /almeida advogados/i })).toHaveClass('hero-glow-text');
    expect(container.querySelector('.hero-lead')).toHaveClass('hero-glow-text');
  });

  it('marks about cards with the reusable cursor-traced outline pattern', () => {
    const { container } = render(<App />);
    const tracedCards = container.querySelectorAll('.attorney-card.cursor-traced-outline[data-traced-outline]');

    expect(tracedCards).toHaveLength(3);
  });

  it('keeps revealed about cards visible after the mobile active card changes', async () => {
    vi.stubGlobal('matchMedia', (query) => ({
      matches: query.includes('max-width: 920px'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<App />);
    const cards = [...container.querySelectorAll('.attorney-card')];

    await waitFor(() => {
      expect(cards[0]).toHaveClass('is-visible');
      expect(cards[1]).toHaveClass('is-visible');
    });

    cards.forEach((card, index) => {
      card.getBoundingClientRect = () => ({
        x: 0,
        y: 0,
        left: 0,
        top: index === 2 ? 120 : -900 - index * 360,
        right: 360,
        bottom: index === 2 ? 520 : -560 - index * 360,
        width: 360,
        height: 400,
        toJSON: () => {},
      });
    });

    fireEvent.scroll(window);

    await waitFor(() => expect(cards[2]).toHaveClass('is-mobile-active'));
    expect(cards[0]).toHaveClass('is-visible');
    expect(cards[1]).toHaveClass('is-visible');
  });

  it('renders the location section with OpenStreetMap and routes', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /atendimento presencial/i })).toBeInTheDocument();
    expect(screen.getByText(locationInfo.addressName)).toBeInTheDocument();
    expect(screen.getByText(/Rua Bahia, 40 - Centro/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mapa de Prefeitura Municipal de Marília/i)).toHaveAttribute(
      'data-map-provider',
      'openstreetmap',
    );
    expect(screen.getByLabelText(/Mapa de Prefeitura Municipal de Marília/i)).toHaveAttribute(
      'data-cursor-suppressed',
    );
    expect(screen.queryByText(/VITE_GOOGLE_MAPS_API_KEY/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver rotas/i })).toHaveAttribute(
      'href',
      expect.stringContaining('google.com/maps/dir/?api=1'),
    );
    expect(screen.getAllByRole('img', { name: /mockada/i })).toHaveLength(3);
    expect(document.querySelectorAll('.location-gallery-item.cursor-traced-outline[data-traced-outline]')).toHaveLength(3);
  });

  it('scrolls section tabs to the section heading below the fixed header', () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo;
    render(<App />);

    document.querySelector('.site-header').getBoundingClientRect = () => ({
      x: 0,
      y: 0,
      left: 0,
      top: 18,
      right: 1200,
      bottom: 80,
      width: 1200,
      height: 62,
      toJSON: () => {},
    });

    document.querySelector('#especialidade .section-heading').getBoundingClientRect = () => ({
      x: 0,
      y: 520,
      left: 0,
      top: 520,
      right: 760,
      bottom: 640,
      width: 760,
      height: 120,
      toJSON: () => {},
    });

    fireEvent.click(document.querySelector('.main-nav a[href="#especialidade"]'));

    expect(scrollTo).toHaveBeenCalledWith({
      top: 424,
      behavior: 'smooth',
    });
    expect(window.location.hash).toBe('#especialidade');
  });
});
