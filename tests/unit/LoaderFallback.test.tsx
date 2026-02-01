import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import LoaderFallback from '@/components/LoaderFallback'

// Mock hooks
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock('@/hooks/useLang', () => ({
  useLang: () => 'fr',
}))

describe('LoaderFallback', () => {
  it('renders loading text correctly', () => {
    render(<LoaderFallback />)
    expect(screen.getByText('Chargement en cours...')).toBeInTheDocument()
  })
})
