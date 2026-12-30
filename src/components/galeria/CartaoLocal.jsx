import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useReducedMotion } from '../../hooks/useMediaQuery.js'

/** Cartão com slideshow em crossfade; cada um arranca com um atraso diferente. */
export default function CartaoLocal({ local, indice }) {
  const [atual, setAtual] = useState(0)
  const [pausa, setPausa] = useState(false)
  const reduzido = useReducedMotion()
  const navegar = useNavigate()
  const fotos = local.fotos.slice(0, 4)
  const destino = `/galeria/${local.slug}`

  useEffect(() => {
    if (pausa || reduzido) return
    let intervalo
    const arranque = setTimeout(() => {
      setAtual((a) => (a + 1) % fotos.length)
      intervalo = setInterval(() => setAtual((a) => (a + 1) % fotos.length), 3600)
    }, 1400 + indice * 850)
    return () => { clearTimeout(arranque); clearInterval(intervalo) }
  }, [pausa, reduzido, indice, fotos.length])

  // Guarda a posição do cartão para a página seguinte "crescer" a partir dele.
  const abrir = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    const r = e.currentTarget.getBoundingClientRect()
    navegar(destino, { state: { origem: { top: r.top, left: r.left, right: window.innerWidth - r.right, bottom: window.innerHeight - r.bottom } } })
  }

  return (
    <Link to={destino} onClick={abrir} onPointerEnter={() => setPausa(true)} onPointerLeave={() => setPausa(false)} onFocus={() => setPausa(true)} onBlur={() => setPausa(false)}
      className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-rodape">
      {fotos.map((f, i) => (
        <img key={f.src} src={f.src} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 group-hover:scale-105 ${i === atual ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <span className="absolute inset-0 bg-rodape/35 transition-colors group-hover:bg-rodape/50" />
      <span className="display absolute inset-0 grid place-items-center px-4 text-center text-[clamp(1.6rem,3.5vw,2.75rem)] leading-tight text-white transition-transform duration-500 group-hover:scale-110">
        {local.nome.toLocaleUpperCase('pt-PT')}
      </span>
    </Link>
  )
}
