import { CONTACTOS, SOCIAIS } from '../../data/site.js'
import Icon from '../ui/Icons.jsx'

export default function Footer() {
  return (
    <footer className="sobre-escuro relative z-10 bg-rodape text-badge">
      <div className="contentor flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <img src="/logos/ancabra-simbolo.svg" alt="ANCABRA" className="h-14 w-auto" width="54" height="56" />
          <span className="h-12 w-px bg-badge/30" aria-hidden="true" />
          <ul className="flex gap-2">
            {Object.entries(SOCIAIS).map(([nome, url]) => (
              <li key={nome}>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" aria-label={nome} className="grid size-10 place-items-center rounded-full border border-badge/30 hover:bg-badge/10"><Icon nome={nome} /></a>
                ) : (
                  <span role="img" aria-label={`${nome} (em breve)`} title={`${nome}: em breve`} className="grid size-10 place-items-center rounded-full border border-badge/20 opacity-60"><Icon nome={nome} /></span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <address className="flex flex-col gap-3 text-sm not-italic lg:flex-row lg:gap-8">
          <span className="flex items-center gap-2"><Icon nome="local" />{CONTACTOS.local}</span>
          <a className="flex items-center gap-2 hover:underline" href={`tel:${CONTACTOS.telefone.replace(/\s/g, '')}`}><Icon nome="telefone" />{CONTACTOS.telefone}</a>
          <a className="flex items-center gap-2 hover:underline" href={`mailto:${CONTACTOS.email}`}><Icon nome="email" />{CONTACTOS.email}</a>
        </address>
      </div>
    </footer>
  )
}
