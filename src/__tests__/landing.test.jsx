import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import App from '../App.jsx';
import { articles, navItems, whatsappUrl } from '../content.js';

afterEach(() => cleanup());

describe('Almeida Advogados landing', () => {
  it('uses the approved navigation and WhatsApp target', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Sobre',
      'Especialidade',
      'Blog',
    ]);
    expect(whatsappUrl).toContain('https://wa.me/5514996295522');
    expect(whatsappUrl).toContain('text=');
  });

  it('renders the impact hero, core sections, and contact CTA', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { name: /almeida advogados/i })).toBeInTheDocument();
    expect(screen.getByText(/estrat[eé]gia jur[ií]dica empresarial/i)).toBeInTheDocument();
    expect(container.querySelector('.loading-spotlight-word')).toBeInTheDocument();
    expect(container.querySelector('.loading-logo-image')).toHaveAttribute('src', '/almeida-logo-mark.png');
    expect(container.querySelector('.loading-line')).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /principal/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /sobre/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /especialidade/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /blog/i })).toBeInTheDocument();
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
    const { container } = render(<App />);

    expect(container.querySelectorAll('.cursor-orb')).toHaveLength(1);
    expect(container.querySelector('.cursor-dot')).not.toBeInTheDocument();
    expect(container.querySelector('.cursor-ring')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /almeida advogados/i })).toHaveClass('hero-glow-text');
    expect(container.querySelector('.hero-lead')).toHaveClass('hero-glow-text');
  });
});
