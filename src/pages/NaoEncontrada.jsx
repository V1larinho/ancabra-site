import Pill from '../components/ui/Pill.jsx'

export default function NaoEncontrada() {
  return (
    <section className="grid min-h-[80dvh] place-content-center justify-items-center gap-6 bg-linear-to-b from-creme to-laranja-2 px-5 pt-20 text-center">
      <h1 className="titulo-seccao">Esta página não existe</h1>
      <Pill to="/" variant="escura" iconeAntes="voltar">Voltar ao Início</Pill>
    </section>
  )
}
