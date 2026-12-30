import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CARACTERISTICAS } from '../../data/anatomia.js'
import { useGsap } from '../../hooks/useGsap.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import CabraPalco from './CabraPalco.jsx'

export default function Anatomia() {
  const [ativo, setAtivo] = useState(null)
  const [tem3D, setTem3D] = useState(false)
  const [linhas, setLinhas] = useState([])
  const largo = useMediaQuery('(min-width: 1024px)')
  const area = useRef(null)
  const palco = useRef(null)
  const cartoes = useRef({})
  const progresso = useRef(0.5)

  // Tipografia cinética e progresso do scroll para o modelo 3D.
  const seccao = useGsap((el, gsap) => {
    const st = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: (s) => (progresso.current = s.progress) }
    gsap.fromTo('.cinetica-a', { xPercent: 8 }, { xPercent: -42, ease: 'none', scrollTrigger: st })
    gsap.fromTo('.cinetica-b', { xPercent: -42 }, { xPercent: 4, ease: 'none', scrollTrigger: { ...st, onUpdate: undefined } })
  })

  // Linhas em cotovelo: do cartão até ao ponto do corpo (só no desktop e sem modelo 3D).
  useLayoutEffect(() => {
    if (!largo || tem3D) return setLinhas([])
    const medir = () => {
      const a = area.current.getBoundingClientRect()
      const p = palco.current.getBoundingClientRect()
      // A imagem 5:4 é centrada dentro do palco (object-contain).
      const w = Math.min(p.width, p.height * 1.25), h = w / 1.25
      const ox = p.left - a.left + (p.width - w) / 2, oy = p.top - a.top + (p.height - h) / 2
      setLinhas(CARACTERISTICAS.map((c) => {
        const r = cartoes.current[c.id].getBoundingClientRect()
        const x1 = (c.lado === 'esq' ? r.right : r.left) - a.left
        const y1 = r.top - a.top + 28
        const x2 = ox + (c.x / 100) * w, y2 = oy + (c.y / 100) * h
        const cotovelo = x1 + (c.lado === 'esq' ? 26 : -26)
        return { id: c.id, d: `M${x1} ${y1} H${cotovelo} L${x2} ${y2}`, x2, y2 }
      }))
    }
    const ro = new ResizeObserver(medir)
    ro.observe(area.current)
    Object.values(cartoes.current).forEach((el) => ro.observe(el))
    document.fonts.ready.then(() => area.current && medir())
    return () => ro.disconnect()
  }, [largo, tem3D])

  const aoSaberModelo = useCallback((existe) => setTem3D(existe), [])

  const cartao = (c) => (
    <article
      key={c.id}
      ref={(el) => (cartoes.current[c.id] = el)}
      onPointerEnter={() => setAtivo(c.id)}
      className={`rounded-lg border p-4 transition-colors ${ativo === c.id ? 'border-tinta bg-badge' : 'border-tinta/70 bg-creme/70'}`}
    >
      <p className="text-xs font-semibold">{c.tipo}</p>
      <h3 className="mt-1 text-lg font-bold leading-snug">{c.titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed">{c.texto}</p>
    </article>
  )

  return (
    <section ref={seccao} id="anatomia" aria-labelledby="titulo-anatomia" className="relative overflow-hidden py-20">
      <div className="contentor relative z-10 text-center">
        <p className="text-sm font-semibold">PATRIMÓNIO AUTÓCTONE | CAPRINOS</p>
        <h2 id="titulo-anatomia" className="titulo-seccao mt-2">Anatomia &amp; morfologia</h2>
        <p className="mt-2">Cinco características que definem o padrão racial.</p>
      </div>

      <div aria-hidden="true" className="display pointer-events-none absolute inset-x-0 top-48 select-none whitespace-nowrap leading-[0.95] text-serra/15 lg:top-1/3">
        <p className="cinetica-a m-0 text-[22vw]">CABRA BRAVIA CABRA BRAVIA</p>
        <p className="cinetica-b m-0 text-[22vw]">MARÃO ALVÃO GERÊS MARÃO</p>
      </div>

      <div ref={area} className="relative z-10 mx-auto mt-8 grid w-[min(100%-2.5rem,92rem)] items-center gap-6 lg:grid-cols-[17rem_1fr_17rem]">
        {largo && <div className="flex flex-col gap-24">{CARACTERISTICAS.filter((c) => c.lado === 'esq').map(cartao)}</div>}
        <div>
          <div ref={palco} className="aspect-[5/4] w-full lg:aspect-auto lg:h-[36rem]">
            <CabraPalco ativo={ativo} onEscolher={setAtivo} progresso={progresso} onModelo={aoSaberModelo} />
          </div>
          <p className="mt-3 text-center text-xs font-semibold">ARRASTA PARA RODAR · SCROLL PARA EXPLORAR</p>
        </div>
        {largo ? (
          <div className="flex flex-col gap-4">{CARACTERISTICAS.filter((c) => c.lado === 'dir').map(cartao)}</div>
        ) : (
          <ul className="border-t border-tinta/40">
            {CARACTERISTICAS.map((c, i) => (
              <li key={c.id} className="border-b border-tinta/40">
                <h3>
                  <button type="button" aria-expanded={ativo === c.id} onClick={() => setAtivo(ativo === c.id ? null : c.id)} className="flex w-full items-center gap-3 py-4 text-left font-bold">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-tinta text-xs">{i + 1}</span>
                    <span className="grow">{c.titulo}</span>
                    <span aria-hidden="true">{ativo === c.id ? '−' : '+'}</span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {ativo === c.id && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="pb-4 pl-10 text-sm leading-relaxed"><strong>{c.tipo}.</strong> {c.texto}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        )}
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true">
          {linhas.map((l) => (
            <g key={l.id} stroke="#211c18" fill="none" strokeWidth={ativo === l.id ? 2.4 : 1} opacity={ativo && ativo !== l.id ? 0.35 : 1}>
              <path d={l.d} />
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}
