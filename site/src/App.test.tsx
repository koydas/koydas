import { render, screen } from '@testing-library/react';
import App from './App';
import { navItems } from './data/site';

describe('App', () => {
  it('renders a section for every navigation target', () => {
    const { container } = render(<App />);

    navItems.forEach((item) => {
      expect(container.querySelector(item.href)).not.toBeNull();
    });
  });

  it('keeps systems engineering projects distinct from featured AI work', () => {
    const { container } = render(<App />);

    const foundation = container.querySelector('#foundations');
    expect(foundation).not.toBeNull();
    expect(foundation).toHaveTextContent('Sync Engine');
    expect(foundation).toHaveTextContent('FullStack Pilot');
    expect(foundation?.querySelectorAll('a[href^="https://github.com/koydas/"]')).toHaveLength(2);
    expect(container.querySelector('#work')).not.toHaveTextContent('Sync Engine');
  });

  it('describes Repo Orchestrator M3 without implying a live model evaluation', () => {
    const { container } = render(<App />);

    const work = container.querySelector('#work');
    expect(work).toHaveTextContent('M1–M3 implemented');
    expect(work).toHaveTextContent('Investigator tested offline');
    expect(work).not.toHaveTextContent('M1–M2 implemented');
  });

  it('links the Autonomous Dev Loop Test Protocol skill security grade', () => {
    render(<App />);

    const link = screen.getByRole('link', { name: 'Test Protocol skill: Security Grade A' });
    expect(link).toHaveAttribute('href', 'https://www.skillsdirectory.com/skills/koydas-test-protocol');
  });

  it('shows the cross-repository policy and distinguishes portability from model evaluation', () => {
    const { container } = render(<App />);
    const impact = container.querySelector('#impact');
    expect(impact).toHaveTextContent('LLM-agnostic documentation policy deployed across 42 repositories');
    expect(impact).toHaveTextContent('cross-model behavior still needs evaluation');
    expect(screen.getByRole('link', { name: 'Model and harness portability' })).toHaveAttribute('href', 'https://github.com/koydas/ai-dev-tools/blob/main/docs/portability.md');
  });

  it('renders the main landmark with the hero headline', () => {
    render(<App />);

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/reliable/i);
  });

  it('keeps the Home anchor on the page header and the hero, so #home reveals the headline', () => {
    const { container } = render(<App />);

    const home = container.querySelector('#home');
    expect(container.querySelectorAll('#home')).toHaveLength(1);
    expect(home?.querySelector('h1')).toHaveTextContent(/reliable/i);
    expect(home).toContainElement(screen.getByRole('link', { name: /explore my work/i }));
  });
});
