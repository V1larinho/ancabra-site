import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const dois = (n) => String(n).padStart(2, '0')

/** Fotografias em pares, lado a lado, com contador editorial. */
export default function Spreads({ fotos }) {
  const pares = []
  for (let i = 0; i < fotos.length; i += 2) pares.push(fotos.slice(i, i + 2))
  const [atual, setAtual] = useState(0)
  const itens = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAtual(Number(e.target.dataset.i))), { rootMargin: '-50% 0px -50% 0px' })
    itens.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [fotos])

  return (
    <div className="relative">
      <div className="contentor flex flex-col gap-24 py-24">
        {pares.map((par, i) => (
          <div key={par[0].src} data-i={i} ref={(el) => (itens.current[i] = el)} className={`grid items-end gap-4 md:gap-8 ${i % 2 ? 'md:grid-cols-[2fr_3fr]' : 'md:grid-cols-[3fr_2fr]'}`}>
            {par.map((f, j) => (
              <motion.img key={f.src} src={f.src} alt={f.alt} loading="lazy" initial={{ clipPath: 'inset(12% 0 0 0)', opacity: 0 }} whileInView={{ clipPath: 'inset(0% 0 0 0)', opacity: 1 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.8, delay: j * 0.12 }}
                className={`w-full rounded-md object-cover ${(i + j) % 2 ? 'aspect-[4/5]' : 'aspect-[3/2]'}`} />
            ))}
          </div>
        ))}
      </div>
      <p className="pointer-events-none sticky bottom-4 ml-auto mr-4 w-max rounded-full bg-tinta px-4 py-2 text-sm font-semibold tabular-nums text-badge" aria-hidden="true">
        {dois(atual + 1)} / {dois(pares.length)}
      </p>
    </div>
  )
}
