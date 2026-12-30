import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DOCUMENTOS, FORMACOES, TABS } from '../data/formacoes.js'
import Modal from '../components/ui/Modal.jsx'
import Pill from '../components/ui/Pill.jsx'
import Icon from '../components/ui/Icons.jsx'
import Inscricao from '../components/formacao/Inscricao.jsx'

const normalizar = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function Conservacao() {
  const [pesquisa, setPesquisa] = useState('')
  const [tab, setTab] = useState('todas')
  const [modal, setModal] = useState(null) // { tipo: 'programa' | 'inscricao', curso }

  const termo = normalizar(pesquisa.trim())
  const cursos = FORMACOES.filter((c) => (tab === 'todas' || c.categoria === tab) && normalizar(`${c.titulo} ${c.tag} ${c.regime} ${c.publico}`).includes(termo))

  return (
    <div className="bg-linear-to-b from-sol to-laranja-2">
      <section id="formacao" className="contentor scroll-mt-24 pb-20 pt-32" aria-labelledby="titulo-formacao">
        <p className="text-sm font-semibold">PATRIMÓNIO AUTÓCTONE | CAPRINOS</p>
        <h1 id="titulo-formacao" className="titulo-seccao mt-2">FORMAÇÃO PROFISSIONAL</h1>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full max-w-sm">
            <span className="sr-only">Pesquisar formação</span>
            <Icon nome="lupa" className="absolute left-4 top-1/2 size-4 -translate-y-1/2" />
            <input type="search" value={pesquisa} onChange={(e) => setPesquisa(e.target.value)} placeholder="Pesquisar formação..." className="w-full rounded-full border border-tinta/40 bg-badge/70 py-3 pl-11 pr-4 placeholder:text-tinta/70" />
          </label>
          <div className="flex flex-wrap gap-x-6" role="group" aria-label="Filtrar por tipo">
            {TABS.map((t) => (
              <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className="relative py-2 text-sm font-semibold">
                {t.label}
                {tab === t.id && <motion.span layoutId="sublinhado" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-tinta" />}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {cursos.map((c) => (
              <motion.li layout key={c.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="flex flex-col rounded-2xl bg-badge p-6">
                <p className="w-max rounded-full border border-tinta/40 px-3 py-1 text-xs font-semibold">{c.tag}</p>
                <h2 className="mt-5 !font-sans text-[1.6rem] !font-semibold leading-9 lg:text-3xl">{c.titulo}</h2>
                <ul className="mt-4 flex flex-wrap gap-x-4 text-sm"><li>{c.horas}</li><li>{c.regime}</li><li>{c.publico}</li></ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-8">
                  <Pill variant="escura" icon="diagonal" onClick={() => setModal({ tipo: 'inscricao', curso: c })}>INSCREVER-ME</Pill>
                  <Pill variant="texto" icon="diagonal" onClick={() => setModal({ tipo: 'programa', curso: c })}>VER PROGRAMA</Pill>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p role="status" className="mt-6 font-semibold">{cursos.length === 0 && 'Nenhuma formação corresponde à pesquisa. Experimente outra palavra ou escolha "Todas".'}</p>
      </section>

      <section id="documentos" className="contentor pb-24" aria-labelledby="titulo-documentos">
        <h2 id="titulo-documentos" className="titulo-seccao mb-6">CONSERVAÇÃO DA RAÇA</h2>
        <ul className="border-t border-tinta/50">
          {DOCUMENTOS.map((d) => (
            <li key={d.ficheiro} className="flex flex-col gap-3 border-b border-tinta/50 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-lg font-semibold">{d.titulo}</span>
              <Pill href={d.ficheiro} download variant="linha" icon="baixo" className="self-start">PDF</Pill>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ambar-2 py-12" aria-label="Apoios institucionais">
        <div className="contentor text-center">
          {/* LOGÓTIPOS: substituir cada caixa por <img src="/logos/..."> */}
          <ul className="flex flex-wrap justify-center gap-4">
            {['DGERT', 'PORTUGAL 2030', 'UNIÃO EUROPEIA'].map((n) => <li key={n} className="grid h-20 w-52 place-items-center rounded-lg border border-dashed border-tinta/60 font-bold">{n}</li>)}
          </ul>
          <p className="mt-4 text-sm italic">Espaço reservado aos logótipos oficiais</p>
        </div>
      </section>

      <Modal aberto={!!modal} onFechar={() => setModal(null)} titulo={modal?.curso.titulo}>
        {modal?.tipo === 'inscricao' && <Inscricao curso={modal.curso} />}
        {modal?.tipo === 'programa' && (
          <div className="space-y-4">
            <h3 className="pr-10 text-2xl font-semibold leading-snug">{modal.curso.titulo}</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="font-bold">Duração</dt><dd>{modal.curso.horas}</dd>
              <dt className="font-bold">Regime</dt><dd>{modal.curso.regime}</dd>
              <dt className="font-bold">Destinatários</dt><dd>{modal.curso.publico}</dd>
              <dt className="font-bold">Enquadramento</dt><dd>{modal.curso.tag}</dd>
            </dl>
            <p>O programa detalhado ainda não está disponível. Contacte geral@ancabra.pt para o receber.</p>
            <Pill variant="escura" icon="seta" onClick={() => setModal({ tipo: 'inscricao', curso: modal.curso })}>INSCREVER-ME</Pill>
          </div>
        )}
      </Modal>
    </div>
  )
}
