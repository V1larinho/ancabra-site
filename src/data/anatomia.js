// Recorte usado enquanto não existir o modelo 3D. Trocar por '/fotos/cabra-bravia.png' quando houver
// e ajustar os pontos (x/y em % da imagem, proporção 5:4).
export const RECORTE = '/fotos/cabra-bravia.svg'
export const MODELO = '/models/cabra-bravia.glb'

export const CARACTERISTICAS = [
  { id: 'cabeca', tipo: 'Morfologia', titulo: 'Cabeça e Cornos', lado: 'esq', x: 24, y: 17, texto: 'Cabeça triangular e seca; orelhas medianas horizontais. Cornos finos e eretos ou ligeiramente curvados (em sabre, pinheiro ou prisco nos machos).' },
  { id: 'geral', tipo: 'Conformação', titulo: 'Aspeto Geral', lado: 'esq', x: 34, y: 55, texto: 'Estatura pequena a mediana (elipométricos e ortóides), excelente rusticidade e aptidão essencialmente cárnica.' },
  { id: 'tronco', tipo: 'Anatomia', titulo: 'Tronco e Úbere', lado: 'dir', x: 66, y: 68, texto: 'Pescoço comprido e fino, linha dorso-lombar reta, garupa descaída. Úbere pequeno, bem ligado e com tetos pequenos.' },
  { id: 'pelagem', tipo: 'Pelagem', titulo: 'Pelagem e Colorações', lado: 'dir', x: 62, y: 46, texto: 'Pêlo curto (mais comprido nos machos). Cores base: castanho, ruivo, preto, branco e pardo, com tonalidades mais escuras na face e linha dorso-lombar.' },
  { id: 'membros', tipo: 'Locomoção', titulo: 'Membros e Agilidade', lado: 'dir', x: 74, y: 84, texto: 'Membros curtos, finos e com articulações bem salientes. Bons aprumos que garantem agilidade entre fragas e escarpas.' },
]
