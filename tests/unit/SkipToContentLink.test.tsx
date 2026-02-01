import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import SkipToContentLink from '../../src/components/SkipToContentLink';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('SkipToContentLink', () => {
  it('renders with default props', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#main-content');
    expect(link).toHaveTextContent('common.skipToMain');
    expect(link).toHaveClass('sr-only');
  });

  it('renders with custom props', () => {
    render(<SkipToContentLink targetId="custom-id" label="Skip now" className="custom-class" />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#custom-id');
    expect(link).toHaveTextContent('Skip now');
    expect(link).toHaveClass('custom-class');
  });

  it('becomes visible on focus', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveClass('focus:not-sr-only');
  });
});
