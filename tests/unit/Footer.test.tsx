import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Footer from '@/components/Footer'
import { BrowserRouter } from 'react-router-dom'

// Mock hooks
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock('@/hooks/useLang', () => ({
  useLang: () => 'fr',
}))

vi.mock('@/hooks/useNavigationEntries', () => ({
  useNavigationEntries: () => [
    { id: '1', label: 'Home', to: '/fr', isActive: true, ariaCurrent: 'page' },
    { id: '2', label: 'About', to: '/fr/about', isActive: false, ariaCurrent: undefined },
  ],
}))

describe('Footer', () => {
  it('renders copyright year', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Footer />
      </BrowserRouter>
    )
    const year = new Date().getFullYear()
    expect(screen.getByText((content) => content.includes(year.toString()))).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Footer />
      </BrowserRouter>
    )
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  it('renders social links with correct accessibility attributes', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Footer />
      </BrowserRouter>
    )
    
    const instagram = screen.getByLabelText('Instagram')
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/insynk_official/')
    expect(instagram).toHaveAttribute('target', '_blank')
    expect(instagram).toHaveAttribute('rel', 'noopener noreferrer')
    
    const tiktok = screen.getByLabelText('TikTok')
    expect(tiktok).toHaveAttribute('href', 'https://www.tiktok.com/@insynkofficial')
    
    const youtube = screen.getByLabelText('YouTube')
    expect(youtube).toHaveAttribute('href', 'https://www.youtube.com/@insynk.official')
  })

  it('shows correct logo based on theme', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Footer />
      </BrowserRouter>
    )
    
    const logos = screen.getAllByAltText('nav.logoAlt')
    const lightLogo = logos[0]
    const darkLogo = logos[1]
    
    expect(lightLogo).toHaveClass('dark:hidden')
    expect(darkLogo).toHaveClass('hidden dark:block')
  })
})
