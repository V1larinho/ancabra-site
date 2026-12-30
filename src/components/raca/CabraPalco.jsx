import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CARACTERISTICAS, MODELO, RECORTE } from '../../data/anatomia.js'
import { useReducedMotion } from '../../hooks/useMediaQuery.js'

const CabraModelo = lazy(() => import('./CabraModelo.jsx'))

class SeFalhar extends Component {
  state = { erro: false }
  static getDerivedStateFromError() { return { erro: true } }
  render() { return this.state.erro ? this.props.alternativa : this.props.children }
}

// O servidor de uma SPA devolve index.html para ficheiros em falta, por isso confirma-se o tipo.
function useExisteModelo() {
  const [existe, setExiste] = useState(false)
  useEffect(() => {
    let vivo = true
    fetch(MODELO, { method: 'HEAD' })
      .then((r) => vivo && setExiste(r.ok && !r.headers.get('content-type')?.includes('text/html')))
      .catch(() => {})
    return () => { vivo = false }
  }, [])
  return existe
}

/** Recorte 2D com inclinação 3D, arrasto para rodar e pontos clicáveis. */
function Recorte({ ativo, onEscolher }) {
  const plano = useRef(null)
  const arrasto = useRef(null)
  const reduzido = useReducedMotion()

  const inclinar = (ry, rx) => gsap.to(plano.current, { rotationY: ry, rotationX: rx, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })

  const mover = (e) => {
    if (reduzido) return
    if (arrasto.current !== null) return inclinar(Math.max(-35, Math.min(35, (e.clientX - arrasto.current) / 6)), 0)
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    inclinar(((e.clientX - r.left) / r.width - 0.5) * 18, -((e.clientY - r.top) / r.height - 0.5) * 12)
  }
  const largar = () => { arrasto.current = null; if (!reduzido) inclinar(0, 0) }

  return (
    <div
      className="relative h-full w-full cursor-grab touch-pan-y select-none [perspective:900px] active:cursor-grabbing"
      onPointerDown={(e) => { if (!e.target.closest('button')) arrasto.current = e.clientX }}
      onPointerMove={mover}
      onPointerUp={largar}
      onPointerLeave={largar}
      onPointerCancel={largar}
    >
      <div ref={plano} className="relative h-full w-full [transform-style:preserve-3d]">
        <img src={RECORTE} alt="Cabra Bravia de perfil, ilustração provisória" draggable="false" className="h-full w-full object-contain drop-shadow-[0_24px_18px_rgb(33_28_24/0.3)]" />
        {CARACTERISTICAS.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onEscolher(c.id)}
            aria-pressed={ativo === c.id}
            aria-label={c.titulo}
            style={{ left: `${c.x}%`, top: `${c.y}%`, translate: '-50% -50%', transform: 'translateZ(40px)' }}
            className={`absolute grid size-8 place-items-center rounded-full border-2 border-tinta text-xs font-bold transition-colors ${ativo === c.id ? 'bg-tinta text-badge' : 'bg-badge/90'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function CabraPalco({ ativo, onEscolher, progresso, onModelo }) {
  const existe = useExisteModelo()
  useEffect(() => {
    onModelo(existe)
  }, [existe, onModelo])
  const recorte = <Recorte ativo={ativo} onEscolher={onEscolher} />

  if (!existe) return recorte
  return (
    <SeFalhar alternativa={recorte}>
      <Suspense fallback={recorte}>
        <CabraModelo progresso={progresso} />
      </Suspense>
    </SeFalhar>
  )
}
