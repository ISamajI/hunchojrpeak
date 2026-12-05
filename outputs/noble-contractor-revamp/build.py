#!/usr/bin/env python3
"""Builds index.html: the revamped Noble Contractor LLC brand + merch board.
Black / gold / silver palette kept from the originals; everything is vector."""
from pathlib import Path

OUT = Path(__file__).with_name("index.html")

GOLD = "#D4AF5A"      # flat gold for small icons and lines
GOLD_DEEP = "#A97E2C"
CHAMP = "#F3DC93"
INK = "#0B0B0C"
FABRIC = "#121214"

PHONE = "609-377-7512"
EMAIL = "noble.contractorllc@gmail.com"
WEB = "www.noblecontractorllc.com"

# ---------------------------------------------------------------- defs ----
DEFS = f"""
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FBE7A6"/><stop offset=".32" stop-color="#D9B25A"/>
    <stop offset=".52" stop-color="#9C7428"/><stop offset=".72" stop-color="#EBCB76"/>
    <stop offset="1" stop-color="#A97E2C"/>
  </linearGradient>
  <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#9C7428"/><stop offset=".25" stop-color="#F3D88C"/>
    <stop offset=".5" stop-color="#B88D35"/><stop offset=".78" stop-color="#F6E3A3"/>
    <stop offset="1" stop-color="#A27A2B"/>
  </linearGradient>
  <linearGradient id="goldBar" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#B88A33"/><stop offset=".3" stop-color="#F4DB8E"/>
    <stop offset=".55" stop-color="#C99D45"/><stop offset=".8" stop-color="#F0D383"/>
    <stop offset="1" stop-color="#A9802F"/>
  </linearGradient>
  <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".46" stop-color="#E6E8EB"/>
    <stop offset=".58" stop-color="#A9ADB3"/><stop offset="1" stop-color="#F5F6F8"/>
  </linearGradient>
  <linearGradient id="fabric" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#0A0A0B"/><stop offset=".22" stop-color="#18181B"/>
    <stop offset=".5" stop-color="#141416"/><stop offset=".8" stop-color="#1A1A1D"/>
    <stop offset="1" stop-color="#0A0A0B"/>
  </linearGradient>
  <linearGradient id="fabricV" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity=".05"/>
    <stop offset=".5" stop-color="#fff" stop-opacity="0"/>
    <stop offset="1" stop-color="#000" stop-opacity=".35"/>
  </linearGradient>
  <radialGradient id="glow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#FFE7A8"/><stop offset=".6" stop-color="#E8B85A"/>
    <stop offset="1" stop-color="#B27F25"/>
  </radialGradient>
  <radialGradient id="halo" cx=".5" cy=".6" r=".5">
    <stop offset="0" stop-color="#E3B457" stop-opacity=".28"/>
    <stop offset="1" stop-color="#E3B457" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="vignette" cx=".5" cy=".45" r=".75">
    <stop offset="0" stop-color="#1B1B1E"/><stop offset="1" stop-color="#070708"/>
  </radialGradient>
  <pattern id="stitch" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <rect width="3.2" height="3.2" fill="#fff"/>
    <line x1="0" y1="0" x2="0" y2="3.2" stroke="#000" stroke-width="1.05"/>
  </pattern>
  <pattern id="pique" width="4" height="4" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r=".55" fill="#fff" fill-opacity=".035"/>
    <circle cx="3" cy="3" r=".55" fill="#000" fill-opacity=".25"/>
  </pattern>
  <pattern id="rib" width="3" height="10" patternUnits="userSpaceOnUse">
    <rect width="1.4" height="10" fill="#000" fill-opacity=".45"/>
  </pattern>

  <!-- ============ THE MARK (redrawn: roof + chimney + window + open hex + serif N) -->
  <symbol id="mark" viewBox="0 0 200 200" overflow="visible">
    <g fill="none" stroke="url(#gold)" stroke-linejoin="miter" stroke-miterlimit="12">
      <path d="M144,59.4 V37 H156 V69.5" stroke-width="2.6"/>
      <path d="M140.5,37 H159.5" stroke-width="2.6"/>
      <path d="M6,100 L100,22 L194,100" stroke-width="5"/>
      <path d="M25,100 L100,36 L175,100" stroke-width="1.3"/>
      <rect x="92.5" y="55" width="15" height="15" stroke-width="1.8"/>
      <path d="M100,55 V70 M92.5,62.5 H107.5" stroke-width="1.1"/>
      <path d="M30,106 V150 L100,190.5 L170,150 V106" stroke-width="3.2"/>
      <path d="M38.5,110 V145 L100,180.6 L161.5,145 V110" stroke-width="1.1"/>
    </g>
    <path d="M100,193.5 L103.5,197 L100,200.5 L96.5,197 Z" fill="url(#gold)"/>
    <text x="100" y="158" text-anchor="middle" font-family="Cinzel" font-weight="500" font-size="82"
          fill="url(#gold)">N</text>
  </symbol>
  <symbol id="markFlat" viewBox="0 0 200 200" overflow="visible">
    <g fill="none" stroke="currentColor" stroke-linejoin="miter" stroke-miterlimit="12">
      <path d="M144,59.4 V37 H156 V69.5" stroke-width="2.6"/>
      <path d="M140.5,37 H159.5" stroke-width="2.6"/>
      <path d="M6,100 L100,22 L194,100" stroke-width="5"/>
      <path d="M25,100 L100,36 L175,100" stroke-width="1.3"/>
      <rect x="92.5" y="55" width="15" height="15" stroke-width="1.8"/>
      <path d="M100,55 V70 M92.5,62.5 H107.5" stroke-width="1.1"/>
      <path d="M30,106 V150 L100,190.5 L170,150 V106" stroke-width="3.2"/>
      <path d="M38.5,110 V145 L100,180.6 L161.5,145 V110" stroke-width="1.1"/>
    </g>
    <path d="M100,193.5 L103.5,197 L100,200.5 L96.5,197 Z" fill="currentColor"/>
    <text x="100" y="158" text-anchor="middle" font-family="Cinzel" font-weight="500" font-size="82"
          fill="currentColor">N</text>
  </symbol>

  <!-- ============ ICONS (48 grid, 2.6 stroke) -->
  <g id="ic-defs" fill="none" stroke-linecap="round" stroke-linejoin="round"></g>
  <symbol id="ic-roof" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3,25 L24,6 L45,25"/><path d="M15.5,14 H32.5 M10.5,19.5 H37.5"/><path d="M9,22 V42 H39 V22"/><path d="M20,42 V32 H28 V42"/></g></symbol>
  <symbol id="ic-siding" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4,21 L24,6 L44,21"/><path d="M9,17.5 V42 H39 V17.5"/><path d="M9,24 H39 M9,30 H39 M9,36 H39"/></g></symbol>
  <symbol id="ic-gutter" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4,10 L10,10 M38,10 L44,10"/><path d="M5,10 V16 Q5,21 10,21 H38 Q43,21 43,16 V10"/><path d="M33,21 V35 Q33,40 38,40 H43"/>
    <path d="M17,29 Q13.5,34.5 17,38 Q20.5,34.5 17,29 Z"/></g></symbol>
  <symbol id="ic-interior" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="6" width="28" height="10" rx="2"/><path d="M34,11 H41 V22 H22 V28"/><rect x="19" y="28" width="6" height="15" rx="1.5"/></g></symbol>
  <symbol id="ic-shield" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24,4 L40,10 V22 Q40,36 24,44 Q8,36 8,22 V10 Z"/><path d="M16.5,24 L22,29.5 L32,18.5"/></g></symbol>
  <symbol id="ic-tag" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5,25 L24,6 H42 V24 L23,43 Z"/><circle cx="34" cy="14" r="3"/><path d="M19,26 L26,33 M22,22 L30,30" opacity="0"/></g></symbol>
  <symbol id="ic-clock" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="25" r="17"/><path d="M24,15 V25 L31,30"/><path d="M19,4 H29"/></g></symbol>
  <symbol id="ic-home" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4,23 L24,6 L44,23"/><path d="M9,19 V41 H39 V19"/><path d="M4,43.5 H44"/><path d="M18,27 H30 V35 H18 Z M24,27 V35"/></g></symbol>
  <symbol id="ic-phone" viewBox="0 0 48 48"><path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"
    d="M14,6 H19 L23,15 L18.5,18.5 Q22,27 29.5,30 L33,25.5 L42,29 V34 Q42,42 34,42 Q8,40 6,14 Q6,6 14,6 Z"/></symbol>
  <symbol id="ic-mail" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round">
    <rect x="5" y="11" width="38" height="27" rx="3"/><path d="M6,13 L24,27 L42,13"/></g></symbol>
  <symbol id="ic-globe" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.6">
    <circle cx="24" cy="24" r="18"/><ellipse cx="24" cy="24" rx="8" ry="18"/><path d="M6,24 H42 M9,14.5 H39 M9,33.5 H39"/></g></symbol>
  <symbol id="ic-pin" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round">
    <path d="M24,44 Q10,29 10,19.5 A14,14 0 0 1 38,19.5 Q38,29 24,44 Z"/><circle cx="24" cy="19.5" r="5"/></g></symbol>

  <!-- ============ LOCKUPS (local coords, centred on x=0) -->
  <g id="lk-core">
    <use href="#mark" x="-92" y="-10" width="184" height="184"/>
    <text y="270" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="94"
          textLength="436" lengthAdjust="spacing" fill="url(#silver)">NOBLE</text>
    <g fill="{GOLD}" stroke="{GOLD}" stroke-width="1.1">
      <line x1="-238" y1="303" x2="-170" y2="303"/><line x1="170" y1="303" x2="238" y2="303"/>
      <path d="M-244,303 L-240,299 L-236,303 L-240,307 Z M244,303 L240,299 L236,303 L240,307 Z" stroke="none"/>
    </g>
    <text y="310" text-anchor="middle" font-family="Montserrat" font-weight="500" font-size="19"
          textLength="316" lengthAdjust="spacing" fill="url(#gold)">CONTRACTOR LLC</text>
  </g>
  <g id="lk-svc">
    <text y="352" text-anchor="middle" font-family="Montserrat" font-weight="400" font-size="13.5"
          textLength="452" lengthAdjust="spacing" fill="#E4E4E7">ROOFING <tspan fill="{GOLD}">·</tspan> SIDING <tspan fill="{GOLD}">·</tspan> GUTTERS <tspan fill="{GOLD}">·</tspan> INTERIOR</text>
  </g>
  <g id="lk-tag">
    <line x1="-120" y1="382" x2="-12" y2="382" stroke="{GOLD}" stroke-width=".9" opacity=".8"/>
    <line x1="12" y1="382" x2="120" y2="382" stroke="{GOLD}" stroke-width=".9" opacity=".8"/>
    <path d="M0,378 L4,382 L0,386 L-4,382 Z" fill="{GOLD}"/>
    <text y="416" text-anchor="middle" font-family="Cinzel" font-weight="500" font-size="17"
          textLength="452" lengthAdjust="spacing" fill="#F0F0F2">Built on Integrity. Backed by Quality.</text>
  </g>
  <g id="lockup"><use href="#lk-core"/><use href="#lk-svc"/></g>
  <g id="lockupTag"><use href="#lk-core"/><use href="#lk-svc"/><use href="#lk-tag"/></g>
  <g id="lockupH">
    <use href="#mark" x="0" y="0" width="164" height="164"/>
    <line x1="186" y1="18" x2="186" y2="160" stroke="{GOLD}" stroke-width=".9" opacity=".6"/>
    <text x="210" y="96" font-family="Cinzel" font-weight="600" font-size="80" textLength="350"
          lengthAdjust="spacing" fill="url(#silver)">NOBLE</text>
    <text x="212" y="132" font-family="Montserrat" font-weight="500" font-size="17" textLength="346"
          lengthAdjust="spacing" fill="url(#gold)">CONTRACTOR LLC</text>
    <line x1="212" y1="148" x2="558" y2="148" stroke="{GOLD}" stroke-width=".9" opacity=".7"/>
    <text x="212" y="170" font-family="Montserrat" font-weight="400" font-size="11.4" textLength="346"
          lengthAdjust="spacing" fill="#E4E4E7">ROOFING <tspan fill="{GOLD}">·</tspan> SIDING <tspan fill="{GOLD}">·</tspan> GUTTERS <tspan fill="{GOLD}">·</tspan> INTERIOR</text>
  </g>

  <!-- ============ HOUSE ELEVATION (line art, 600 x 300) -->
  <symbol id="house" viewBox="0 0 600 300" overflow="visible">
    <ellipse cx="300" cy="230" rx="330" ry="120" fill="url(#halo)"/>
    <g fill="{INK}" stroke="url(#gold)" stroke-width="3" stroke-linejoin="miter">
      <!-- chimney -->
      <rect x="182" y="58" width="24" height="70"/>
      <rect x="178" y="52" width="32" height="8"/>
      <!-- main two-storey block -->
      <rect x="140" y="128" width="320" height="160"/>
      <path d="M116,142 L300,44 L484,142"/>
      <path d="M130,136 L300,52 L470,136" fill="none" stroke-width="1.6" opacity=".7"/>
      <!-- front gable -->
      <rect x="330" y="160" width="130" height="128"/>
      <path d="M314,174 L395,108 L476,174"/>
      <!-- garage wing -->
      <rect x="22" y="196" width="128" height="92"/>
      <path d="M8,206 L86,160 L164,206"/>
      <!-- porch roof + posts -->
      <path d="M218,214 H322 L330,222 H210 Z"/>
    </g>
    <!-- siding courses (nod to the services) -->
    <g stroke="{GOLD}" stroke-width="1" opacity=".18">
      <path d="M142,150 H330 M142,166 H330 M142,182 H330 M142,198 H330 M142,246 H210 M142,262 H210 M142,278 H210"/>
      <path d="M332,234 H458 M332,250 H458 M332,266 H458 M332,282 H458"/>
      <path d="M24,214 H148"/>
    </g>
    <!-- gutters + downspouts -->
    <g stroke="url(#gold)" stroke-width="2.4" fill="none">
      <path d="M136,130 H330 M460,130 H468 M140,130 V288"/>
      <path d="M326,176 H464 M462,176 V288"/>
    </g>
    <!-- windows (lit) -->
    <g stroke="url(#gold)" stroke-width="2.2">
      <rect x="162" y="150" width="40" height="50" fill="url(#glow)"/>
      <rect x="226" y="150" width="40" height="50" fill="url(#glow)"/>
      <rect x="276" y="150" width="40" height="50" fill="url(#glow)"/>
      <path d="M378,140 a17,17 0 0 1 34,0 V160 H378 Z" fill="url(#glow)"/>
      <rect x="352" y="196" width="86" height="52" fill="url(#glow)"/>
      <rect x="160" y="226" width="44" height="46" fill="url(#glow)"/>
      <rect x="248" y="232" width="34" height="56" fill="url(#glow)"/>
    </g>
    <g stroke="{INK}" stroke-width="2.4" opacity=".85">
      <path d="M182,150 V200 M162,175 H202 M246,150 V200 M226,175 H266 M296,150 V200 M276,175 H316"/>
      <path d="M395,124 V160 M378,145 H412 M381,196 V248 M409,196 V248 M352,222 H438 M182,226 V272 M160,249 H204"/>
      <path d="M265,232 V288"/>
    </g>
    <!-- porch posts -->
    <g fill="{INK}" stroke="url(#gold)" stroke-width="2"><rect x="216" y="222" width="8" height="66"/><rect x="316" y="222" width="8" height="66"/></g>
    <!-- garage door -->
    <g stroke="url(#gold)" stroke-width="2" fill="none">
      <rect x="40" y="218" width="92" height="70" fill="#141414"/>
      <path d="M40,240 H132 M40,256 H132 M40,272 H132"/>
    </g>
    <g fill="url(#glow)"><rect x="46" y="224" width="16" height="10"/><rect x="66" y="224" width="16" height="10"/><rect x="90" y="224" width="16" height="10"/><rect x="110" y="224" width="16" height="10"/></g>
    <!-- ground -->
    <path d="M-20,289 H620" stroke="{GOLD}" stroke-width="3"/>
    <path d="M60,297 H540" stroke="{GOLD}" stroke-width="1.2" opacity=".55"/>
  </symbol>
</defs>
"""

# ---------------------------------------------------------- garments ----
POLO_BODY = ("M232,56 L100,92 Q78,100 70,118 L18,258 L112,298 L140,228 L146,612 "
             "Q300,630 454,612 L460,228 L488,298 L582,258 L530,118 Q522,100 500,92 "
             "L368,56 Q300,84 232,56 Z")
LS_BODY = ("M234,58 L104,92 Q74,104 66,150 L22,592 L92,604 L140,262 L146,612 "
           "Q300,630 454,612 L460,262 L508,604 L578,592 L534,150 Q526,104 496,92 "
           "L366,58 Q300,96 234,58 Z")


def fabric(body, pique=True):
    return f"""
    <path d="{body}" fill="url(#fabric)" stroke="#262629" stroke-width="1.4"/>
    {'<path d="'+body+'" fill="url(#pique)"/>' if pique else ''}
    <path d="{body}" fill="url(#fabricV)"/>
    """


def folds(long=False):
    if long:
        return """<g fill="none" stroke="#000" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" filter="url(#soft)">
        <path d="M150,300 Q170,420 158,560"/><path d="M450,300 Q432,420 444,560"/>
        <path d="M60,260 Q70,330 52,430"/><path d="M540,260 Q530,330 548,430"/>
        <path d="M250,520 Q300,540 350,520"/></g>
        <g fill="none" stroke="#fff" stroke-opacity=".045" stroke-width="7" stroke-linecap="round">
        <path d="M196,320 Q206,440 198,590"/><path d="M406,320 Q396,440 404,590"/></g>"""
    return """<g fill="none" stroke="#000" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" filter="url(#soft)">
      <path d="M152,260 Q170,410 158,580"/><path d="M448,260 Q430,410 442,580"/>
      <path d="M80,160 Q90,210 70,260"/><path d="M520,160 Q510,210 530,260"/>
      <path d="M250,540 Q300,560 350,540"/></g>
      <g fill="none" stroke="#fff" stroke-opacity=".045" stroke-width="7" stroke-linecap="round">
      <path d="M200,280 Q212,430 202,590"/><path d="M400,280 Q390,430 398,590"/></g>"""


def seams(long=False):
    if long:
        return """<g fill="none" stroke="#000" stroke-opacity=".7" stroke-width="1.3" stroke-dasharray="3 3">
        <path d="M108,98 Q130,170 140,262"/><path d="M492,98 Q470,170 460,262"/>
        <path d="M150,596 Q300,614 450,596"/></g>"""
    return """<g fill="none" stroke="#000" stroke-opacity=".7" stroke-width="1.3" stroke-dasharray="3 3">
      <path d="M104,98 Q126,160 140,228"/><path d="M496,98 Q474,160 460,228"/>
      <path d="M150,596 Q300,614 450,596"/></g>"""


def mirror_x(pts):
    return " ".join(f"{600-x},{y}" for x, y in pts)


def polo_cuffs():
    L = [(18, 258), (112, 298), (114.5, 279), (20.5, 239)]
    s = []
    for pts in (L, [(600 - x, y) for x, y in L]):
        s.append(f'<polygon points="{" ".join(f"{x},{y}" for x,y in pts)}" fill="#151517" stroke="#262629"/>')
        s.append(f'<polygon points="{" ".join(f"{x},{y}" for x,y in pts)}" fill="url(#rib)" opacity=".6"/>')
    tip = """<g stroke="url(#goldH)" stroke-width="2.6" fill="none">
      <path d="M19.3,251 L112.8,291"/><path d="M19.9,245.5 L113.5,285.5"/>
      <path d="M580.7,251 L487.2,291"/><path d="M580.1,245.5 L486.5,285.5"/></g>"""
    return "\n".join(s) + tip


def polo_front():
    return f"""
  <svg viewBox="0 0 600 640" class="garment">
    {fabric(POLO_BODY)}
    {folds()}{seams()}
    {polo_cuffs()}
    <!-- back of collar band -->
    <path d="M232,56 Q300,34 368,56 L362,68 Q300,50 238,68 Z" fill="#0A0A0B" stroke="#262629"/>
    <!-- neck label -->
    <rect x="288" y="52" width="24" height="16" fill="{INK}" stroke="url(#goldH)" stroke-width=".8"/>
    <use href="#markFlat" x="292.5" y="53.3" width="15" height="15" color="{GOLD}"/>
    <!-- placket -->
    <path d="M286,96 H314 V236 Q300,242 286,236 Z" fill="#151517" stroke="#2A2A2D"/>
    <g fill="#0B0B0C" stroke="#3A3A3E" stroke-width="1.2">
      <circle cx="300" cy="128" r="5.6"/><circle cx="300" cy="168" r="5.6"/><circle cx="300" cy="208" r="5.6"/></g>
    <g fill="#3A3A3E"><circle cx="298.2" cy="127" r=".9"/><circle cx="301.8" cy="129" r=".9"/><circle cx="298.2" cy="167" r=".9"/><circle cx="301.8" cy="169" r=".9"/><circle cx="298.2" cy="207" r=".9"/><circle cx="301.8" cy="209" r=".9"/></g>
    <!-- collar flaps -->
    <path d="M232,52 L208,132 L298,104 Q262,88 232,52 Z" fill="#17171A" stroke="#2B2B2F" stroke-width="1.2"/>
    <path d="M368,52 L392,132 L302,104 Q338,88 368,52 Z" fill="#17171A" stroke="#2B2B2F" stroke-width="1.2"/>
    <g stroke="url(#goldH)" stroke-width="2.4" fill="none" stroke-linejoin="miter">
      <path d="M233.5,60 L215,125 L291,102.5"/><path d="M237.5,67 L221.5,120.5 L285,101.5"/>
      <path d="M366.5,60 L385,125 L309,102.5"/><path d="M362.5,67 L378.5,120.5 L315,101.5"/></g>
    <path d="M232,52 L208,132 L298,104" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="3" filter="url(#soft)"/>
    <path d="M368,52 L392,132 L302,104" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="3" filter="url(#soft)"/>
    <!-- left-chest embroidery -->
    <g transform="translate(408 172) scale(.225)"><use href="#lk-core"/></g>
    <!-- sleeve mark -->
    <g transform="translate(56 196)"><use href="#mark" x="-16" y="-16" width="32" height="32"/></g>
  </svg>"""


def polo_back():
    return f"""
  <svg viewBox="0 0 600 640" class="garment">
    {fabric(POLO_BODY)}
    {folds()}
    <g fill="none" stroke="#000" stroke-opacity=".7" stroke-width="1.3" stroke-dasharray="3 3">
      <path d="M104,98 Q126,160 140,228"/><path d="M496,98 Q474,160 460,228"/></g>
    {polo_cuffs()}
    <path d="M226,52 Q300,30 374,52 L370,84 Q300,64 230,84 Z" fill="#17171A" stroke="#2B2B2F" stroke-width="1.2"/>
    <g stroke="url(#goldH)" stroke-width="2.4" fill="none">
      <path d="M231,77 Q300,57 369,77"/><path d="M231.6,71 Q300,51 368.4,71"/></g>
    <path d="M230,84 Q300,64 370,84" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="4" filter="url(#soft)"/>
    <!-- back yoke print -->
    <g transform="translate(300 138) scale(.6)"><use href="#lockupTag"/></g>
  </svg>"""


def ls_cuffs():
    L = [(22, 592), (92, 604), (96, 568), (26, 556)]
    out = []
    for pts in (L, [(600 - x, y) for x, y in L]):
        p = " ".join(f"{x},{y}" for x, y in pts)
        out.append(f'<polygon points="{p}" fill="#151517" stroke="#262629"/><polygon points="{p}" fill="url(#rib)" opacity=".7"/>')
    return "\n".join(out)


NECK_RIB = """
    <path d="M224,52 Q300,24 376,52 Q300,114 224,52 Z M238,58 Q300,38 362,58 Q300,94 238,58 Z"
          fill="#151517" fill-rule="evenodd" stroke="#262629"/>
    <path d="M238,58 Q300,38 362,58 Q300,94 238,58 Z" fill="#070708"/>
    <path d="M224,52 Q300,114 376,52 M238,58 Q300,94 362,58" fill="none" stroke="url(#rib)" stroke-width="12" opacity=".35"/>
"""


def sleeve_icons(side="right", scale=1.0):
    items = [("ic-roof", "ROOFING"), ("ic-siding", "SIDING"), ("ic-gutter", "GUTTERS"), ("ic-interior", "INTERIOR")]
    out = []
    for i, (ic, label) in enumerate(items):
        y = 200 + i * 86
        x = 505 + (y - 205) * 38 / 360
        out.append(f"""<g transform="translate({x:.1f} {y})">
          <use href="#{ic}" x="-15" y="-15" width="30" height="30" color="{GOLD}"/>
          <text y="30" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="9.2" letter-spacing="1.6" fill="{GOLD}">{label}</text>
          {'<line x1="-18" y1="47" x2="18" y2="47" stroke="'+GOLD+'" stroke-width="1" opacity=".7"/>' if i<3 else ''}
        </g>""")
    return "\n".join(out)


def ls_front():
    return f"""
  <svg viewBox="0 0 600 640" class="garment">
    <defs/>
    {fabric(LS_BODY, pique=False)}
    {folds(True)}{seams(True)}
    {ls_cuffs()}
    {NECK_RIB}
    <rect x="290" y="62" width="20" height="13" fill="{INK}" stroke="url(#goldH)" stroke-width=".7"/>
    <use href="#markFlat" x="294" y="62.5" width="12" height="12" color="{GOLD}"/>
    <!-- chest -->
    <g transform="translate(400 166) scale(.23)"><use href="#lk-core"/></g>
    <!-- wearer's-left sleeve: service stack -->
    {sleeve_icons()}
    <!-- wearer's-right sleeve: vertical wordmark -->
    <g transform="translate(97 150)"><use href="#mark" x="-17" y="-17" width="34" height="34"/></g>
    <g transform="translate(93 186) rotate(96)">
      <line x1="0" y1="-5" x2="24" y2="-5" stroke="{GOLD}" stroke-width="1.6"/>
      <text x="34" y="0" font-family="Montserrat" font-weight="700" font-size="14.5" textLength="282" lengthAdjust="spacing" fill="url(#gold)">NOBLE CONTRACTOR LLC</text>
      <line x1="326" y1="-5" x2="350" y2="-5" stroke="{GOLD}" stroke-width="1.6"/>
    </g>
  </svg>"""


def ls_back():
    icons = [("ic-roof", "ROOFING"), ("ic-siding", "SIDING"), ("ic-gutter", "GUTTERS"), ("ic-interior", "INTERIOR")]
    row = []
    for i, (ic, lb) in enumerate(icons):
        x = 300 + (i - 1.5) * 82
        row.append(f"""<g transform="translate({x} 548)"><use href="#{ic}" x="-14" y="-14" width="28" height="28" color="{GOLD}"/>
          <text y="28" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="8.6" letter-spacing="1.4" fill="#EDEDEF">{lb}</text></g>""")
        if i < 3:
            row.append(f'<line x1="{x+41}" y1="534" x2="{x+41}" y2="580" stroke="{GOLD}" stroke-width="1" opacity=".55"/>')
    return f"""
  <svg viewBox="0 0 600 640" class="garment">
    {fabric(LS_BODY, pique=False)}
    {folds(True)}
    {ls_cuffs()}
    <path d="M224,52 Q300,28 376,52 L374,70 Q300,48 226,70 Z" fill="#151517" stroke="#262629"/>
    <g transform="translate(300 96) scale(.5)"><use href="#lockup"/></g>
    <use href="#house" x="138" y="300" width="324" height="162"/>
    <text x="300" y="492" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="11.5" textLength="300" lengthAdjust="spacing" fill="#F2F2F3">BUILT ON INTEGRITY. BACKED BY QUALITY.</text>
    <line x1="170" y1="508" x2="430" y2="508" stroke="{GOLD}" stroke-width="1.2"/>
    {''.join(row)}
    <!-- sleeve wordmark continues on back -->
    <g transform="translate(546 186) rotate(84)">
      <text x="0" y="0" font-family="Montserrat" font-weight="700" font-size="13" textLength="250" lengthAdjust="spacing" fill="url(#gold)" opacity=".95">NOBLE CONTRACTOR LLC</text>
    </g>
  </svg>"""


# -------------------------------------------------------- detail tiles ----
def tile(title, body, sub=""):
    return f"""<figure class="tile"><div class="tile-art">{body}</div>
      <figcaption><b>{title}</b>{('<span>'+sub+'</span>') if sub else ''}</figcaption></figure>"""


EMBROIDERY = """<svg viewBox="-270 -40 540 405">
  <defs><mask id="mEmb"><rect x="-300" y="-60" width="600" height="500" fill="#000"/><use href="#lk-core"/></mask></defs>
  <rect x="-300" y="-60" width="600" height="500" fill="url(#vignette)"/>
  <rect x="-300" y="-60" width="600" height="500" fill="url(#pique)"/>
  <g filter="url(#raise)"><use href="#lk-core"/></g>
  <rect x="-300" y="-60" width="600" height="500" fill="url(#stitch)" mask="url(#mEmb)" opacity=".22" style="mix-blend-mode:multiply"/>
</svg>"""

COLLAR = f"""<svg viewBox="170 20 260 170">
  <rect x="100" y="0" width="400" height="300" fill="url(#vignette)"/>
  <path d="M120,10 L480,10 L480,240 L120,240 Z" fill="url(#fabric)"/>
  <path d="M232,56 Q300,34 368,56 L362,68 Q300,50 238,68 Z" fill="#0A0A0B" stroke="#262629"/>
  <rect x="288" y="52" width="24" height="16" fill="{INK}" stroke="url(#goldH)" stroke-width=".8"/>
  <use href="#markFlat" x="292.5" y="53.3" width="15" height="15" color="{GOLD}"/>
  <path d="M286,96 H314 V236 H286 Z" fill="#151517" stroke="#2A2A2D"/>
  <circle cx="300" cy="128" r="5.6" fill="#0B0B0C" stroke="#3A3A3E" stroke-width="1.2"/>
  <circle cx="300" cy="168" r="5.6" fill="#0B0B0C" stroke="#3A3A3E" stroke-width="1.2"/>
  <path d="M232,52 L208,132 L298,104 Q262,88 232,52 Z" fill="#17171A" stroke="#2B2B2F" stroke-width="1.2"/>
  <path d="M368,52 L392,132 L302,104 Q338,88 368,52 Z" fill="#17171A" stroke="#2B2B2F" stroke-width="1.2"/>
  <g stroke="url(#goldH)" stroke-width="2.4" fill="none">
    <path d="M233.5,60 L215,125 L291,102.5"/><path d="M237.5,67 L221.5,120.5 L285,101.5"/>
    <path d="M366.5,60 L385,125 L309,102.5"/><path d="M362.5,67 L378.5,120.5 L315,101.5"/></g>
</svg>"""

CUFF = f"""<svg viewBox="0 150 150 170">
  <rect x="-50" y="100" width="300" height="300" fill="url(#vignette)"/>
  <path d="{POLO_BODY}" fill="url(#fabric)"/>
  {polo_cuffs()}
  <g transform="translate(56 196)"><use href="#mark" x="-16" y="-16" width="32" height="32"/></g>
</svg>"""

BACKPRINT = """<svg viewBox="-270 -30 540 470">
  <rect x="-300" y="-60" width="600" height="560" fill="url(#vignette)"/>
  <use href="#lockupTag"/>
</svg>"""

def _stack_row():
    items = [("ic-roof", "ROOFING"), ("ic-siding", "SIDING"), ("ic-gutter", "GUTTERS"), ("ic-interior", "INTERIOR")]
    out = []
    for i, (ic, lb) in enumerate(items):
        x = 70 + i * 87
        out.append(f'''<g transform="translate({x} 140)"><use href="#{ic}" x="-20" y="-20" width="40" height="40" color="{GOLD}"/>
          <text y="40" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="11" letter-spacing="2" fill="{GOLD}">{lb}</text></g>''')
        if i < 3:
            out.append(f'<line x1="{x+43.5}" y1="118" x2="{x+43.5}" y2="186" stroke="{GOLD}" stroke-width="1" opacity=".6"/>')
    return "".join(out)


SLEEVE_STACK = f"""<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="url(#vignette)"/>
  <rect x="18" y="80" width="364" height="140" fill="none" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 4"/>
  {_stack_row()}
  <text x="200" y="258" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="9" letter-spacing="2.4" fill="#8d8d93">PRINT FILE — RUNS TOP-TO-BOTTOM · 2.5 × 12 in</text></svg>"""
SLEEVE_WORD = f"""<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="url(#vignette)"/>
  <rect x="18" y="104" width="364" height="92" fill="none" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 4"/>
  <use href="#mark" x="30" y="122" width="54" height="54"/>
  <line x1="94" y1="145" x2="112" y2="145" stroke="{GOLD}" stroke-width="1.6"/>
  <text x="120" y="155" font-family="Montserrat" font-weight="700" font-size="17" textLength="216" lengthAdjust="spacing" fill="url(#gold)">NOBLE CONTRACTOR LLC</text>
  <line x1="344" y1="145" x2="364" y2="145" stroke="{GOLD}" stroke-width="1.6"/>
  <text x="200" y="258" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="9" letter-spacing="2.4" fill="#8d8d93">PRINT FILE — RUNS DOWN THE SLEEVE · 1.5 × 13 in</text></svg>"""
LS_BACKPRINT = """<svg viewBox="130 80 340 520"><rect x="100" y="60" width="400" height="560" fill="url(#vignette)"/>
  <g transform="translate(300 96) scale(.5)"><use href="#lockup"/></g>
  <use href="#house" x="138" y="300" width="324" height="162"/>
  <text x="300" y="492" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="11.5" textLength="300" lengthAdjust="spacing" fill="#F2F2F3">BUILT ON INTEGRITY. BACKED BY QUALITY.</text>
  <line x1="170" y1="508" x2="430" y2="508" stroke="{GOLD}" stroke-width="1.2"/>
</svg>"""

# ------------------------------------------------------------- banner ----
def banner():
    chips = [("ic-roof", "ROOFING"), ("ic-siding", "SIDING"), ("ic-gutter", "GUTTERS"), ("ic-interior", "INTERIOR")]
    chip_svg = []
    for i, (ic, lb) in enumerate(chips):
        x = 930 + i * 196
        chip_svg.append(f"""<g transform="translate({x} 448)">
          <path d="M0,-30 L26,-15 V15 L0,30 L-26,15 V-15 Z" fill="{INK}" stroke="url(#gold)" stroke-width="2"/>
          <use href="#{ic}" x="-14" y="-14" width="28" height="28" color="{GOLD}"/>
          <text x="40" y="7" font-family="Montserrat" font-weight="700" font-size="19" letter-spacing="2.6" fill="#F1F1F2">{lb}</text></g>""")
    return f"""
<svg viewBox="0 0 1800 600" class="print">
  <rect width="1800" height="600" fill="url(#vignette)"/>
  <!-- right panel -->
  <path d="M760,0 H1800 V600 H660 Z" fill="#0E0E10"/>
  <path d="M760,0 L660,300 L700,300" fill="none"/>
  <path d="M770,0 L670,300 L770,600" fill="none" stroke="url(#gold)" stroke-width="6"/>
  <path d="M790,0 L690,300 L790,600" fill="none" stroke="url(#gold)" stroke-width="1.5" opacity=".6"/>
  <use href="#house" x="900" y="40" width="760" height="380"/>
  {''.join(chip_svg)}
  <!-- left lockup -->
  <g transform="translate(360 52) scale(1.02)"><use href="#lockupTag"/></g>
  <!-- phone bar -->
  <rect x="0" y="516" width="1800" height="84" fill="url(#goldBar)"/>
  <rect x="0" y="512" width="1800" height="3" fill="{INK}" opacity=".6"/>
  <g fill="{INK}" font-family="Montserrat" font-weight="800">
    <text x="60" y="570" font-size="25" textLength="1010" lengthAdjust="spacing">FREE ESTIMATES   •   FULLY INSURED   •   RESIDENTIAL &amp; COMMERCIAL</text>
  </g>
  <rect x="1160" y="516" width="640" height="84" fill="{INK}"/>
  <path d="M1160,516 L1132,558 L1160,600 Z" fill="{INK}"/>
  <use href="#ic-phone" x="1186" y="536" width="44" height="44" color="{GOLD}"/>
  <text x="1246" y="576" font-family="Cinzel" font-weight="700" font-size="46" textLength="356" lengthAdjust="spacing" fill="url(#gold)">{PHONE}</text>
  <text x="1618" y="552" font-family="Montserrat" font-weight="600" font-size="12" letter-spacing="2" fill="#ECECEE">FREE ESTIMATE</text>
  <text x="1618" y="574" font-family="Montserrat" font-weight="500" font-size="12" letter-spacing=".6" fill="{GOLD}">noblecontractorllc.com</text>
</svg>"""


# ------------------------------------------------------- business card ----
def card_front():
    return f"""
<svg viewBox="0 0 1050 600" class="print card">
  <rect width="1050" height="600" fill="url(#vignette)"/>
  <use href="#markFlat" x="560" y="-40" width="620" height="620" color="#fff" opacity=".028"/>
  <rect x="26" y="26" width="998" height="548" fill="none" stroke="url(#goldBar)" stroke-width="1.6"/>
  <g transform="translate(525 92) scale(.95)"><use href="#lockup"/></g>
  <text x="525" y="548" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="13" letter-spacing="5" fill="{GOLD}" opacity=".9">NJ · PA · DE · NY</text>
</svg>"""


def card_back():
    rows = [("ic-phone", PHONE, 34), ("ic-mail", EMAIL, 26), ("ic-globe", WEB, 26)]
    r = []
    for i, (ic, txt, fs) in enumerate(rows):
        y = 238 + i * 64
        r.append(f"""<g transform="translate(70 {y})">
          <circle r="21" fill="none" stroke="url(#gold)" stroke-width="2"/>
          <use href="#{ic}" x="-12" y="-12" width="24" height="24" color="{GOLD}"/>
          <text x="40" y="{fs*0.36:.0f}" font-family="Montserrat" font-weight="{700 if i==0 else 500}" font-size="{fs}" fill="#F1F1F2" letter-spacing="{1 if i==0 else .2}">{txt}</text></g>""")
    vals = [("ic-shield", "QUALITY", "WORKMANSHIP"), ("ic-tag", "HONEST", "PRICING"), ("ic-clock", "RELIABLE", "SERVICE"), ("ic-home", "BUILT TO", "LAST")]
    v = []
    for i, (ic, a, b) in enumerate(vals):
        x = 44 + i * 248
        v.append(f"""<g transform="translate({x} 520)"><use href="#{ic}" x="0" y="-22" width="44" height="44" color="{INK}"/>
          <text x="56" y="-4" font-family="Montserrat" font-weight="800" font-size="16" letter-spacing="1.6" fill="{INK}">{a}</text>
          <text x="56" y="17" font-family="Montserrat" font-weight="800" font-size="16" letter-spacing="1.6" fill="{INK}">{b}</text></g>""")
        if i < 3:
            v.append(f'<line x1="{x+228}" y1="496" x2="{x+228}" y2="544" stroke="{INK}" stroke-width="1.4" opacity=".5"/>')
    return f"""
<svg viewBox="0 0 1050 600" class="print card">
  <rect width="1050" height="600" fill="url(#vignette)"/>
  <text x="50" y="104" font-family="Cinzel" font-weight="700" font-size="44" letter-spacing="2.5" fill="url(#gold)">ABRAHAM FERNANDEZ</text>
  <text x="52" y="142" font-family="Montserrat" font-weight="600" font-size="18" letter-spacing="5.2" fill="#E6E6E8">OWNER  /  OPERATOR</text>
  <line x1="52" y1="168" x2="572" y2="168" stroke="{GOLD}" stroke-width="1.6"/>
  {''.join(r)}
  <!-- service area -->
  <line x1="700" y1="170" x2="700" y2="420" stroke="url(#gold)" stroke-width="1.4" opacity=".7"/>
  <g transform="translate(870 210)" text-anchor="middle">
    <use href="#ic-pin" x="-20" y="-40" width="40" height="40" color="{GOLD}"/>
    <text y="26" font-family="Montserrat" font-weight="700" font-size="15" letter-spacing="5" fill="{GOLD}">PROUDLY SERVING</text>
    <text y="92" font-family="Cinzel" font-weight="700" font-size="40" letter-spacing="1" fill="url(#silver)">NJ <tspan fill="{GOLD}">·</tspan> PA <tspan fill="{GOLD}">·</tspan> DE <tspan fill="{GOLD}">·</tspan> NY</text>
    <text y="136" font-family="Montserrat" font-weight="500" font-size="13" letter-spacing="2.4" fill="#CFCFD3">FREE ESTIMATES • INSURED</text>
  </g>
  <rect x="0" y="470" width="1050" height="130" fill="url(#goldBar)"/>
  {''.join(v)}
</svg>"""


# ---------------------------------------------------------- logo board ----
def swatch(name, hexv, note, fill=None):
    return f"""<div class="sw"><div class="chip" style="background:{fill or hexv}"></div>
      <b>{name}</b><span>{hexv}</span><span>{note}</span></div>"""


LOGO_BOARD = f"""
<div class="logo-grid">
  <div class="cell hero">
    <svg viewBox="-300 -40 600 500"><use href="#lockupTag"/></svg>
    <span class="cap">Primary lockup — stacked</span>
  </div>
  <div class="cell">
    <svg viewBox="-20 -30 600 230"><use href="#lockupH"/></svg>
    <span class="cap">Horizontal — trucks, letterhead, web header</span>
  </div>
  <div class="cell trio">
    <div><svg viewBox="-10 -10 220 220"><use href="#mark" width="200" height="200"/></svg><span class="cap">Mark</span></div>
    <div><svg viewBox="-10 -10 220 220"><use href="#markFlat" width="200" height="200" color="{GOLD}"/></svg><span class="cap">1-colour gold</span></div>
    <div class="light"><svg viewBox="-10 -10 220 220"><use href="#markFlat" width="200" height="200" color="{INK}"/></svg><span class="cap">On light</span></div>
  </div>
  <div class="cell palette">
    {swatch("Noble Black", "#0B0B0C", "Base / garments", "#0B0B0C")}
    {swatch("Charcoal", "#17171A", "Panels / depth")}
    {swatch("Noble Gold", "#D4AF5A", "PMS 7407 C · 871 C foil", "linear-gradient(180deg,#FBE7A6,#D9B25A 32%,#9C7428 52%,#EBCB76 72%,#A97E2C)")}
    {swatch("Champagne", "#F3DC93", "Highlights")}
    {swatch("Silver", "#E6E8EB", "Wordmark", "linear-gradient(180deg,#fff,#E6E8EB 46%,#A9ADB3 58%,#F5F6F8)")}
  </div>
  <div class="cell type">
    <div><span class="t1">NOBLE</span><span class="tm">Cinzel SemiBold — wordmark, tagline, names</span></div>
    <div><span class="t2">CONTRACTOR LLC</span><span class="tm">Montserrat Regular / Medium — everything else</span></div>
    <div class="icons">
      {''.join(f'<span><svg viewBox="0 0 48 48"><use href="#{i}" width="48" height="48" color="{GOLD}"/></svg>{l}</span>' for i,l in [("ic-roof","Roofing"),("ic-siding","Siding"),("ic-gutter","Gutters"),("ic-interior","Interior"),("ic-shield","Quality"),("ic-tag","Pricing"),("ic-clock","Reliable"),("ic-home","Built to last")])}
    </div>
  </div>
</div>"""

CSS = """
@font-face{font-family:Cinzel;src:url(fonts/cinzel.woff2) format('woff2');font-weight:400 900}
@font-face{font-family:Montserrat;src:url(fonts/montserrat.woff2) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#050506;color:#e9e9ec;font-family:Montserrat,system-ui,sans-serif;padding:40px 0 80px}
.board{width:1600px;margin:0 auto 48px;padding:56px 64px 60px;position:relative;
  background:radial-gradient(120% 90% at 50% 30%,#1a1a1d 0%,#0b0b0c 55%,#060607 100%);
  border:1px solid #2a2418;box-shadow:0 0 0 1px #000, 0 30px 80px rgba(0,0,0,.6)}
.board::after{content:"";position:absolute;inset:14px;border:1px solid rgba(212,175,90,.22);pointer-events:none}
.hd{display:flex;align-items:baseline;gap:22px;margin-bottom:36px}
.hd .n{font-family:Cinzel;font-weight:700;font-size:44px;background:linear-gradient(180deg,#FBE7A6,#D9B25A 40%,#9C7428 60%,#EBCB76);-webkit-background-clip:text;color:transparent}
.hd h2{font-weight:700;font-size:20px;letter-spacing:.42em;color:#f1f1f2}
.hd .rule{flex:1;height:1px;background:linear-gradient(90deg,#D4AF5A,transparent)}
.hd .meta{font-size:12px;letter-spacing:.28em;color:#D4AF5A;font-weight:600}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.pair figure{position:relative}
.pair .lbl{position:absolute;left:18px;top:14px;font-size:12px;letter-spacing:.35em;font-weight:700;color:#D4AF5A}
.garment{width:100%;display:block;filter:drop-shadow(0 30px 40px rgba(0,0,0,.65))}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:28px}
.tile{border:1px solid rgba(212,175,90,.55);background:#0b0b0c}
.tile-art{aspect-ratio:4/3;overflow:hidden}
.tile-art svg{width:100%;height:100%;display:block}
.tile figcaption{display:flex;justify-content:space-between;padding:12px 14px;font-size:11px;letter-spacing:.22em;border-top:1px solid rgba(212,175,90,.25)}
.tile figcaption b{font-weight:700;color:#f1f1f2}.tile figcaption span{color:#D4AF5A;font-weight:600}
.print{width:100%;display:block;box-shadow:0 30px 70px rgba(0,0,0,.7)}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:36px}
.cards .print{border-radius:10px}
.cards p,.note{font-size:12px;letter-spacing:.22em;color:#bdbdc2;margin-top:14px;font-weight:500}
.note b{color:#D4AF5A;font-weight:700}
.logo-grid{display:grid;grid-template-columns:1.15fr 1fr;grid-template-rows:auto auto auto;gap:22px}
.cell{border:1px solid rgba(212,175,90,.35);background:radial-gradient(100% 100% at 50% 40%,#18181b,#0a0a0b);position:relative;padding:28px}
.cell svg{display:block;width:100%}
.cell .cap{display:block;font-size:11px;letter-spacing:.3em;color:#D4AF5A;font-weight:600;text-transform:uppercase;margin-top:10px}
.hero{grid-row:span 2;display:flex;flex-direction:column;justify-content:center}
.hero svg{max-width:560px;margin:0 auto}
.trio{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:20px}
.trio>div{padding:16px;border:1px solid rgba(255,255,255,.06)}
.trio .light{background:#F4F1EA}.trio .light .cap{color:#7a5a1c}
.palette{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;grid-column:1}
.sw .chip{height:92px;border:1px solid rgba(255,255,255,.12);margin-bottom:10px}
.sw b{display:block;font-size:13px;letter-spacing:.12em}
.sw span{display:block;font-size:11px;color:#a9a9ae;letter-spacing:.06em;margin-top:3px}
.type{display:flex;flex-direction:column;gap:16px}
.type .t1{font-family:Cinzel;font-weight:600;font-size:56px;letter-spacing:.06em;background:linear-gradient(180deg,#fff,#E6E8EB 46%,#A9ADB3 58%,#F5F6F8);-webkit-background-clip:text;color:transparent;display:block;line-height:1}
.type .t2{font-weight:500;font-size:22px;letter-spacing:.42em;color:#D4AF5A;display:block}
.type .tm{display:block;font-size:11px;letter-spacing:.2em;color:#a9a9ae;margin-top:6px;text-transform:uppercase}
.icons{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;margin-top:6px}
.icons span{display:flex;flex-direction:column;align-items:center;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#cfcfd3;gap:6px}
.icons svg{width:40px;height:40px}
.cover{text-align:center;padding:90px 64px}
.cover svg{width:620px;margin:0 auto;display:block}
.cover .kick{font-size:13px;letter-spacing:.6em;color:#D4AF5A;font-weight:700;margin-top:34px}
.cover .sub{font-size:12px;letter-spacing:.4em;color:#a9a9ae;margin-top:12px}
"""

HTML = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=1700">
<title>Noble Contractor LLC — Brand &amp; Merch Revamp</title>
<style>{CSS}</style></head>
<body>
<svg width="0" height="0" style="position:absolute">
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="raise" x="-10%" y="-10%" width="120%" height="120%">
    <feDropShadow dx="0" dy="2.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".85"/></filter>
  {DEFS}
</svg>

<section class="board cover" id="b-cover">
  <svg viewBox="-300 -40 600 480"><use href="#lockupTag"/></svg>
  <div class="kick">BRAND &amp; MERCH SYSTEM — REVAMP</div>
  <div class="sub">BLACK · GOLD · SILVER  /  ALL VECTOR  /  PRINT-READY</div>
</section>

<section class="board" id="b-logo">
  <div class="hd"><span class="n">01</span><h2>LOGO SYSTEM</h2><span class="rule"></span><span class="meta">MARK · LOCKUPS · PALETTE · TYPE</span></div>
  {LOGO_BOARD}
</section>

<section class="board" id="b-polo">
  <div class="hd"><span class="n">02</span><h2>TEAM POLO</h2><span class="rule"></span><span class="meta">BLACK PIQUÉ · DOUBLE GOLD TIPPING</span></div>
  <div class="pair">
    <figure><span class="lbl">FRONT</span>{polo_front()}</figure>
    <figure><span class="lbl">BACK</span>{polo_back()}</figure>
  </div>
  <div class="tiles">
    {tile("LEFT CHEST", EMBROIDERY, "3.5in EMBROIDERY")}
    {tile("COLLAR + NECK LABEL", COLLAR, "WOVEN GOLD")}
    {tile("SLEEVE", CUFF, "1.25in MARK")}
    {tile("BACK YOKE", BACKPRINT, "11in SCREEN PRINT")}
  </div>
</section>

<section class="board" id="b-longsleeve">
  <div class="hd"><span class="n">03</span><h2>CREW LONG SLEEVE</h2><span class="rule"></span><span class="meta">HEAVYWEIGHT COTTON · 2-INK PRINT</span></div>
  <div class="pair">
    <figure><span class="lbl">FRONT</span>{ls_front()}</figure>
    <figure><span class="lbl">BACK</span>{ls_back()}</figure>
  </div>
  <div class="tiles">
    {tile("LEFT CHEST", EMBROIDERY, "3.5in PRINT")}
    {tile("RIGHT SLEEVE", SLEEVE_WORD, "VERTICAL WORDMARK")}
    {tile("LEFT SLEEVE", SLEEVE_STACK, "SERVICE ICONS")}
    {tile("BACK PRINT", LS_BACKPRINT, "12in · LINE-ART HOME")}
  </div>
</section>

<section class="board" id="b-banner">
  <div class="hd"><span class="n">04</span><h2>JOBSITE BANNER</h2><span class="rule"></span><span class="meta">6 × 2 FT · 13oz VINYL</span></div>
  {banner()}
  <p class="note"><b>WHY IT WORKS —</b> PHONE NUMBER IS NOW THE LOUDEST THING AFTER THE NAME · READS FROM THE STREET · LINE-ART HOME PRINTS CLEAN (NO BLURRY PHOTO)</p>
</section>

<section class="board" id="b-card">
  <div class="hd"><span class="n">05</span><h2>BUSINESS CARD</h2><span class="rule"></span><span class="meta">3.5 × 2 IN · 32pt · GOLD FOIL</span></div>
  <div class="cards">
    <div>{card_front()}<p>FRONT — SPOT-UV MARK WATERMARK · FOIL BORDER</p></div>
    <div>{card_back()}<p>BACK — CONTACT · SERVICE AREA · VALUES BAR</p></div>
  </div>
</section>
</body></html>"""

OUT.write_text(HTML)
print("wrote", OUT, len(HTML), "bytes")
