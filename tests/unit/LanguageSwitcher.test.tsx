import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { BrowserRouter } from 'react-router-dom'

const mockChangeLanguage = vi.fn()
const mockNavigate = vi.fn()

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ 
    t: (key: string) => key,
    i18n: { changeLanguage: mockChangeLanguage }
  }),
}))

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: '/fr/home' }),
  }
})

vi.mock('@/helpers/pathTranslations', () => ({
  buildLocalizedPath: () => '/en/home',
}))

vi.mock('@/hooks/useLang', () => ({
  useLang: () => 'fr',
}))

describe('LanguageSwitcher', () => {
  it('renders language options', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LanguageSwitcher />
      </BrowserRouter>
    )
    expect(screen.getByText('switcher.fr')).toBeInTheDocument()
    expect(screen.getByText('switcher.en')).toBeInTheDocument()
  })

  it('switches language on click', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LanguageSwitcher />
      </BrowserRouter>
    )
    
    const enButton = screen.getByText('switcher.en')
    fireEvent.click(enButton)
    
    expect(mockChangeLanguage).toHaveBeenCalledWith('en')
    expect(mockNavigate).toHaveBeenCalled()
  })

  it('shows correct aria-pressed state', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LanguageSwitcher />
      </BrowserRouter>
    )
    
    // Mock returns 'fr' as current lang
    const frButton = screen.getByText('switcher.fr')
    const enButton = screen.getByText('switcher.en')
    
    expect(frButton).toHaveAttribute('aria-pressed', 'true')
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
  })

  it('has correct aria labels', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LanguageSwitcher />
      </BrowserRouter>
    )
    
    expect(screen.getByRole('group')).toHaveAttribute('aria-label', 'common.languageSwitcher')
    
    // Current lang (fr) should have label as aria-label (or just label content)
    // The implementation uses: ariaLabel = isActive ? label : t(option.ariaKey);
    // So for 'fr': aria-label="switcher.fr"
    // For 'en': aria-label="switcher.switchToEn"
    
    expect(screen.getByText('switcher.fr')).toHaveAttribute('aria-label', 'switcher.fr')
    expect(screen.getByText('switcher.en')).toHaveAttribute('aria-label', 'switcher.switchToEn')
  })
})
