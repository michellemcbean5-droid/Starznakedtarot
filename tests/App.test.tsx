import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../src/App'

describe('App', () => {
  it('renders the main heading', () => {
    render(<App />)
    const heading = screen.getByText(/Starz Naked Tarot/i)
    expect(heading).toBeInTheDocument()
  })

  it('renders the coming soon message', () => {
    render(<App />)
    const message = screen.getByText(/Modern tarot reading experience coming soon/i)
    expect(message).toBeInTheDocument()
  })

  it('has a working count button', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /count is 0/i })
    expect(button).toBeInTheDocument()
  })
})
