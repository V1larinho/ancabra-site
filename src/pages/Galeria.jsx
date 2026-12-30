import { GALERIAS } from '../data/galerias.js'
import CartaoLocal from '../components/galeria/CartaoLocal.jsx'

export default function Galeria() {
  return (
    <section className="min-h-dvh bg-creme-2 pb-24 pt-32">
      <div className="contentor max-w-6xl">
        <h1 className="titulo-seccao mb-10 text-center">Raça Caprina Bravia</h1>
        <div className="grid gap-5 md:grid-cols-2">
          {GALERIAS.map((g, i) => <CartaoLocal key={g.slug} local={g} indice={i} />)}
        </div>
      </div>
    </section>
  )
}
