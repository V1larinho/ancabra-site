import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV } from '../../data/site.js'
import Pill from '../ui/Pill.jsx'
import Icon from '../ui/Icons.jsx'

export default function Navbar() {
  const { pathname } = useLocation()
  const [aberto, setAberto] = useState(false)
  const [desceu, setDesceu] = useState(false)

  useEffect(() => {
    setAberto(false)
  }, [pathname])
  useEffect(() => {
    const ver = () => setDesceu(window.scrollY > 24)
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    return () => window.removeEventListener('scroll', ver)
  }, [])

  // No topo das páginas com fotografia a barra leva fundo claro para manter o logótipo legível.
  const sobreFoto = pathname === '/' || pathname.startsWith('/galeria/')

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${desceu || aberto ? 'bg-badge/85 shadow-md shadow-tinta/10 backdrop-blur-md' : sobreFoto ? 'bg-badge/80 backdrop-blur-sm' : ''}`}>
      <nav aria-label="Principal" className="contentor flex items-center justify-between gap-4 py-3">
        <Link to="/" aria-label="ANCABRA, página inicial">
          <img src="/logos/ancabra-horizontal.svg" alt="" className="h-10 w-auto sm:h-12" width="190" height="48" />
        </Link>
        <ul className="hidden items-center gap-2 lg:flex">
          {NAV.map((n) => (
            <li key={n.to}>
              <Pill to={n.to} variant="nav" aria-current={pathname.startsWith(n.to) ? 'page' : undefined} className={pathname.startsWith(n.to) ? '!bg-tinta text-badge' : ''}>
                {n.label}
              </Pill>
            </li>
          ))}
        </ul>
        <button type="button" className="grid size-11 place-items-center rounded-full border border-tinta/40 lg:hidden" aria-expanded={aberto} aria-controls="menu-movel" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto((a) => !a)}>
          <Icon nome={aberto ? 'fechar' : 'menu'} className="size-5" />
        </button>
      </nav>
      <AnimatePresence>
        {aberto && (
          <motion.ul id="menu-movel" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
            {NAV.map((n) => (
              <li key={n.to} className="contentor border-t border-tinta/15">
                <Link to={n.to} className="block py-3.5 font-semibold">{n.label}</Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
