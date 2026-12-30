const base = { horas: '50h', regime: 'Presencial', publico: 'Empregados e Desempregados' }

export const TABS = [
  { id: 'todas', label: 'Todas' },
  { id: 'oferta', label: 'Oferta Formativa' },
  { id: 'modular', label: 'Formações Modulares 2024–2027' },
]

export const FORMACOES = [
  { ...base, id: 'maneio', tag: 'PESSOAS-FSE+ 2024–2027', categoria: 'modular', titulo: 'Maneio e Bem-Estar Animal — Raça Bravia' },
  { ...base, id: 'gestao', tag: 'INSCRIÇÕES ABERTAS', categoria: 'oferta', titulo: 'Gestão Agrícola e Sustentabilidade' },
  { ...base, id: 'seguranca', tag: 'PESSOAS-FSE+ 2024–2027', categoria: 'modular', titulo: 'Segurança e Higiene no Trabalho Agrícola' },
]

export const DOCUMENTOS = [
  { titulo: 'Livro Genealógico da Raça Caprina Bravia', ficheiro: '/docs/livro-genealogico.pdf' },
  { titulo: 'PCMG - Programa de Conservação e Melhoramento Genético da Raça Caprina Bravia', ficheiro: '/docs/pcmg.pdf' },
]
