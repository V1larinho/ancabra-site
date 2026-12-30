import { forwardRef, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import Icon from './Icons.jsx'

const VARIANTES = {
  nav: 'border border-tinta/25 px-4 py-2 text-[13px] hover:bg-tinta/10',
  cta: 'bg-cta px-7 py-3.5 text-sm font-bold text-tinta shadow-lg shadow-tinta/15',
  escura: 'bg-tinta px-6 py-3 text-sm text-badge',
  linha: 'border border-tinta/60 px-6 py-3 text-sm hover:bg-tinta/10',
  texto: 'py-2 text-sm font-bold underline-offset-4 hover:underline',
}

// Movimento de cada ícone ao passar o rato.
const ICONE = {
  seta: { x: 5 },
  baixo: { y: 4 },
  diagonal: { x: 3, y: -3 },
  voltar: { x: -4, rotation: -12 },
  estrela: { rotation: 180 },
}

/** Botão "pill" com oscilação letra a letra. Usa `to` (rota), `href` (ficheiro/externo) ou `onClick`. */
const Pill = forwardRef(function Pill({ children, to, href, icon, iconeAntes, variant = 'linha', className = '', ...resto }, ref) {
  const raiz = useRef(null)
  const texto = String(children)

  const animar = (entrar) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = raiz.current
    const nomeIcone = icon || iconeAntes
    if (nomeIcone) gsap.to(el.querySelector('.pill-icone'), { x: 0, y: 0, rotation: 0, ...(entrar ? ICONE[nomeIcone] : {}), duration: 0.45, ease: 'back.out(2)', overwrite: true })
    if (!entrar) return
    gsap.fromTo(
      el.querySelectorAll('.nav-letter'),
      { x: () => gsap.utils.random(-1.500, 1.500), y: () => gsap.utils.random(-6, -2), rotation: () => gsap.utils.random(-14, 14) },
      { x: 0, y: 0, rotation: 0, duration: 0.55, ease: 'elastic.out(1.2, 0.45)', stagger: 0.016, overwrite: true },
    )
  }

  const Tag = to ? Link : href ? 'a' : 'button'
  const props = to ? { to } : href ? { href } : { type: resto.type || 'button' }
  const icone = (nome) => <span className="pill-icone inline-flex" aria-hidden="true"><Icon nome={nome} /></span>

  return (
    <Tag
      ref={(el) => { raiz.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el }}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors ${VARIANTES[variant]} ${className}`}
      onPointerEnter={() => animar(true)}
      onPointerLeave={() => animar(false)}
      onFocus={() => animar(true)}
      onBlur={() => animar(false)}
      {...props}
      {...resto}
    >
      {iconeAntes && icone(iconeAntes)}
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {texto.split(' ').map((palavra, i, todas) => (
          <span key={i}>
            <span className="inline-block whitespace-nowrap">
              {[...palavra].map((l, j) => <span key={j} className="nav-letter">{l}</span>)}
            </span>
            {i < todas.length - 1 && ' '}
          </span>
        ))}
      </span>
      {icon && icone(icon)}
    </Tag>
  )
})

export default Pill
