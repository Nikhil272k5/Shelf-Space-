import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { QuantityStepper } from '@/components/QuantityStepper'
import { StarRating } from '@/components/StarRating'

describe('QuantityStepper Component', () => {
  it('renders quantity correctly', () => {
    const fn = vi.fn()
    render(<QuantityStepper quantity={3} onChange={fn} />)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('handles decrement correctly', () => {
    const fn = vi.fn()
    render(<QuantityStepper quantity={3} onChange={fn} />)
    const decBtn = screen.getByLabelText('Decrease quantity')
    fireEvent.click(decBtn)
    expect(fn).toHaveBeenCalledWith(2)
  })

  it('handles increment correctly', () => {
    const fn = vi.fn()
    render(<QuantityStepper quantity={3} onChange={fn} />)
    const incBtn = screen.getByLabelText('Increase quantity')
    fireEvent.click(incBtn)
    expect(fn).toHaveBeenCalledWith(4)
  })

  it('disables decrement when quantity is at minimum', () => {
    const fn = vi.fn()
    render(<QuantityStepper quantity={1} min={1} onChange={fn} />)
    const decBtn = screen.getByLabelText('Decrease quantity')
    expect(decBtn).toBeDisabled()
  })
})

describe('StarRating Component', () => {
  it('renders stars with appropriate aria-label', () => {
    render(<StarRating rating={4} />)
    expect(screen.getByRole('img', { name: /Rating: 4 out of 5/i })).toBeInTheDocument()
  })

  it('calls onChange when interactive star is clicked', () => {
    const fn = vi.fn()
    render(<StarRating rating={3} interactive={true} onChange={fn} />)
    const stars = screen.getAllByRole('button')
    fireEvent.click(stars[4]) // Click 5th star
    expect(fn).toHaveBeenCalledWith(5)
  })
})
