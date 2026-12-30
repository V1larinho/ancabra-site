const P = {
  seta: 'M4 12h15M13 6l6 6-6 6',
  diagonal: 'M7 17L17 7M8 7h9v9',
  voltar: 'M9 14L4 9l5-5M4 9h10a6 6 0 016 6v5',
  baixo: 'M12 4v15M6 13l6 6 6-6',
  estrela: 'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4',
  lupa: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',
  fechar: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  local: 'M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.800-7 11-7 11zM12 12.5a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',
  telefone: 'M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z',
  email: 'M4 6h16v12H4zM4 7l8 6 8-6',
  Facebook: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  Instagram: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.500v.01',
  YouTube: 'M3 8a3 3 0 013-3h12a3 3 0 013 3v8a3 3 0 01-3 3H6a3 3 0 01-3-3zM10 9l5 3-5 3z',
}

export default function Icon({ nome, className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={P[nome]} />
    </svg>
  )
}
