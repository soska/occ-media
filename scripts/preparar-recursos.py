"""Regenera public/assets/elementos, public/assets/logos y src/datos/recursos.json desde el branding kit.

Uso:  python3 scripts/preparar-recursos.py ../Distrito-Occidente-Branding-Kit .
Requiere: pip install pillow numpy
"""
import sys, os, json, numpy as np
from PIL import Image
K = sys.argv[1]; OUT = sys.argv[2]
E = K + '/02-Elementos-graficos/'; L = K + '/01-Logos/'
os.makedirs(OUT + '/public/assets/elementos', exist_ok=True); os.makedirs(OUT + '/public/assets/logos', exist_ok=True); os.makedirs(OUT + '/public/assets/fuentes', exist_ok=True)
def hexrgb(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)], float)
def load(path, maxpx):
    im = Image.open(path).convert('RGBA'); im = im.crop(im.getchannel('A').getbbox())
    im.thumbnail((maxpx, maxpx), Image.LANCZOS); return im
def mask(a, name):
    z = np.zeros(a.shape[:2] + (4,), np.uint8); z[..., :3] = 255; z[..., 3] = a.astype(np.uint8)
    Image.fromarray(z).save(name)
def split(path, c1, c2, maxpx, base):
    """split a 2-tone image into two white masks: layer for c1 and c2"""
    im = load(path, maxpx); a = np.asarray(im).astype(float)
    p = a[..., :3]; c1 = hexrgb(c1); c2 = hexrgb(c2); d = c2 - c1
    t = np.clip(((p - c1) @ d) / (d @ d), 0, 1)
    mask(a[..., 3] * (1 - t), base + '-a.png'); mask(a[..., 3] * t, base + '-b.png')
    return im.size
def single(path, maxpx, base):
    im = load(path, maxpx); a = np.asarray(im)
    mask(a[..., 3].astype(float), base + '-a.png'); return im.size
def orig(path, maxpx, base):
    im = load(path, maxpx); im.save(base + '.png'); return im.size

M = 1400
F = '04-formas-y-estrellas/'; P = '01-papel-picado/'; FL = '02-flores-y-plantas/'; A = '03-arcos/'; PT = '05-patrones/'
# id, label, category, file, mode, [colors], secondary
elems = [
 ('estrella8-gruesa','Estrella 8 puntas','estrellas',F+'estrella-8-puntas-cempasuchil.png','single'),
 ('estrella8-delgada','Estrella 8 puntas delgada','estrellas',F+'estrella-8-puntas-cobalto.png','single'),
 ('estrella4-curva','Estrella 4 puntas curva','estrellas',F+'estrella-4-puntas-rosa-mexicano.png','single'),
 ('estrella4-recta','Estrella 4 puntas','estrellas',F+'estrella-4-puntas-rosa.png','single'),
 ('cruz-curva','Cruz curva','formas',F+'cruz-curva-verde-jade.png','single'),
 ('forma-recortada','Forma recortada','formas',F+'forma-recortada-rosa.png','single'),
 ('forma-esquina','Forma esquina','formas',F+'forma-esquina-verde-jade.png','single'),
 ('trapecio','Trapecio','formas',F+'trapecio-rojo-oscuro.png','single'),
 ('flor','Flor','flores',FL+'flor-cobalto.png','split','#2060c0','#f0e0c8','fijo'),
 ('flor-4-petalos','Flor 4 pétalos','flores',FL+'flor-4-petalos-rosa.png','single'),
 ('agave','Agave','flores',FL+'agave-verde-jade.png','single'),
 ('motivo-floral','Motivo floral','flores',FL+'motivo-floral-cobalto.png','single'),
 ('arco','Arco','arcos',A+'arco-verde-jade.png','split','#20c088','#2060c0','paleta'),
 ('cuarto-circulo','Cuarto de círculo','arcos',A+'cuarto-de-circulo-terracota.png','single'),
 ('medio-circulo','Medio círculo','arcos',A+'medio-circulo-rosa-mexicano.png','single'),
 ('piramide','Pirámide','arcos',A+'piramide-rosa.png','single'),
 ('banderin','Banderín','papel',P+'banderin-cobalto.png','single'),
 ('fleco','Papel picado fleco','papel',P+'fleco-cobalto.png','single'),
 ('ondas','Papel picado ondas','papel',P+'ondas-cobalto.png','single'),
]
pats = [
 ('celosia-ornamental','Celosía ornamental',PT+'celosia-ornamental-terracota.png','single'),
 ('celosia','Celosía',PT+'celosia-terracota.png','single'),
 ('rayas','Rayas',PT+'rayas-cempasuchil.png','single'),
 ('zigzag','Zigzag',PT+'zigzag-terracota-cobalto.png','split','#b04808','#2060c0'),
 ('guirnalda','Guirnalda de triángulos',P+'guirnalda-triangulos-grande.png','orig'),
 ('arcos-triple','Arcos',A+'arcos-triple.png','orig'),
]
meta = {'elementos': [], 'patrones': [], 'logos': []}
for e in elems:
    base = OUT + '/public/assets/elementos/' + e[0]
    if e[4] == 'single': w, h = single(E + e[3], M, base); layers = 1
    else: w, h = split(E + e[3], e[5], e[6], M, base); layers = 2
    d = {'id': e[0], 'nombre': e[1], 'grupo': e[2], 'capas': layers, 'w': w, 'h': h}
    if layers == 2: d['secundario'] = e[7]; d['colorFijo'] = e[6]
    meta['elementos'].append(d)
for p in pats:
    base = OUT + '/public/assets/elementos/patron-' + p[0]
    if p[3] == 'single': w, h = single(E + p[2], 1600, base); d = {'capas': 1}
    elif p[3] == 'split': w, h = split(E + p[2], p[4], p[5], 1600, base); d = {'capas': 2}
    else: w, h = orig(E + p[2], 1600, base); d = {'capas': 0}
    d.update({'id': p[0], 'nombre': p[1], 'w': w, 'h': h}); meta['patrones'].append(d)
logos = [
 ('occ-horizontal','OCC. horizontal','03-monograma-horizontal/monograma-occ-horizontal-negativo.png'),
 ('occ-vertical','OCC. vertical','04-monograma-vertical/monograma-occ-vertical-negativo.png'),
 ('occidente','Occidente','01-logo-principal/occidente-horizontal-negativo.png'),
 ('distrito-occidente','Distrito Occidente','02-logo-distrito-occidente/distrito-occidente-horizontal-negativo.png'),
 ('paloma','Paloma','05-paloma-simbolo/paloma-blanco.png'),
]
for l in logos:
    base = OUT + '/public/assets/logos/' + l[0]
    if l[0] == 'paloma': w, h = single(L + l[2], 1200, base); c = 1
    else: w, h = split(L + l[2], '#f8f8f8', '#dcaa42', 1200, base); c = 2
    meta['logos'].append({'id': l[0], 'nombre': l[1], 'capas': c, 'w': w, 'h': h})
with open(OUT + '/src/datos/recursos.json', 'w') as f:
    json.dump(meta, f, ensure_ascii=False, indent=1)
print('Listo:', len(meta['elementos']), 'elementos,', len(meta['patrones']), 'patrones,', len(meta['logos']), 'logos')
