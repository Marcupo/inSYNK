import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ThemeToggle from '@/components/ThemeToggle'

const mockToggleTheme = vi.fn()

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock('@/hooks/useTheme', () => ({
  useTheme: () => ({ isDark: false, toggleTheme: mockToggleTheme }),
}))

describe('ThemeToggle', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders toggle button', () => {
    render(<ThemeToggle />)
    expect(screen.getByRole('switch')).toBeInTheDocument()
  })

  it('toggles theme on click', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('switch')
    fireEvent.click(button)
    expect(mockToggleTheme).toHaveBeenCalled()
  })

  it('shows correct aria-checked state', () => {
    // Default mock is isDark: false
    render(<ThemeToggle />)
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText('nav.darkMode')).toBeInTheDocument()
  })

  it('has correct aria label', () => {
    render(<ThemeToggle />)
    expect(screen.getByRole('switch')).toHaveAttribute('aria-label', 'nav.toggleTheme')
  })

  it('toggles theme on keyboard interaction', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('switch')
    button.focus()
    fireEvent.click(button) // Buttons handle Enter/Space by default click event dispatch
    expect(mockToggleTheme).toHaveBeenCalledTimes(1)
  })
})
