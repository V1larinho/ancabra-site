import Pill from '../ui/Pill.jsx'

const PILARES = [
  { titulo: 'Conservação e Biodiversidade', link: 'PROGRAMA DE CONSERVAÇÃO', to: '/conservacao', texto: 'Manutenção ativa do património genético ancestral. Monitorização de consanguinidade, salvaguarda de linhas genealógicas puras e valorização de espécimes rústicos nas zonas agroecológicas de origem.' },
  { titulo: 'Apoio Técnico', link: 'PADRÃO & LIVRO GENEALÓGICO', to: '/raca-bravia', texto: 'Equipas técnicas de campo realizam a classificação morfológica oficial, controlo de performances reprodutivas, colocação de marcas auriculares e acompanhamento direto das explorações associadas.' },
  { titulo: 'Oferta Formativa', link: 'CATÁLOGO FORMATIVO', to: '/conservacao#formacao', texto: 'Cursos certificados pelo Ministério da Agricultura: sanidade em regime de montanha, bem-estar animal, boas práticas de maneio silvopastoril e estratégias de comercialização de carne com selo de origem.' },
]

export default function Pilares() {
  return (
    <section className="bg-linear-to-b from-sol to-creme py-20" aria-labelledby="pilares">
      <div className="contentor">
        <h2 id="pilares" className="titulo-seccao mb-12 text-center">Pilares de Ação</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {PILARES.map((p) => (
            <article key={p.titulo} className="flex flex-col border-t border-tinta/40 pt-6">
              <h3 className="text-xl font-bold leading-snug">{p.titulo}</h3>
              <p className="mt-3 leading-relaxed">{p.texto}</p>
              <div className="mt-auto pt-6"><Pill to={p.to} variant="texto" icon="diagonal">{p.link}</Pill></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
