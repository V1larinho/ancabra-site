// Gera imagens SUBSTITUTAS (paisagens e silhuetas) enquanto não há fotografias reais.
// Cuidado: voltar a correr este script reescreve os .svg em public/fotos.
import { writeFileSync, mkdirSync } from 'node:fs'

const OUT = new URL('../public/fotos/', import.meta.url)
mkdirSync(OUT, { recursive: true })

let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

const PALETAS = [
  ['#f5d8a0', '#e49134', '#9e5a24', '#64391a', '#2d1d0e'],
  ['#e9d9bb', '#c99b62', '#8a6b45', '#544029', '#281e18'],
  ['#f6cf8c', '#ef8d06', '#b05a10', '#713509', '#34180a'],
  ['#dfe3d3', '#a9b08a', '#737a52', '#4b5134', '#282b1c'],
]
const PB = ['#dedbd6', '#aeaaa4', '#807c77', '#54514e', '#2b2927']

const serra = (w, h, base, amp, cor) => {
  let d = `M0 ${h} L0 ${base}`
  for (let x = 0; x <= w; x += w / 14) d += ` L${x.toFixed(0)} ${(base - rand() * amp).toFixed(0)}`
  return `<path d="${d} L${w} ${h} Z" fill="${cor}"/>`
}

// Silhueta simples de cabra (virada para a esquerda), numa caixa de 100x80.
const cabra = (x, y, s, cor) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${cor}"><path d="M22 22C20 14 26 4 38 0C30 8 28 14 29 20L32 20C34 10 42 5 52 4C42 9 37 15 35 22C40 28 46 30 58 30C72 30 82 29 90 33L97 28L94 39C96 48 93 56 90 60L92 80L87 80L83 62C78 62 76 61 72 61L73 80L68 80L65 61C54 63 46 61 40 57L38 80L33 80L32 56C27 52 24 46 23 40L18 50L17 39C10 40 4 38 3 34C6 28 14 22 22 22Z"/></g>`

function foto(nome, w, h, { pb = false, paleta = 0, cabras = 2, rotulo = true } = {}) {
  const c = pb ? PB : PALETAS[paleta]
  const s = Math.min(w, h) / 420
  let corpo = `<rect width="${w}" height="${h}" fill="${c[0]}"/>`
  corpo += `<circle cx="${w * (0.2 + rand() * 0.6)}" cy="${h * 0.24}" r="${h * 0.07}" fill="#fff" opacity=".45"/>`
  corpo += serra(w, h, h * 0.55, h * 0.3, c[1]) + serra(w, h, h * 0.68, h * 0.2, c[2])
  corpo += serra(w, h, h * 0.8, h * 0.12, c[3])
  for (let i = 0; i < cabras; i++) {
    const escala = s * (1.1 + rand() * 0.9)
    corpo += cabra(w * (0.1 + (i / Math.max(cabras, 1)) * 0.75), h * 0.82 - 80 * escala * 0.8, escala, c[4])
  }
  corpo += serra(w, h, h * 0.93, h * 0.07, c[4])
  if (rotulo)
    corpo += `<text x="${w - 16}" y="${h - 14}" text-anchor="end" font-family="sans-serif" font-size="${Math.max(12, w * 0.016)}" fill="#fff" opacity=".65">foto provisória</text>`
  writeFileSync(
    new URL(`${nome}.svg`, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">${corpo}</svg>`,
  )
}

foto('hero', 1920, 1200, { paleta: 2, cabras: 1, rotulo: false })

// Mosaico da página inicial (ordem = src/data/mosaico.js)
foto('mosaico-01', 600, 750, { pb: true, cabras: 1 })
foto('mosaico-02', 600, 600, { paleta: 1, cabras: 3 })
foto('mosaico-03', 600, 700, { paleta: 0, cabras: 1 })
foto('mosaico-04', 800, 520, { paleta: 2, cabras: 1 })
foto('mosaico-05', 600, 760, { paleta: 3, cabras: 1 })
foto('mosaico-06', 600, 760, { pb: true, cabras: 1 })
foto('mosaico-07', 1200, 620, { paleta: 3, cabras: 5 })
foto('mosaico-08', 1200, 620, { pb: true, cabras: 4 })
foto('mosaico-09', 600, 700, { paleta: 1, cabras: 1 })
foto('mosaico-10', 600, 700, { paleta: 0, cabras: 2 })

const LOCAIS = ['vila-pouca-de-aguiar', 'alvadia', 'amarante', 'geres']
LOCAIS.forEach((slug, p) => {
  foto(`${slug}-paisagem`, 1920, 1200, { paleta: p, cabras: 0 })
  for (let i = 1; i <= 8; i++) foto(`${slug}-${i}`, 1200, 800, { paleta: (p + i) % 4, cabras: 1 + (i % 4), pb: i === 5 })
})
console.log('placeholders gerados')
