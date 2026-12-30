// Substituir `src` pelas fotografias finais. `alt` descreve o que a fotografia deve mostrar.
const f = (n, alt, pb = false) => ({ src: `/fotos/mosaico-${String(n).padStart(2, '0')}.svg`, alt, pb })

export const MOSAICO = {
  colunaA: [f(1, 'Retrato a preto e branco de um pastor de boné', true), f(2, 'Cabras com cornos atrás de uma cerca'), f(3, 'Cabrito castanho ao colo')],
  colunaB: [f(4, 'Cabra no estábulo em contraluz'), f(5, 'Cabrito de frente na erva'), f(6, 'Bode com grandes cornos, a preto e branco', true)],
  topo: f(7, 'Rebanho castanho num prado verde'),
  meio: f(8, 'Fotografia histórica de um pastor com o rebanho numa encosta pedregosa', true),
  base: [f(9, 'Homem de boné verde no estábulo'), f(10, 'Homem de boné azul a segurar um cabrito')],
}
