import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'

describe('App', () => {
  it('renders the main heading and footer credit', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Starz Naked Tarot' })).toBeInTheDocument()
    expect(
      screen.getByText(/Starz Naked Tarot by Michelle McBean — Parapsychology of Jesus Christ\./),
    ).toBeInTheDocument()
  })

  it('offers the free daily card and three-card spread', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /draw my daily card/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /draw my three cards/i })).toBeInTheDocument()
  })

  it('draws and reveals a daily card with a written reading', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /draw my daily card/i }))
    const reveal = screen.getByRole('button', { name: /reveal .* card/i })
    await user.click(reveal)
    expect(screen.getByText('Your reading')).toBeInTheDocument()
  })

  it('shows the Cash App support tag and the $100 book line', () => {
    render(<App />)
    expect(screen.getByText('$StarzNakedTarot')).toBeInTheDocument()
    const bookLink = screen.getByRole('link', { name: /if i was president/i })
    expect(bookLink).toHaveAttribute('href', 'https://selar.com/8121728094')
  })

  it('describes premium honestly with no checkout buttons', () => {
    render(<App />)
    expect(screen.getByText(/Premium is not on sale on this page yet/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /buy|subscribe|checkout/i })).not.toBeInTheDocument()
  })
})
