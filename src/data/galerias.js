// A ordem deste array é a ordem do ciclo "PRÓXIMA GALERIA".
const criar = (slug, nome) => ({
  slug,
  nome,
  paisagem: `/fotos/${slug}-paisagem.svg`,
  // Substituir pelas fotografias reais (quantas quiser).
  fotos: Array.from({ length: 8 }, (_, i) => ({
    src: `/fotos/${slug}-${i + 1}.svg`,
    alt: `Cabra Bravia em ${nome}, fotografia ${i + 1}`,
  })),
})

export const GALERIAS = [
  criar('vila-pouca-de-aguiar', 'Vila Pouca de Aguiar'),
  criar('alvadia', 'Alvadia'),
  criar('amarante', 'Amarante'),
  criar('geres', 'Gerês'),
]
