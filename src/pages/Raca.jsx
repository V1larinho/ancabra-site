import { useGsap } from '../hooks/useGsap.js'
import Anatomia from '../components/raca/Anatomia.jsx'

const ECOTIPOS = [
  { nome: 'Ecótipo Alvão', texto: 'Serras do Marão-Alvão. Animais maiores, mais compridos e mais pesados, com pelagem predominantemente castanha ou ruiva.', foto: '/fotos/vila-pouca-de-aguiar-2.svg' },
  { nome: 'Ecótipo Gerês', texto: 'Serras da Peneda-Gerês. Animais de porte mais reduzido, com pelagem predominantemente preta, castanha escura ou bicolor.', foto: '/fotos/geres-3.svg' },
]
const APTIDOES = [
  ['Cabrito Bravio', 'Produção de excelência na vertente carne.'],
  ['Cabras Sapadoras', 'Controlo natural do coberto vegetal e prevenção de incêndios.'],
  ['Sustentabilidade', 'Produção de fertilizante orgânico e matéria-prima artesanal.'],
  ['Património Serrano', 'Símbolo vivo da pecuária de montanha no Norte de Portugal.'],
]

function Ecotipos() {
  // Split screen: as duas colunas deslocam-se em sentidos opostos.
  const ref = useGsap((el, gsap) => {
    gsap.utils.toArray('.coluna').forEach((col, i) => {
      gsap.fromTo(col, { y: i ? -50 : 50 }, { y: i ? 50 : -50, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, [], '(min-width: 768px) and (prefers-reduced-motion: no-preference)')

  return (
    <section ref={ref} className="contentor py-24" aria-labelledby="ecotipos">
      <h2 id="ecotipos" className="titulo-seccao mb-20 text-center">Os Dois Ecótipos: Alvão e Gerês</h2>
      <div className="grid gap-10 md:grid-cols-2">
        {ECOTIPOS.map((e) => (
          <article key={e.nome} className="coluna">
            <img src={e.foto} alt={`Paisagem com cabras, ${e.nome}`} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
            <h3 className="display mt-5 text-3xl">{e.nome}</h3>
            <p className="mt-2 max-w-prose leading-relaxed">{e.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Raca() {
  return (
    <div className="bg-linear-to-b from-creme via-sol to-laranja">
      <header className="contentor pt-32 text-center">
        <p className="inline-block rounded-full bg-badge px-4 py-1.5 text-sm font-semibold">Raça Autóctone Portuguesa • Em Risco de Extinção</p>
        <h1 className="mt-5 text-[clamp(2.5rem,7vw,5rem)] leading-tight">Raça Caprina Bravia</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed">Rústica, assertiva e valente. Criada em regime extensivo de montanha nas serras do Marão-Alvão e Peneda-Gerês, conta atualmente com cerca de 12.000 animais registados no Livro Genealógico.</p>
      </header>
      <Anatomia />
      <Ecotipos />
      <section className="bg-laranja py-20" aria-labelledby="aptidao">
        <div className="contentor">
          <h2 id="aptidao" className="titulo-seccao mb-10 text-center">Aptidão e Valorização</h2>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {APTIDOES.map(([nome, texto]) => (
              <li key={nome} className="border-t border-tinta/50 pt-5">
                <h3 className="text-xl font-bold">{nome}</h3>
                <p className="mt-2 leading-relaxed">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
