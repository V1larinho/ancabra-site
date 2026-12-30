import { useState } from 'react'
import { motion } from 'framer-motion'
import { EVENTOS } from '../../data/eventos.js'
import Modal from '../ui/Modal.jsx'

const jaPassou = (e) => new Date(`${e.fim}T23:59:59`) < new Date()

export default function Eventos() {
  const [ativo, setAtivo] = useState(null)

  return (
    <section className="bg-linear-to-b from-laranja to-sol py-20" aria-labelledby="eventos">
      <div className="contentor">
        <h2 id="eventos" className="titulo-seccao mb-10 text-center text-ferrugem [text-shadow:0_1px_0_#f6cf8c]">EVENTOS</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EVENTOS.map((e) => (
            <li key={e.id}>
              <motion.button type="button" whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} onClick={() => setAtivo(e)} className="group block w-full text-left">
                <span className="relative block aspect-[5/7] overflow-hidden rounded-xl bg-badge shadow-lg shadow-tinta/20 transition-shadow group-hover:shadow-2xl">
                  <img src={e.cartaz} alt={`Cartaz: ${e.titulo}`} loading="lazy" className="h-full w-full object-contain" />
                  {jaPassou(e) && <span className="absolute left-3 top-3 rounded-full bg-tinta px-3 py-1 text-xs font-semibold text-badge">Realizado</span>}
                </span>
                <span className="mt-4 block font-semibold leading-snug">{e.titulo}</span>
                <span className="mt-1 block text-sm">{e.data}</span>
              </motion.button>
            </li>
          ))}
        </ul>
      </div>
      <Modal aberto={!!ativo} onFechar={() => setAtivo(null)} titulo={ativo?.titulo} largura="62rem">
        {ativo && (
          <div className="grid gap-6 md:grid-cols-2">
            <img src={ativo.cartaz} alt={`Cartaz: ${ativo.titulo}`} className="max-h-[70dvh] w-full rounded-lg object-contain" />
            <div className="space-y-3 md:pt-8">
              <h3 className="display text-2xl leading-tight">{ativo.titulo}</h3>
              <p className="font-semibold">{ativo.data}</p>
              <p>{ativo.local}</p>
              <p className="leading-relaxed">{ativo.texto}</p>
              <ul className="space-y-1 border-t border-tinta/20 pt-3 text-sm">{ativo.detalhes.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
