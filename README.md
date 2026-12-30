# Site da ANCABRA

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

## O que ainda é provisório

| O quê | Onde colocar | Notas |
|---|---|---|
| Fonte Aniko | `public/fonts/Aniko-Bold.woff2` | Até lá usa Outfit 700. |
| Modelo 3D | `public/models/cabra-bravia.glb` | É detetado sozinho. Exportar sem compressão Draco. Com o modelo, os pontos e as linhas do recorte desaparecem. |
| Recorte da cabra | `public/fotos/` + `RECORTE` em `src/data/anatomia.js` | PNG/WebP transparente 5:4. Ajustar `x`/`y` dos 5 pontos. |
| Foto de abertura | `public/fotos/hero.svg` (ou mudar o caminho em `Hero.jsx`) | |
| Mosaico (10) | `src/data/mosaico.js` | |
| Galerias | `src/data/galerias.js` | Paisagem e fotografias por localidade. |
| Ecótipos | `src/pages/Raca.jsx` | 2 fotografias. |
| PDFs oficiais | `public/docs/livro-genealogico.pdf`, `public/docs/pcmg.pdf` | |
| DGERT, Portugal 2030, UE | `src/pages/Conservacao.jsx` | |
| Redes sociais | `SOCIAIS` em `src/data/site.js` | |
| Cartazes e eventos | `public/cartazes/`, `src/data/eventos.js` | |

Logótipos e serra foram convertidos dos PDFs com `scripts/preparar-assets.py` (voltar a correr repõe os PDFs provisórios).
`scripts/gerar-placeholders.mjs` reescreve as fotografias provisórias.

## Decisões a confirmar

- Festival Maronês: usada a data do cartaz (18 e 19 de Julho).
- Inscrições: abrem um e-mail para geral@ancabra.pt. Para receber sem depender do e-mail do visitante é preciso um serviço de formulários.
- Cursos `PESSOAS-FSE+` contam como "Formações Modulares"; o de inscrições abertas como "Oferta Formativa".
- Faltam textos legais (política de privacidade) antes de publicar.
- O layout segue a descrição; falta compará-lo com os prints do Figma.
