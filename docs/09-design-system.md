# Design System Specification — ShelfSpace

A dark-first, typography-rich design language tailored for modern literary e-commerce.

---

## 1. Typography

- **Display & Headings:** `Fraunces` (variable weight, optical size, serif).
- **Body & Data:** `Inter` (variable weight, clean grotesque sans-serif).
- **Numbers / Codes / Card numbers:** Monospace (`font-mono`).

---

## 2. Colour Palette

### Dark Mode (Default)
| Token | Hex Value | Usage |
|---|---|---|
| `--color-bg` | `#0f0f11` | Main viewport backdrop |
| `--color-surface` | `#18181c` | Cards, panels, headers |
| `--color-surface-raised` | `#222228` | Inputs, sub-panels, hover states |
| `--color-border` | `#2e2e36` | Hairline borders, dividers |
| `--color-text-primary` | `#f0ede8` | Headings, primary text |
| `--color-text-muted` | `#8a8794` | Descriptions, metadata, labels |
| `--color-accent` | `#3b82d4` | Primary CTAs, active links, badges |
| `--color-accent-hover` | `#5599e8` | Button hover state |
| `--color-success` | `#22c55e` | Success tags, order confirmation |
| `--color-danger` | `#ef4444` | Errors, cancellations |

### Light Mode
| Token | Hex Value | Usage |
|---|---|---|
| `--color-bg` | `#fafafa` | Main viewport backdrop |
| `--color-surface` | `#ffffff` | Cards, panels, headers |
| `--color-surface-raised` | `#f4f4f6` | Inputs, sub-panels |
| `--color-border` | `#e5e7eb` | Hairline borders |
| `--color-text-primary` | `#1f2328` | Headings, primary text |
| `--color-text-muted` | `#57606a` | Descriptions, metadata |
| `--color-accent` | `#1d6fd4` | Buttons, links |

---

## 3. UI Micro-Patterns

- **Field Labels (`.label-field`):** `0.65rem` uppercase, `0.1em` letter spacing, muted color.
- **Glassmorphic Paneling (`.glass`):** Dark translucent background with `backdrop-filter: blur(16px)` and subtle white border.
- **Micro-transitions:** 150ms ease transitions on interactive elements.
