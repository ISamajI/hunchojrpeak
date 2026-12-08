# Assembles index.html from template.html + car.svg + hotspots.json
import re, json, pathlib
d = pathlib.Path(__file__).parent
t = (d/'template.html').read_text()
svg = (d/'car.svg').read_text()
inner = re.sub(r'^.*?<svg[^>]*>', '', svg, count=1, flags=re.S)
inner = re.sub(r'</svg>\s*$', '', inner.strip())
inner = re.sub(r'</?defs>', '', inner)
hs = json.loads((d/'hotspots.json').read_text())
out = t.replace('<!--CAR_DEFS-->', inner).replace('/*HOTSPOTS*/[]', json.dumps(hs, separators=(',', ':')))
(d.parent/'index.html').write_text(out)
print('ok', len(out))
