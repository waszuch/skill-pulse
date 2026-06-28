import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Home Page', () => {
  it('should render main heading', () => {
    render(<Home />)
    
    expect(screen.getByText(/Zarządzaj umiejętnościami i projektami/i)).toBeInTheDocument()
    expect(screen.getByText(/W jednym miejscu/i)).toBeInTheDocument()
  })

  it('should render hero description', () => {
    render(<Home />)
    
    expect(screen.getByText(/SkillPulse pomaga śledzić umiejętności techniczne/i)).toBeInTheDocument()
  })

  it('should render CTA buttons in hero section', () => {
    render(<Home />)
    
    const getStartedButton = screen.getByRole('link', { name: /zacznij za darmo/i })
    const learnMoreButton = screen.getByRole('link', { name: /zobacz funkcje/i })
    
    expect(getStartedButton).toBeInTheDocument()
    expect(learnMoreButton).toBeInTheDocument()
    
    expect(getStartedButton).toHaveAttribute('href', '/sign-up')
    expect(learnMoreButton).toHaveAttribute('href', '#features')
  })

  it('should render developer badge', () => {
    render(<Home />)
    
    expect(screen.getByText(/Dla developerów/i)).toBeInTheDocument()
  })

  it('should render features section', () => {
    render(<Home />)
    
    expect(screen.getByText(/Wszystko, czego potrzebujesz/i)).toBeInTheDocument()
    
    expect(screen.getByText('Zarządzanie umiejętnościami')).toBeInTheDocument()
    expect(screen.getByText('Portfolio projektów')).toBeInTheDocument()
    expect(screen.getByText('Wizualny dashboard')).toBeInTheDocument()
    expect(screen.getByText('Bezpieczne logowanie')).toBeInTheDocument()
    expect(screen.getByText('Synchronizacja na żywo')).toBeInTheDocument()
    expect(screen.getByText('Nowoczesny interfejs')).toBeInTheDocument()
  })

  it('should render feature descriptions', () => {
    render(<Home />)
    
    expect(screen.getByText(/Śledź umiejętności techniczne/i)).toBeInTheDocument()
    expect(screen.getByText(/Prezentuj projekty z opisami/i)).toBeInTheDocument()
    expect(screen.getByText(/Zobacz rozkład umiejętności/i)).toBeInTheDocument()
  })

  it('should render technology stack section', () => {
    render(<Home />)
    
    expect(screen.getByText(/Zbudowane na nowoczesnym stacku/i)).toBeInTheDocument()
    
    expect(screen.getByText('Next.js 15')).toBeInTheDocument()
    expect(screen.getByText('React 19')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('TailwindCSS')).toBeInTheDocument()
    expect(screen.getByText('shadcn/ui')).toBeInTheDocument()
    expect(screen.getByText('Convex')).toBeInTheDocument()
    expect(screen.getByText('Clerk')).toBeInTheDocument()
    expect(screen.getByText('TanStack Form')).toBeInTheDocument()
    expect(screen.getByText('Zod')).toBeInTheDocument()
    expect(screen.getByText('Recharts')).toBeInTheDocument()
  })

  it('should render final CTA section', () => {
    render(<Home />)
    
    expect(screen.getByText(/Gotowy na kolejny poziom?/i)).toBeInTheDocument()
    expect(screen.getByText(/Dołącz do developerów/i)).toBeInTheDocument()
    
    const ctaButton = screen.getByRole('link', { name: /rozpocznij/i })
    expect(ctaButton).toBeInTheDocument()
    expect(ctaButton).toHaveAttribute('href', '/sign-up')
  })

  it('should have proper section structure', () => {
    const { container } = render(<Home />)
    
    const sections = container.querySelectorAll('section')
    expect(sections.length).toBeGreaterThanOrEqual(4)
  })

  it('should render emojis in feature cards', () => {
    render(<Home />)
    
    const { container } = render(<Home />)
    expect(container.textContent).toContain('📚')
    expect(container.textContent).toContain('🚀')
    expect(container.textContent).toContain('📊')
    expect(container.textContent).toContain('🔐')
    expect(container.textContent).toContain('⚡')
    expect(container.textContent).toContain('🎨')
  })

  it('should have features section with proper id for anchor linking', () => {
    const { container } = render(<Home />)
    
    const featuresSection = container.querySelector('#features')
    expect(featuresSection).toBeInTheDocument()
  })

  it('should have about section with proper id', () => {
    const { container } = render(<Home />)
    
    const aboutSection = container.querySelector('#about')
    expect(aboutSection).toBeInTheDocument()
  })
})
