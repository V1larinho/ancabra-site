import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Icon from './Icons.jsx'

/** Janela modal sobre <dialog>: foco preso e tecla Esc tratados pelo browser. */
export default function Modal({ aberto, onFechar, titulo, largura = '40rem', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  return (
    <dialog ref={ref} className="modal" style={{ '--largura': largura }} aria-label={titulo} onClose={onFechar} onClick={(e) => e.target === ref.current && onFechar()}>
      {aberto && (
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative p-6 sm:p-8">
          <button type="button" onClick={onFechar} aria-label="Fechar" className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-tinta text-badge">
            <Icon nome="fechar" />
          </button>
          {children}
        </motion.div>
      )}
    </dialog>
  )
}
