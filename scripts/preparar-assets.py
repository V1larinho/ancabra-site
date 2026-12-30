"""Converte os PDFs vetoriais em SVG, copia os cartazes e cria os PDFs provisórios.

Uso (a partir de ancabra-site/):  python scripts/preparar-assets.py
Requer: pip install pymupdf
"""
import shutil
from pathlib import Path

import pymupdf

SITE = Path(__file__).resolve().parent.parent
ORIGEM = SITE.parent
PUBLIC = SITE / "public"


def svg_recortado(pdf, filtro, destino, margem=2):
    """Exporta para SVG apenas a zona ocupada pelos desenhos que passam no filtro."""
    doc = pymupdf.open(ORIGEM / pdf)
    pagina = doc[0]
    caixa = pymupdf.Rect()
    for d in pagina.get_drawings():
        if filtro(d["rect"]):
            caixa |= d["rect"]
    caixa = (caixa + (-margem, -margem, margem, margem)) & pagina.rect
    pagina.set_cropbox(caixa)
    (PUBLIC / destino).write_text(pagina.get_svg_image(text_as_path=True), encoding="utf-8")
    print(destino, round(caixa.width, 1), "x", round(caixa.height, 1))


svg_recortado("ANCABRA_logos.pdf", lambda r: r.y0 < 290, "logos/ancabra-horizontal.svg")
svg_recortado("ANCABRA_logos.pdf", lambda r: r.y0 >= 300, "logos/ancabra-simbolo.svg")
svg_recortado("montanha.pdf", lambda r: True, "logos/serra.svg", margem=0)

CARTAZES = {
    "20260905_Encontro_Naso_2026_MirandaDouro.jpg.jpeg": "encontro-iberico.jpg",
    "20260718_ansiaes_cartaz.jpeg": "festival-marones.jpg",
    "20260307_braga_1.jpg.jpeg": "simposio-braga.jpg",
    "20250428_pastoreio_extensivo.jpg.jpeg": "debate-jales.jpg",
    "20250817_XVIII-CNCB_cartaz.jpeg": "concurso-cabra-bravia.jpg",
}
for origem, nome in CARTAZES.items():
    shutil.copyfile(ORIGEM / origem, PUBLIC / "cartazes" / nome)

# PDFs provisórios: substituir pelos documentos oficiais com o mesmo nome.
DOCUMENTOS = {
    "livro-genealogico.pdf": "Livro Genealógico da Raça Caprina Bravia",
    "pcmg.pdf": "Programa de Conservação e Melhoramento Genético da Raça Caprina Bravia",
}
for nome, titulo in DOCUMENTOS.items():
    doc = pymupdf.open()
    pagina = doc.new_page()
    pagina.insert_textbox(
        pymupdf.Rect(60, 120, 535, 500),
        f"DOCUMENTO PROVISÓRIO\n\n{titulo}\n\nO documento oficial ainda não foi carregado no site.\n"
        "Contacto: geral@ancabra.pt",
        fontsize=14,
    )
    doc.save(PUBLIC / "docs" / nome)
