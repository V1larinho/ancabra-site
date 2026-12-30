import { useLocation, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GALERIAS } from '../data/galerias.js'
import { useReducedMotion } from '../hooks/useMediaQuery.js'
import Faixa from '../components/galeria/Faixa.jsx'
import Spreads from '../components/galeria/Spreads.jsx'
import Proxima from '../components/galeria/Proxima.jsx'
import Pill from '../components/ui/Pill.jsx'
import NaoEncontrada from './NaoEncontrada.jsx'

export default function GaleriaLocal() {
  const { slug } = useParams()
  const { state } = useLocation()
  const reduzido = useReducedMotion()
  const i = GALERIAS.findIndex((g) => g.slug === slug)
  if (i < 0) return <NaoEncontrada />
  const local = GALERIAS[i]
  const o = state?.origem

  return (
    <div className="bg-creme-2">
      {/* Revela a página a partir do cartão clicado. O clip-path é retirado no fim para não afetar o pin. */}
      <motion.div
        key={`cena-${slug}`}
        initial={reduzido ? false : { clipPath: o ? `inset(${o.top}px ${o.right}px ${o.bottom}px ${o.left}px round 12px)` : 'inset(100% 0px 0px 0px round 0px)' }}
        animate={{ clipPath: 'inset(0px 0px 0px 0px round 0px)', transitionEnd: { clipPath: 'none' } }}
        transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
      >
        <Faixa local={local} />
      </motion.div>
      <div className="contentor pt-10"><Pill to="/galeria" variant="linha" iconeAntes="voltar">Voltar à Galeria</Pill></div>
      <Spreads key={`pares-${slug}`} fotos={local.fotos} />
      <Proxima local={GALERIAS[(i + 1) % GALERIAS.length]} />
    </div>
  )
}
