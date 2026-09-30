#!/usr/bin/env node
/**
 * Generates SVG book covers, author portraits and atmospheric backdrops.
 * Output: frontend/public/covers/*.svg, /authors/*.svg, /backdrops/*.svg
 */
import { writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

const COVERS_DIR   = join(ROOT, 'public', 'covers')
const AUTHORS_DIR  = join(ROOT, 'public', 'authors')
const BACKDROPS_DIR= join(ROOT, 'public', 'backdrops')

mkdirSync(COVERS_DIR,    { recursive: true })
mkdirSync(AUTHORS_DIR,   { recursive: true })
mkdirSync(BACKDROPS_DIR, { recursive: true })

const PALETTES = [
  { bg: '#e84b3a', fg: '#fff8f0', accent: '#1c0f0c' },
  { bg: '#1a5276', fg: '#eaf2fb', accent: '#f0b429' },
  { bg: '#1e8449', fg: '#eafaf1', accent: '#ffd60a' },
  { bg: '#1c1c2e', fg: '#e8e8f0', accent: '#7f5af0' },
  { bg: '#1a237e', fg: '#e8eaf6', accent: '#ffd740' },
  { bg: '#f39c12', fg: '#1a1a1a', accent: '#c0392b' },
  { bg: '#2d1b2e', fg: '#f0e6f4', accent: '#c77dff' },
  { bg: '#0d47a1', fg: '#e3f2fd', accent: '#ff9100' },
  { bg: '#ff6b35', fg: '#fff0eb', accent: '#1a1a2e' },
  { bg: '#4a148c', fg: '#f3e5f5', accent: '#ffd54f' },
  { bg: '#006064', fg: '#e0f7fa', accent: '#ff6f00' },
  { bg: '#283593', fg: '#e8eaf6', accent: '#ffab40' },
  { bg: '#004d40', fg: '#e0f2f1', accent: '#ff7043' },
  { bg: '#bf360c', fg: '#fbe9e7', accent: '#ffee58' },
  { bg: '#880e4f', fg: '#fce4ec', accent: '#40c4ff' },
  { bg: '#263238', fg: '#eceff1', accent: '#ff8a65' },
  { bg: '#3e2723', fg: '#efebe9', accent: '#aed581' },
  { bg: '#6a1b9a', fg: '#f3e5f5', accent: '#fff176' },
  { bg: '#212121', fg: '#fafafa', accent: '#e53935' },
  { bg: '#1b5e20', fg: '#e8f5e9', accent: '#ffd600' },
  { bg: '#c62828', fg: '#ffebee', accent: '#fff3e0' },
  { bg: '#37474f', fg: '#eceff1', accent: '#ffa726' },
  { bg: '#78909c', fg: '#f5f5f5', accent: '#ef5350' },
  { bg: '#e65100', fg: '#fff8e1', accent: '#1a237e' },
  { bg: '#f9a825', fg: '#1a1a1a', accent: '#6a1b9a' },
]

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function wrapText(text, maxWidth, charPerLine) {
  const words = text.split(' ')
  const lines = []
  let current = ''
  for (const w of words) {
    if ((current + ' ' + w).trim().length > charPerLine) {
      if (current) lines.push(current)
      current = w
    } else {
      current = (current + ' ' + w).trim()
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, 4)
}

function makeCoverSvg(title, author, palette, slug) {
  const { bg, fg, accent } = palette
  const titleLines = wrapText(title.toUpperCase(), 180, 16)
  const titleY = 80
  const titleLineH = 32

  const titleTspans = titleLines
    .map((l, i) => `<tspan x="20" dy="${i === 0 ? 0 : titleLineH}">${escapeXml(l)}</tspan>`)
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280" width="200" height="280">
  <rect width="200" height="280" fill="${bg}"/>
  <rect x="0" y="0" width="4" height="280" fill="${accent}"/>
  <rect x="0" y="240" width="200" height="40" fill="${accent}" opacity="0.15"/>
  <rect x="10" y="60" width="180" height="1" fill="${fg}" opacity="0.3"/>
  <text font-family="Georgia,serif" font-size="22" font-weight="700" fill="${fg}"
        letter-spacing="1" x="20" y="${titleY}">
    ${titleTspans}
  </text>
  <text font-family="Arial,sans-serif" font-size="10" fill="${fg}" opacity="0.7"
        letter-spacing="2" x="20" y="${titleY + titleLines.length * titleLineH + 20}">
    ${escapeXml(author.toUpperCase())}
  </text>
  <rect x="10" y="${titleY + titleLines.length * titleLineH + 30}" width="60" height="2" fill="${accent}"/>
  <text font-family="Georgia,serif" font-size="28" fill="${accent}" opacity="0.12"
        x="20" y="210" letter-spacing="-1">BW</text>
  <text font-family="Arial,sans-serif" font-size="7" fill="${fg}" opacity="0.5"
        letter-spacing="3" x="20" y="268">BOOK WORM EDITIONS</text>
</svg>`
}

function makeAuthorSvg(name, slug) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const hash = slug.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const hue = (hash * 137) % 360
  const bg = `hsl(${hue},55%,30%)`
  const fg = `hsl(${hue},55%,90%)`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <circle cx="60" cy="60" r="60" fill="${bg}"/>
  <text font-family="Georgia,serif" font-size="42" font-weight="700"
        fill="${fg}" text-anchor="middle" dominant-baseline="central"
        x="60" y="60">${escapeXml(initials)}</text>
</svg>`
}

function makeBackdropSvg(title, accentColour) {
  const base = accentColour || '#1a1a2e'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 480" width="1440" height="480">
  <defs>
    <filter id="blur1"><feGaussianBlur stdDeviation="60"/></filter>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
  </defs>
  <rect width="1440" height="480" fill="#0f0f14"/>
  <circle cx="720" cy="240" r="320" fill="${base}" opacity="0.35" filter="url(#blur1)"/>
  <circle cx="200" cy="400" r="180" fill="${base}" opacity="0.15" filter="url(#blur1)"/>
  <circle cx="1300" cy="80" r="200" fill="${base}" opacity="0.15" filter="url(#blur1)"/>
  <rect width="1440" height="480" fill="url(#noise)" opacity="0.04"/>
  <rect x="0" y="0" width="1440" height="480" fill="rgba(0,0,0,0.45)"/>
</svg>`
}

const books = [
  ['The Art of Focus',             'Arjun Patel',        '#e84b3a', 'the-art-of-focus'],
  ['The Art of Learning',          'Raj Patel',           '#1a5276', 'the-art-of-learning'],
  ['The Path to Success',          'James Wright',        '#1e8449', 'the-path-to-success'],
  ['The Midnight Hour',            'James Adams',         '#1c1c2e', 'the-midnight-hour'],
  ['Beneath the Stars',            'Jessica Martin',      '#1a237e', 'beneath-the-stars'],
  ['The Final Frontier',           'Laura Mitchell',      '#0d47a1', 'the-final-frontier'],
  ['Joy of Minimalism',            'Daniel Reed',         '#f39c12', 'joy-of-minimalism'],
  ['The Vanishing House',          'Clara Nelson',        '#2d1b2e', 'the-vanishing-house'],
  ['The Lost Kitten',              'Emily Parker',        '#ff6b35', 'the-lost-kitten'],
  ['The Mughal Code',              'Vikram Nair',         '#8d1b2e', 'the-mughal-code'],
  ['The Gene Machine',             'Priya Krishnan',      '#2e7d32', 'the-gene-machine'],
  ['Slow Roads',                   'Meera Iyer',          '#e65100', 'slow-roads'],
  ['Still Water',                  'Rohan Sharma',        '#1565c0', 'still-water'],
  ['Curry Without Fear',           'Anjali Singh',        '#bf360c', 'curry-without-fear'],
  ['The City of Mirrors',          'Kiran Desai',         '#4a148c', 'the-city-of-mirrors'],
  ['Rasam and Revolutions',        'Suresh Babu',         '#c62828', 'rasam-and-revolutions'],
  ['The Village Clinic',           'Nita Ambani-Rao',     '#1b5e20', 'the-village-clinic'],
  ['Dark Protocol',                'Deepak Mistry',       '#37474f', 'dark-protocol'],
  ['Panel by Panel',               'Saira Banu',          '#6a1b9a', 'panel-by-panel'],
  ['The Ocean Thinks',             'Thomas George',       '#006064', 'the-ocean-thinks'],
  ['Between Two Worlds',           'Fatima Zaidi',        '#283593', 'between-two-worlds'],
  ['Learn Hindi in 30 Days',       'Amrita Kaur',         '#ff6f00', 'learn-hindi-30-days'],
  ["India's Fintech Revolution",   'Nikhil Rao',          '#1565c0', 'indias-fintech-revolution'],
  ['Every Goodbye',                'Preeti Shenoy',       '#880e4f', 'every-goodbye'],
  ["The Banker's Gambit",          'Ravi Subramanian',    '#004d40', 'the-bankers-gambit'],
  ['Jungle Whispers',              'Meera Iyer',          '#1b5e20', 'jungle-whispers'],
  ['The Memory Palace',            'Vikram Nair',         '#3e2723', 'the-memory-palace'],
  ['Midnight Raga',                'Rohan Sharma',        '#4e342e', 'midnight-raga'],
  ['The Spice Route',              'Anjali Singh',        '#e65100', 'the-spice-route'],
  ['The Quiet Forest',             'Emily Parker',        '#2e7d32', 'the-quiet-forest'],
  ['The Glass House',              'Clara Nelson',        '#263238', 'the-glass-house'],
  ['Know Your Karma',              'Thomas George',       '#bf360c', 'know-your-karma'],
  ['Silver Nights',                'Preeti Shenoy',       '#78909c', 'silver-nights'],
  ['The Algorithm',                'Nikhil Rao',          '#0d47a1', 'the-algorithm'],
  ['Echoes of the Raj',            'Vikram Nair',         '#795548', 'echoes-of-the-raj'],
  ['Starfall',                     'Fatima Zaidi',        '#1a237e', 'starfall'],
  ['The Wandering Monk',           'Thomas George',       '#e65100', 'the-wandering-monk'],
  ['The Inheritance',              'Kiran Desai',         '#37474f', 'the-inheritance'],
  ['Circuit Breaker',              'Ravi Subramanian',    '#1b5e20', 'circuit-breaker'],
  ['Mango Summer',                 'Jessica Martin',      '#f9a825', 'mango-summer'],
  ['The Night Bus',                'Suresh Babu',         '#c62828', 'the-night-bus'],
  ["The Cartographer's Daughter",  'Jessica Martin',      '#4e342e', 'the-cartographers-daughter'],
  ['Paleo Tamil',                  'Amrita Kaur',         '#880e4f', 'paleo-tamil'],
  ['Monsoon Letters',              'Priya Krishnan',      '#4a148c', 'monsoon-letters'],
  ['The Boundary Commission',      'Deepak Mistry',       '#37474f', 'the-boundary-commission'],
  ['Seeds and Seasons',            'Anjali Singh',        '#2e7d32', 'seeds-and-seasons'],
  ['The Space Between Words',      'Saira Banu',          '#4a148c', 'the-space-between-words'],
  ['Learning French with Priya',   'Amrita Kaur',         '#1565c0', 'learning-french-with-priya'],
  ['The Weight of Wings',          'Fatima Zaidi',        '#1a237e', 'the-weight-of-wings'],
  ['The Bones of the Earth',       'Laura Mitchell',      '#4e342e', 'the-bones-of-the-earth'],
  ['Night Market',                 'Meera Iyer',          '#e65100', 'night-market'],
  ['The Colour of Hunger',         'Nita Ambani-Rao',     '#4e342e', 'the-colour-of-hunger'],
  ['Smoke and Mirrors',            'Ravi Subramanian',    '#212121', 'smoke-and-mirrors'],
  ['The Reluctant Saint',          'Thomas George',       '#795548', 'the-reluctant-saint'],
  ['Half Light',                   'Rohan Sharma',        '#1a237e', 'half-light'],
  ['The Honest Plate',             'Anjali Singh',        '#bf360c', 'the-honest-plate'],
  ['The Noise Floor',              'Deepak Mistry',       '#212121', 'the-noise-floor'],
  ['The Spice Route',              'Anjali Singh',        '#e65100', 'the-spice-route'],
]

const authors = [
  ['Arjun Patel',      'arjun-patel'],
  ['Raj Patel',        'raj-patel'],
  ['James Wright',     'james-wright'],
  ['James Adams',      'james-adams'],
  ['Jessica Martin',   'jessica-martin'],
  ['Laura Mitchell',   'laura-mitchell'],
  ['Daniel Reed',      'daniel-reed'],
  ['Clara Nelson',     'clara-nelson'],
  ['Emily Parker',     'emily-parker'],
  ['Vikram Nair',      'vikram-nair'],
  ['Priya Krishnan',   'priya-krishnan'],
  ['Meera Iyer',       'meera-iyer'],
  ['Rohan Sharma',     'rohan-sharma'],
  ['Anjali Singh',     'anjali-singh'],
  ['Kiran Desai',      'kiran-desai'],
  ['Suresh Babu',      'suresh-babu'],
  ['Nita Ambani-Rao',  'nita-ambani-rao'],
  ['Deepak Mistry',    'deepak-mistry'],
  ['Saira Banu',       'saira-banu'],
  ['Thomas George',    'thomas-george'],
  ['Fatima Zaidi',     'fatima-zaidi'],
  ['Amrita Kaur',      'amrita-kaur'],
  ['Nikhil Rao',       'nikhil-rao'],
  ['Preeti Shenoy',    'preeti-shenoy'],
  ['Ravi Subramanian', 'ravi-subramanian'],
]

let count = 0
const seen = new Set()
for (const [title, author, accent, slug] of books) {
  if (seen.has(slug)) continue
  seen.add(slug)
  const paletteIdx = slug.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTES.length
  const palette = { ...PALETTES[paletteIdx], bg: accent }
  const svg = makeCoverSvg(title, author, palette, slug)
  writeFileSync(join(COVERS_DIR, `${slug}.svg`), svg)
  count++
}
console.log(`Generated ${count} covers`)

for (const [name, slug] of authors) {
  const svg = makeAuthorSvg(name, slug)
  writeFileSync(join(AUTHORS_DIR, `${slug}.svg`), svg)
}
console.log(`Generated ${authors.length} author portraits`)

const backdrops = [
  ['hero-dark',    '#1a1a2e'],
  ['payment',      '#0d1b4a'],
  ['success',      '#0d1b4a'],
  ['catalogue',    '#1a1a2e'],
]
for (const [name, accent] of backdrops) {
  writeFileSync(join(BACKDROPS_DIR, `${name}.svg`), makeBackdropSvg(name, accent))
}
console.log(`Generated ${backdrops.length} backdrops`)
console.log('Done.')
