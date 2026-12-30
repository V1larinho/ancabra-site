import Pill from '../components/ui/Pill.jsx'

// Estado provisório: substituir o conteúdo desta página quando o design final existir.
export default function Livro() {
  return (
    <section className="grid min-h-dvh place-content-center justify-items-center bg-linear-to-b from-creme to-laranja-2 px-5 py-32 text-center">
      <img src="/logos/ancabra-simbolo.svg" alt="" className="h-20 w-auto" width="78" height="80" />
      <h1 className="mt-8 text-[clamp(2.5rem,7vw,4.5rem)] leading-tight">Livro Genealógico</h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed">A secção interativa dedicada ao Livro Genealógico está em construção e ficará disponível em breve.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Pill to="/conservacao#documentos" variant="escura" icon="seta">Ver documento em Conservação</Pill>
        <Pill to="/" variant="linha" iconeAntes="voltar">Voltar ao Início</Pill>
      </div>
    </section>
  )
}
