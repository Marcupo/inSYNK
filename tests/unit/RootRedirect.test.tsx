import { render } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RootRedirect } from '@/components/RootRedirect'

// Mock dependencies
const mockNavigate = vi.fn()
const mockUseLocation = vi.fn()
const mockUseTranslation = vi.fn()

vi.mock('react-router-dom', () => ({
  Navigate: (props: { to: string; replace?: boolean }) => {
    mockNavigate(props)
    return <div data-testid="navigate" data-to={props.to} />
  },
  useLocation: () => mockUseLocation(),
}))

vi.mock('react-i18next', () => ({
  useTranslation: () => mockUseTranslation(),
}))

vi.mock('@/helpers/pathTranslations', () => ({
  supportedLangs: ['fr', 'en'],
  DEFAULT_LANG: 'fr',
}))

describe('RootRedirect', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Default mocks
    mockUseLocation.mockReturnValue({ search: '' })
    mockUseTranslation.mockReturnValue({
      i18n: {
        languages: ['fr'],
        language: 'fr',
      },
    })
  })

  it('redirects to default language when no specific detection', () => {
    mockUseTranslation.mockReturnValue({
      i18n: {
        languages: [],
        language: 'fr',
      },
    })
    
    render(<RootRedirect />)
    
    expect(mockNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ to: '/fr', replace: true })
    )
  })

  it('redirects to detected supported language (en)', () => {
    mockUseTranslation.mockReturnValue({
      i18n: {
        languages: ['en-US', 'en', 'fr'],
        language: 'en',
      },
    })
    
    render(<RootRedirect />)
    
    expect(mockNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ to: '/en', replace: true })
    )
  })

  it('falls back to default language if detected language is not supported', () => {
    mockUseTranslation.mockReturnValue({
      i18n: {
        languages: ['es-ES', 'es'], // Spanish not supported
        language: 'es',
      },
    })
    
    render(<RootRedirect />)
    
    // Should fall back to DEFAULT_LANG which is 'fr'
    expect(mockNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ to: '/fr', replace: true })
    )
  })

  it('preserves query parameters', () => {
    mockUseLocation.mockReturnValue({ search: '?ref=newsletter&foo=bar' })
    mockUseTranslation.mockReturnValue({
      i18n: {
        languages: ['fr'],
        language: 'fr',
      },
    })
    
    render(<RootRedirect />)
    
    expect(mockNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ to: '/fr?ref=newsletter&foo=bar', replace: true })
    )
  })
})
