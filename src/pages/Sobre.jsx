import { MARCOS } from '../data/timeline.js'
import { ORGAOS } from '../data/orgaos.js'
import { useGsap } from '../hooks/useGsap.js'

// Coordenadas do desenho: viewBox 1000 x 390. A serra ocupa os 284 de cima.
const ALTURA_SERRA = 283.6
const TOPO_TEXTO = 370

function Linha() {
  const ref = useGsap((el, gsap) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 75%', scrub: true } })
    tl.fromTo('.serra', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 2, ease: 'none' })
    MARCOS.forEach((_, i) => {
      tl.fromTo(`.seta-${i} path`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5 }, 0.9 + i * 0.5)
      tl.fromTo(`.seta-${i} circle`, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.9 + i * 0.5)
      tl.fromTo(`.marco-${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5 }, 1.2 + i * 0.5)
    })
  }, [], '(min-width: 1024px) and (prefers-reduced-motion: no-preference)')

  return (
    <div ref={ref}>
      <div className="relative hidden lg:block" aria-hidden="true">
        <svg viewBox={`0 0 1000 ${TOPO_TEXTO}`} className="block w-full overflow-visible">
          <image className="serra" href="/logos/serra.svg" x="0" y="0" width="1000" height={ALTURA_SERRA} />
          {MARCOS.map((m, i) => {
            const x = m.x * 1000, y = m.y * ALTURA_SERRA + 12, fim = 100 + i * 200
            return (
              <g key={m.ano} className={`seta-${i}`} stroke="#211c18" strokeWidth="1.2" fill="none">
                <circle cx={x} cy={y} r="4" fill="#211c18" />
                <path pathLength="1" strokeDasharray="1" d={`M${x} ${y} C${x} ${y + 90} ${fim} ${TOPO_TEXTO - 100} ${fim} ${TOPO_TEXTO - 6} m-5 -9 l5 9 l5 -9`} />
              </g>
            )
          })}
        </svg>
      </div>
      <img src="/logos/serra.svg" alt="" className="w-full lg:hidden" />
      <ol className="mt-4 grid gap-0 lg:mt-2 lg:grid-cols-5">
        {MARCOS.map((m, i) => (
          <li key={m.ano} className={`marco-${i} border-tinta/30 px-3 py-5 max-lg:border-t lg:text-center`}>
            <p className="display text-3xl">{m.ano}</p>
            <h3 className="mt-1 font-bold leading-snug">{m.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed">{m.texto}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Sobre() {
  return (
    <div className="bg-linear-to-b from-laranja via-sol to-creme pb-24 pt-32">
      <section className="contentor" aria-labelledby="historia">
        <h1 id="historia" className="titulo-seccao mb-14 text-center">Sobre a ANCABRA</h1>
        <Linha />
      </section>

      <section className="contentor py-24 text-center" aria-labelledby="secretario">
        <p className="text-sm font-semibold">Secretário Técnico</p>
        <h2 id="secretario" className="mx-auto mt-3 max-w-3xl text-[clamp(2rem,5vw,3.5rem)] leading-tight">Eng.º Zootécnico Hugo Rio Costa</h2>
        <p className="mt-3 italic">Gestão do Registo Zootécnico da Raça Caprina Bravia</p>
      </section>

      <section className="contentor" aria-labelledby="orgaos">
        <h2 id="orgaos" className="titulo-seccao mb-10 text-center">Órgãos Sociais</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {ORGAOS.map((o) => (
            <div key={o.nome}>
              <h3 className="border-b-2 border-tinta pb-3 text-xl font-bold">{o.nome}</h3>
              <ul>
                {o.membros.map(([cargo, nome]) => (
                  <li key={nome} className="border-b border-tinta/20 py-4">
                    <span className="inline-block rounded-full bg-badge px-3 py-1 text-xs font-semibold">{cargo}</span>
                    <span className="mt-2 block font-semibold">{nome}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
