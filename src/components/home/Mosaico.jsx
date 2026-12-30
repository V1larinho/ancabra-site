import { MOSAICO } from '../../data/mosaico.js'
import { useGsap } from '../../hooks/useGsap.js'

function Foto({ f, className }) {
  return (
    <figure className={`m-0 overflow-hidden rounded-md bg-ambar ${className}`}>
      <img src={f.src} alt={f.alt} loading="lazy" className={`mosaico-img h-full w-full object-cover ${f.pb ? 'grayscale' : ''}`} />
    </figure>
  )
}

export default function Mosaico() {
  const ref = useGsap((el, gsap) => {
    const scroll = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
    // Cada camada move-se a uma velocidade diferente (profundidade).
    gsap.utils.toArray('.camada').forEach((c) => {
      const v = Number(c.dataset.v)
      gsap.fromTo(c, { y: v }, { y: -v, ease: 'none', scrollTrigger: scroll })
    })
    gsap.utils.toArray('.mosaico-img').forEach((img) => {
      gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'center center', scrub: true } })
    })
  })

  return (
    <section ref={ref} aria-label="Pastorícia em imagens" className="overflow-hidden bg-linear-to-b from-creme to-ambar py-24">
      <div className="contentor grid grid-cols-2 items-start gap-3 md:grid-cols-4">
        <div className="camada flex flex-col gap-3" data-v="40">
          {MOSAICO.colunaA.map((f, i) => <Foto key={f.src} f={f} className={['aspect-[4/5]', 'aspect-square', 'aspect-[6/7]'][i]} />)}
        </div>
        <div className="camada flex flex-col gap-3 md:pt-16" data-v="80">
          {MOSAICO.colunaB.map((f, i) => <Foto key={f.src} f={f} className={['aspect-[3/2]', 'aspect-[4/5]', 'aspect-[4/5]'][i]} />)}
        </div>
        <div className="camada col-span-2 grid grid-cols-2 gap-3" data-v="20">
          <Foto f={MOSAICO.topo} className="col-span-2 aspect-[2/1]" />
          <Foto f={MOSAICO.meio} className="col-span-2 aspect-[2/1]" />
          {MOSAICO.base.map((f) => <Foto key={f.src} f={f} className="aspect-[6/7]" />)}
        </div>
      </div>
    </section>
  )
}
