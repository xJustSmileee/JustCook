"""Baut JustCook.html (Test), docs/ (Web-App), die Android-Seite und die unterschriebene Update-Datei."""
import base64, hashlib, io, json, os, re, subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from PIL import Image, ImageFilter

S = Path(__file__).resolve().parent
R = S.parent
lies = lambda n: (S / n).read_text('utf-8')

def webp(im, groesse, q=82):
    b = io.BytesIO(); im.resize(groesse, Image.LANCZOS).save(b, 'WEBP', quality=q)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

# bilder/a-<design>.* = Szene, ic-<design>.* = Symbole (3x2), g-<gericht>.* und r-<rezept>.* = Essen
img = {}
for f in sorted((S / 'bilder').glob('*.*')):
    im = Image.open(f)
    if f.stem.startswith('a-'): img[f.stem] = webp(im.convert('RGB'), (800, round(im.height * 800 / im.width)), 80)
    elif f.stem.startswith('ic-'): img[f.stem] = webp(im.convert('RGBA'), (432, 288), 86)
    elif f.stem[:2] in ('g-', 'r-'): img[f.stem] = webp(im.convert('RGB'), (400, 400), 80)

js = '"use strict";\nconst IMG=' + json.dumps(img) + ';\n' + lies('daten.js') + '\n' + lies('lesen.js') + '\n' + lies('app.js')
assert '</script' not in js
h = lies('index.html').replace('/*CSS*/', lies('style.css')).replace('/*JS*/', js)
version = re.search('app-version" content="([^"]+)', h)[1]
app = h.replace('<!--KOPF-->\n', '')
def schreib(p, t): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(t, 'utf-8', newline='\n')
schreib(R / 'JustCook.html', app)
schreib(R / 'projekt/app/src/main/assets/index.html', app)

# Texterkennung (Tesseract) als einfache Skripte: So lädt sie im Browser und in der Android-App gleich
O = S / 'ocr'
kern = lies('ocr/tesseract-core-simd-lstm.wasm.js') + '\n;self.TesseractCore=self.TesseractCore||TesseractCore;\n' + lies('ocr/worker.min.js')
ocr = {'leser.js': lies('ocr/tesseract.min.js'), 'kern.js': 'window.OCR_KERN=' + json.dumps(kern) + ';', 'deutsch.js': 'window.OCR_DEUTSCH="' + base64.b64encode((O / 'deu.traineddata.gz').read_bytes()).decode() + '";', 'LIZENZEN.txt': lies('ocr/LIZENZEN.txt')}
for n, t in ocr.items(): schreib(R / 'docs/ocr' / n, t); schreib(R / 'projekt/app/src/main/assets/ocr' / n, t)
ocrhs = hashlib.sha256(''.join(ocr.values()).encode()).hexdigest()[:12]

# Web-App
D = R / 'docs'; D.mkdir(exist_ok=True)
logo = Image.open(S / 'logo.png').convert('RGB')
for g in (180, 512): logo.resize((g, g), Image.LANCZOS).save(D / f'icon-{g}.png')
kopf = '<meta name="robots" content="noindex">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black">\n<meta name="apple-mobile-web-app-title" content="JustCook">\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" href="icon-180.png">\n<link rel="manifest" href="app.webmanifest">'
web = h.replace('<!--KOPF-->', kopf).replace('</style>', lies('web.css') + '</style>').replace('</script>\n</body>', lies('web.js') + '</script>\n</body>')
mf = json.dumps({'name': 'JustCook', 'short_name': 'JustCook', 'lang': 'de', 'start_url': './', 'scope': './', 'display': 'standalone', 'background_color': '#1a0f08', 'theme_color': '#140b05',
    'icons': [{'src': f'icon-{g}.png', 'sizes': f'{g}x{g}', 'type': 'image/png'} for g in (180, 512)]}, indent=1)
hs = hashlib.sha256((web + mf + lies('sw.js')).encode() + (S / 'logo.png').read_bytes()).hexdigest()[:12]
schreib(D / 'index.html', web); schreib(D / 'app.webmanifest', mf); schreib(D / 'sw.js', lies('sw.js').replace('__HASH__', hs).replace('__OCR__', ocrhs)); schreib(D / '.nojekyll', '')

# App-Symbol: Rand auffüllen, damit runde Masken nichts abschneiden
sym = logo.resize((432, 432), Image.LANCZOS).filter(ImageFilter.GaussianBlur(60))
klein = 346; maske = Image.new('L', (klein, klein), 0); maske.paste(255, (22, 22, klein - 22, klein - 22)); maske = maske.filter(ImageFilter.GaussianBlur(9))
sym.paste(logo.resize((klein, klein), Image.LANCZOS), ((432 - klein) // 2, (432 - klein) // 2 + 4), maske)
p = R / 'projekt/app/src/main/res/drawable-nodpi/symbol.webp'; p.parent.mkdir(parents=True, exist_ok=True); sym.save(p, 'WEBP', quality=92)

# Unterschrift mit demselben Schlüssel wie die APK
k = Path('C:/AndroidTools/JustCook-Schluessel')
if (k / 'keystore.properties').exists():
    e = dict(z.split('=', 1) for z in (k / 'keystore.properties').read_text().split() if '=' in z)
    roh = app.encode('utf-8')
    pem = subprocess.run(['openssl', 'pkcs12', '-in', str(k / e['storeFile']), '-nocerts', '-nodes', '-passin', 'env:JCP'], env={**os.environ, 'JCP': e['storePassword']}, capture_output=True, check=True).stdout
    with TemporaryDirectory() as t:
        (Path(t) / 'k').write_bytes(pem)
        sig = subprocess.run(['openssl', 'dgst', '-sha256', '-sign', str(Path(t) / 'k')], input=roh, capture_output=True, check=True).stdout
    (R / 'justcook.update').write_bytes(base64.b64encode(sig) + b'\n' + roh)
    print('Update unterschrieben')
print('Version', version, '-', len(img), 'Bilder -', len(app) // 1024, 'KB')
