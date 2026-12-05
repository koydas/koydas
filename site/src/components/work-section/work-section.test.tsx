import { render, screen } from '@testing-library/react';
import WorkSection from './work-section';
import { projects } from '../../data/projects';

describe('WorkSection', () => {
  it('renders one card per project', () => {
    render(<WorkSection />);

    projects.forEach((project) => {
      expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument();
    });
  });

  it('links Harness Bench to the repository and experimental report', () => {
    render(<WorkSection />);

    const card = screen.getByRole('article', { name: 'Harness Bench' });
    expect(card).toHaveTextContent('10% → 33.3% resolved runs');
    expect(card.querySelector('a[href="https://github.com/koydas/harness-bench"]')).not.toBeNull();
    expect(card.querySelector('a[href="https://github.com/koydas/harness-bench/blob/main/docs/EXPERIMENTAL-REPORT.md"]')).not.toBeNull();
  });

  it('features only the first project', () => {
    render(<WorkSection />);

    expect(screen.getAllByText('Featured')).toHaveLength(1);
  });
});
