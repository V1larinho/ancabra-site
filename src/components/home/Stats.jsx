import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMediaQuery.js'

const STATS = [
  { valor: 30, sufixo: '+', titulo: 'ANOS DE GESTÃO TÉCNICA', texto: 'Dedicação contínua à conservação e melhoramento genético oficial.' },
  { valor: 12000, sufixo: '+', titulo: 'INSCRITOS NO LIVRO', texto: 'Registos zootécnicos certificados pela DGAV e padrões da raça.' },
  { valor: 120, sufixo: '+', titulo: 'CRIADORES ASSOCIADOS', texto: 'Pastores e produtores que mantêm viva a pastorícia extensiva.' },
  { valor: 12, sufixo: ' Serras', titulo: 'TERRITÓRIOS DE MONTANHA', texto: 'Do Parque Nacional da Peneda-Gerês até às encostas do Marão.' },
]
const formatar = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

function Numero({ valor, sufixo, ativo }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!ativo) return
    let quadro
    const inicio = performance.now()
    const passo = (agora) => {
      const t = Math.min((agora - inicio) / 1600, 1)
      setN(Math.round(valor * (1 - (1 - t) ** 3)))
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [ativo, valor])

  return (
    <p className="display text-4xl tabular-nums lg:text-5xl">
      <span className="sr-only">{formatar(valor) + sufixo}</span>
      <span aria-hidden="true">{formatar(n) + sufixo}</span>
    </p>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)
  const reduzido = useReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisivel(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} aria-label="A raça em números" className="bg-laranja pb-14 pt-20">
      <ul className="contentor grid sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <li key={s.titulo} className="border-tinta/30 px-6 py-6 text-center max-sm:border-t max-sm:first:border-t-0 sm:border-l sm:max-lg:odd:border-l-0 lg:first:border-l-0">
            {reduzido ? <p className="display text-4xl lg:text-5xl">{formatar(s.valor) + s.sufixo}</p> : <Numero {...s} ativo={visivel} />}
            <h3 className="mt-2 text-sm font-bold">{s.titulo}</h3>
            <p className="mx-auto mt-2 max-w-[26ch] text-sm leading-relaxed">{s.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
