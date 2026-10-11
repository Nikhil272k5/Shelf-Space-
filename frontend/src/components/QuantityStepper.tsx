import React from 'react'

interface QuantityStepperProps {
  quantity: number
  min?: number
  max?: number
  onChange: (quantity: number) => void
  disabled?: boolean
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  min = 1,
  max = 99,
  onChange,
  disabled = false,
}) => {
  return (
    <div className="inline-flex items-center border border-border rounded bg-surface text-text-primary">
      <button
        type="button"
        disabled={disabled || quantity <= min}
        onClick={() => onChange(quantity - 1)}
        className="w-8 h-8 flex items-center justify-center text-sm font-semibold hover:bg-surface-raised disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-8 text-center text-xs font-mono font-medium">{quantity}</span>
      <button
        type="button"
        disabled={disabled || quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className="w-8 h-8 flex items-center justify-center text-sm font-semibold hover:bg-surface-raised disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
