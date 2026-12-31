#!/usr/bin/env python3
"""Junta o jogo inteiro (códigos, imagens e letras) em um único arquivo .html.
Uso: python3 montar.py pasta-do-jogo saida.html"""
import base64, json, re, sys, urllib.request
from pathlib import Path
pasta, saida = Path(sys.argv[1]), Path(sys.argv[2])
h = (pasta/'index.html').read_text()
b64 = lambda b, t: f'data:{t};base64,' + base64.b64encode(b).decode()
tipo = lambda p: 'image/png' if p.suffix == '.png' else 'image/jpeg'
def baixa(u):
    r = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'})
    return urllib.request.urlopen(r, timeout=30).read()
letra = lambda css: re.sub(r'url\((https://fonts\.gstatic\.com/[^)]+)\)', lambda m: 'url(' + b64(baixa(m[1]), 'font/woff2') + ')', css)
def folha(m):
    css = baixa(m[1].replace('&amp;', '&')).decode()
    partes = [p for p in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face\s*{.*?})', css, re.S) if p[0] in ('latin', 'latin-ext')]
    assert partes, 'folha de letras em formato inesperado'
    return '<style>' + letra('\n'.join(p[1] for p in partes)) + '</style>'
h = re.sub(r'<link rel="stylesheet" href="(https://fonts\.googleapis[^"]+)">', folha, h)
h = letra(h)
imgs = [p for p in [*pasta.glob('sprites/*.png'), *pasta.glob('*.jpg')]]
arq = {str(p.relative_to(pasta)): b64(p.read_bytes(), tipo(p)) for p in imgs}
icone = b64((pasta/'icone.png').read_bytes(), 'image/png')
h = h.replace('href="icone.png"', f'href="{icone}"')
h = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + (pasta/m[1]).read_text().replace('</script', '<\\/script') + '</script>', h)
h = h.replace('<script>', '<script>window.ARQ=' + json.dumps(arq) + '</script>\n<script>', 1)
saida.write_text(h)
print(saida, round(len(h)/1e6, 2), 'MB')
