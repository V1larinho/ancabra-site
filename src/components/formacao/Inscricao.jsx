import { useState } from 'react'
import { CONTACTOS } from '../../data/site.js'
import Pill from '../ui/Pill.jsx'

const campo = 'mt-1 w-full rounded-lg border border-tinta/40 bg-white/70 px-3 py-2.5'

/** Sem servidor: prepara um e-mail para a ANCABRA no programa de correio do visitante. */
export default function Inscricao({ curso }) {
  const [preparado, setPreparado] = useState(false)

  const enviar = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const corpo = `Curso: ${curso.titulo}\nNome: ${d.nome}\nE-mail: ${d.email}\nTelefone: ${d.telefone}\nSituação: ${d.situacao}`
    window.location.href = `mailto:${CONTACTOS.email}?subject=${encodeURIComponent(`Inscrição: ${curso.titulo}`)}&body=${encodeURIComponent(corpo)}`
    setPreparado(true)
  }

  return (
    <form onSubmit={enviar} className="space-y-4">
      <h3 className="pr-10 text-2xl font-semibold leading-snug">Inscrição: {curso.titulo}</h3>
      <label className="block text-sm font-semibold">Nome completo<input name="nome" required autoComplete="name" className={campo} /></label>
      <label className="block text-sm font-semibold">E-mail<input name="email" type="email" required autoComplete="email" className={campo} /></label>
      <label className="block text-sm font-semibold">Telefone<input name="telefone" type="tel" required autoComplete="tel" className={campo} /></label>
      <label className="block text-sm font-semibold">Situação profissional
        <select name="situacao" className={campo}><option>Empregado</option><option>Desempregado</option></select>
      </label>
      <label className="flex gap-3 text-sm"><input type="checkbox" required className="mt-1 size-4" />Autorizo o uso destes dados pela ANCABRA para tratar a minha inscrição.</label>
      <Pill type="submit" variant="escura" icon="seta">Preparar e-mail de inscrição</Pill>
      <p role="status" className="text-sm">{preparado ? `Envie a mensagem que se abriu no seu programa de e-mail. Se nada abriu, escreva para ${CONTACTOS.email}.` : 'A inscrição só fica feita depois de enviar o e-mail.'}</p>
    </form>
  )
}
