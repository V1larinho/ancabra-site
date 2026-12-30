import { useGsap } from '../../hooks/useGsap.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'

const HORIZONTAL = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/**
 * Cena de abertura: paisagem + faixa de fotografias + nome.
 * Desktop: a secção fica presa e o scroll vertical move a faixa.
 * Mobile/toque/movimento reduzido: scroll horizontal nativo com snap.
 */
export default function Faixa({ local }) {
  const preso = useMediaQuery(HORIZONTAL)
  const ref = useGsap((el, gsap) => {
    const janela = el.querySelector('.janela')
    const pista = el.querySelector('.pista')
    const distancia = () => Math.max(0, pista.scrollWidth - janela.clientWidth)
    gsap.to(pista, { x: () => -distancia(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${distancia()}`, pin: true, scrub: true, invalidateOnRefresh: true } })
  }, [local.slug], HORIZONTAL)

  return (
    <div ref={ref}>
      <section className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-rodape">
        <img src={local.paisagem} alt={`Paisagem serrana de ${local.nome}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-rodape/80 via-rodape/10 to-transparent" />
        <div className={`janela sem-barra relative ${preso ? 'overflow-hidden' : 'snap-x snap-mandatory overflow-x-auto'}`} tabIndex={preso ? -1 : 0} aria-label={`Fotografias de ${local.nome}`} role="region">
          <ul className="pista flex w-max gap-4 px-5 pb-3 lg:px-10">
            {local.fotos.map((f) => (
              <li key={f.src} className="snap-center">
                <img src={f.src} alt={f.alt} className="aspect-[3/2] h-[34svh] max-w-[80vw] rounded-md object-cover shadow-2xl" />
              </li>
            ))}
          </ul>
        </div>
        <h1 className="relative px-5 pb-8 pt-4 text-center text-[clamp(2rem,7vw,5.5rem)] leading-none text-white">{local.nome.toLocaleUpperCase('pt-PT')}</h1>
      </section>
    </div>
  )
}
