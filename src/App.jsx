import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Inicio from './pages/Inicio.jsx'

const Sobre = lazy(() => import('./pages/Sobre.jsx'))
const Raca = lazy(() => import('./pages/Raca.jsx'))
const Conservacao = lazy(() => import('./pages/Conservacao.jsx'))
const Livro = lazy(() => import('./pages/Livro.jsx'))
const Galeria = lazy(() => import('./pages/Galeria.jsx'))
const GaleriaLocal = lazy(() => import('./pages/GaleriaLocal.jsx'))
const NaoEncontrada = lazy(() => import('./pages/NaoEncontrada.jsx'))

// Volta ao topo (ou à âncora) sempre que a rota muda.
function ScrollAoMudar() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0) // sem devolver nada: em alguns browsers scrollTo devolve uma Promise
      return
    }
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 350)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollAoMudar />
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-tinta focus:px-4 focus:py-2 focus:text-white">
        Saltar para o conteúdo
      </a>
      <Navbar />
      <Suspense fallback={<div className="min-h-dvh bg-creme" />}>
        {/* Só opacidade: um transform aqui estragaria o "pin" do ScrollTrigger. */}
        <motion.main id="conteudo" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/ancabra" element={<Sobre />} />
            <Route path="/raca-bravia" element={<Raca />} />
            <Route path="/conservacao" element={<Conservacao />} />
            <Route path="/livro" element={<Livro />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/galeria/:slug" element={<GaleriaLocal />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Routes>
        </motion.main>
        <Footer />
      </Suspense>
    </MotionConfig>
  )
}
