import { useGsap } from '../../hooks/useGsap.js'
import Pill from '../ui/Pill.jsx'

const TITULO = 'A CABRA PUXA SEMPRE PARA O MONTE'

export default function Hero() {
  const ref = useGsap((el, gsap) => {
    gsap.from('.hero-palavra', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.09, delay: 0.15 })
    gsap.to('.hero-fundo', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
  })

  return (
    <section ref={ref} className="relative">
      <div className="relative flex h-[92svh] min-h-[34rem] items-center justify-center overflow-hidden bg-rodape">
        {/* FOTO HERO: substituir /fotos/hero.svg */}
        <img src="/fotos/hero.svg" alt="Cabra Bravia numa paisagem de montanha" className="hero-fundo absolute inset-0 h-full w-full object-cover object-[18%_center] md:object-center" fetchPriority="high" />
        <div className="absolute inset-0 bg-radial from-rodape/65 to-rodape/15" />
        <h1 className="contentor relative max-w-6xl text-balance text-center text-[clamp(2.6rem,8vw,6.5rem)] leading-[1.08] text-white">
          <span className="sr-only">{TITULO}</span>
          <span aria-hidden="true">
            {TITULO.split(' ').map((p, i) => (
              <span key={i}>
                <span className="inline-block overflow-hidden pb-[0.08em] align-top"><span className="hero-palavra inline-block">{p}</span></span>{' '}
              </span>
            ))}
          </span>
        </h1>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 justify-center">
        <Pill to="/raca-bravia" variant="cta" icon="seta">CONHECER A RAÇA</Pill>
      </div>
    </section>
  )
}
