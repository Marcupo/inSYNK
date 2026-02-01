import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Header from '@/components/Header'
import { BrowserRouter } from 'react-router-dom'

// Mock hooks
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock('@/hooks/useLang', () => ({
  useLang: () => 'fr',
}))

vi.mock('@/hooks/useTheme', () => ({
  useTheme: () => ({ isDark: false, toggleTheme: vi.fn() }),
}))

vi.mock('@/hooks/useNavigationEntries', () => ({
  useNavigationEntries: () => [
    { id: '1', label: 'Home', to: '/fr', isActive: true, ariaCurrent: 'page' },
  ],
}))

// Mock child components to simplify testing
vi.mock('@/components/LanguageSwitcher', () => ({ default: () => <div data-testid="lang-switcher" /> }))
vi.mock('@/components/ThemeToggle', () => ({ default: () => <div data-testid="theme-toggle" /> }))

describe('Header', () => {
  it('renders logo', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )
    const logos = screen.getAllByAltText('nav.logoAlt')
    expect(logos.length).toBeGreaterThan(0)
  })

  it('renders navigation', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )
    expect(screen.getByText('Home')).toBeInTheDocument()
  })

  it('renders mobile menu button on small screens', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )
    expect(screen.getByLabelText('nav.openMenu')).toBeInTheDocument()
  })

  it('opens and closes mobile menu', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )

    const toggleButton = screen.getByLabelText('nav.openMenu')
    
    // Open menu
    await user.click(toggleButton)
    expect(screen.getByLabelText('nav.closeMenu')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'aria.headerMobile' })).toBeInTheDocument()
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')

    // Close menu
    await user.click(toggleButton)
    expect(screen.getByLabelText('nav.openMenu')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'aria.headerMobile' })).not.toBeInTheDocument()
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes mobile menu on escape key', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )

    const toggleButton = screen.getByLabelText('nav.openMenu')
    await user.click(toggleButton)
    
    await user.keyboard('{Escape}')
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(toggleButton).toHaveFocus()
  })

  it('closes mobile menu when clicking outside', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div data-testid="outside">Outside</div>
        <Header />
      </BrowserRouter>
    )

    const toggleButton = screen.getByLabelText('nav.openMenu')
    await user.click(toggleButton)
    
    await user.click(screen.getByTestId('outside'))
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('traps focus or moves focus to first item when opening mobile menu', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )

    const toggleButton = screen.getByLabelText('nav.openMenu')
    await user.click(toggleButton)
    
    const mobileNav = screen.getByRole('navigation', { name: 'aria.headerMobile' })
    const firstMobileLink = within(mobileNav).getAllByRole('link')[0]
    
    expect(firstMobileLink).toHaveFocus()
  })

  it('shows correct logo based on theme', () => {
    // Mock useTheme to return isDark: true
    // We need to reset modules or re-mock for this specific test if we want to change the mock return value
    // However, vitest mocks are hoisted. We might need to use a variable for the mock return.
    // For now, let's check the classes on the logos which are always rendered but hidden via CSS
    
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </BrowserRouter>
    )
    
    const logos = screen.getAllByAltText('nav.logoAlt')
    // Expect one to have dark:hidden and the other hidden dark:block
    const lightLogo = logos[0]
    const darkLogo = logos[1]
    
    expect(lightLogo).toHaveClass('dark:hidden')
    expect(darkLogo).toHaveClass('hidden dark:block')
  })
})
