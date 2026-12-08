import os
import shutil
import subprocess
import tempfile
import pymupdf
from PIL import Image

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
MEDIA_DIR = r"d:\Antigravity projects\hager uncle project\portfolio-site\public\media"
DELIVERABLES_DIR = r"d:\Antigravity projects\hager uncle project\deliverables"

PDF_NAME = "Moataz_Abdelaziz_Cinematography_Portfolio.pdf"
SITE_URL = os.environ.get(
    "PORTFOLIO_SITE_URL",
    "https://moataz-abdelaziz-portfolio.azizcinema.workers.dev",
).strip()
TMP_JPG_DIR = None


def m(rel: str) -> str:
    if TMP_JPG_DIR:
        jpg_rel = os.path.splitext(rel)[0] + ".jpg"
        jpg_path = os.path.join(TMP_JPG_DIR, jpg_rel)
        if os.path.exists(jpg_path):
            return "file:///" + jpg_path.replace("\\", "/")
    return "file:///" + os.path.join(MEDIA_DIR, rel).replace("\\", "/")


def prepare_temp_jpegs(tmp_dir: str) -> None:
    """Export downscaled high-quality JPEGs so headless Chrome keeps PDF file size crisp and compact (~2-4 MB)."""
    for root, _, files in os.walk(MEDIA_DIR):
        for fname in files:
            if not fname.lower().endswith((".webp", ".png", ".jpg", ".jpeg")):
                continue
            src = os.path.join(root, fname)
            rel = os.path.relpath(src, MEDIA_DIR)
            dst = os.path.join(tmp_dir, os.path.splitext(rel)[0] + ".jpg")
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            with Image.open(src) as im:
                if im.mode in ("RGBA", "LA", "P"):
                    bg = Image.new("RGB", im.size, (8, 8, 10))
                    im_rgba = im.convert("RGBA")
                    bg.paste(im_rgba, mask=im_rgba.split()[-1])
                    im = bg
                elif im.mode != "RGB":
                    im = im.convert("RGB")
                if im.width > 1400:
                    new_h = max(1, round(im.height * (1400 / im.width)))
                    im = im.resize((1400, new_h), Image.Resampling.LANCZOS)
                im.save(dst, "JPEG", quality=85, optimize=True, progressive=True)


def build_html() -> str:
    site_chip = (
        f'<div class="contact-row"><span>Portfolio</span><a href="{SITE_URL}">{SITE_URL}</a></div>'
        if SITE_URL
        else ""
    )

    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Moataz Abdelaziz — Cinematography Portfolio</title>
<style>
  @page {{
    size: 13.333in 7.5in;
    margin: 0;
  }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    background: #08080A;
    color: #F2EFE9;
    font-family: "Segoe UI", Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}
  .slide {{
    width: 13.333in;
    height: 7.5in;
    position: relative;
    overflow: hidden;
    background: #08080A;
    page-break-after: always;
    break-after: page;
    padding: 0.55in 0.65in;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .slide:last-child {{
    page-break-after: auto;
    break-after: auto;
  }}
  .serif {{
    font-family: Georgia, "Times New Roman", serif;
    font-weight: 400;
  }}
  .mono {{
    font-family: Consolas, "Courier New", monospace;
  }}
  .gold {{ color: #C9A96E; }}
  .muted {{ color: #96938C; }}
  .topbar {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(255,255,255,0.09);
    padding-bottom: 10px;
    font-size: 9pt;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }}
  .footerbar {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(255,255,255,0.09);
    padding-top: 8px;
    font-size: 8pt;
    color: #96938C;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }}
  .cover-slide {{
    padding: 0;
  }}
  .cover-bg {{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.58;
  }}
  .cover-scrim {{
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(8,8,10,0.95) 0%, rgba(8,8,10,0.78) 46%, rgba(8,8,10,0.22) 100%);
  }}
  .cover-content {{
    position: relative;
    z-index: 2;
    height: 100%;
    padding: 0.65in 0.75in;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .pill {{
    display: inline-block;
    border: 1px solid rgba(201,169,110,0.45);
    background: rgba(201,169,110,0.12);
    color: #C9A96E;
    padding: 4px 10px;
    font-size: 8.5pt;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    border-radius: 2px;
  }}
  .grid-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }}
  .grid-3 {{ display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }}
  .grid-12 {{ display: grid; grid-template-columns: repeat(12, 1fr); gap: 22px; }}
  .card {{
    background: #111115;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 3px;
    padding: 18px;
  }}
  .frame-box {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 2px;
    display: block;
  }}
  a {{
    color: #C9A96E;
    text-decoration: none;
  }}
  .btn-link {{
    display: inline-block;
    border: 1px solid rgba(201,169,110,0.5);
    background: rgba(201,169,110,0.1);
    color: #F2EFE9;
    padding: 6px 12px;
    font-size: 8.5pt;
    border-radius: 2px;
    margin-right: 8px;
    margin-top: 6px;
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-size: 8.2pt;
  }}
  th {{
    text-align: left;
    color: #C9A96E;
    font-size: 7.5pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    border-bottom: 1px solid rgba(255,255,255,0.14);
    padding: 6px 8px;
  }}
  td {{
    padding: 5.5px 8px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    color: #EAE6DF;
  }}
  .contact-row {{
    display: flex;
    justify-content: space-between;
    padding: 9px 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    font-size: 10pt;
  }}
</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="slide cover-slide">
  <img class="cover-bg" src="{m('dp/boy-and-girl-02.webp')}" />
  <div class="cover-scrim"></div>
  <div class="cover-content">
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span class="mono gold" style="font-size:9pt; letter-spacing:0.22em;">01 — PORTFOLIO</span>
      <span class="mono muted" style="font-size:9pt; letter-spacing:0.16em;">DUBAI, UAE · AVAILABLE FOR US &amp; INTERNATIONAL OPPORTUNITIES</span>
    </div>
    <div style="max-width:6.4in;">
      <span class="pill mono">Cinematographer · Director of Photography · Camera Dept</span>
      <h1 class="serif" style="font-size:58pt; line-height:0.96; margin:18px 0 16px 0; color:#F2EFE9;">
        Moataz<br/>Abdelaziz
      </h1>
      <p style="font-size:12pt; line-height:1.55; color:#D5D0C7; max-width:5.3in;">
        18+ years of narrative, commercial, live broadcast, and Netflix Original production experience across the UAE, Saudi Arabia, and Egypt.
      </p>
      <div style="margin-top:24px; display:flex; gap:28px; border-top:1px solid rgba(255,255,255,0.15); padding-top:16px;">
        <div><div class="serif" style="font-size:20pt;">18+ Yrs</div><div class="mono muted" style="font-size:7.5pt;">ON-SET CRAFT</div></div>
        <div><div class="serif" style="font-size:20pt;">5 DP Credits</div><div class="mono muted" style="font-size:7.5pt;">2026 UAE SLATE</div></div>
        <div><div class="serif" style="font-size:20pt;">2 Netflix</div><div class="mono muted" style="font-size:7.5pt;">ORIGINALS (1ST AC)</div></div>
        <div><div class="serif" style="font-size:20pt;">RGU Nominee</div><div class="mono muted" style="font-size:7.5pt;">SCOTLAND PREMIERE</div></div>
      </div>
    </div>
    <div class="mono muted" style="display:flex; justify-content:space-between; font-size:8.5pt;">
      <span>SELECTED WORKS 2012 – 2026</span>
      <span>moataz.abdelaziz8@gmail.com · +971 54 449 7319</span>
    </div>
  </div>
</section>

<!-- PAGE 2: ABOUT & POSITIONING -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">01 — PROFILE &amp; POSITIONING</span>
    <span class="muted">MOATAZ ABDELAZIZ</span>
  </div>
  <div class="grid-12" style="align-items:stretch; flex:1; margin:18px 0;">
    <div style="grid-column:span 6; display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <h2 class="serif" style="font-size:32pt; line-height:1.08; margin-bottom:16px;">
          Visual Storytelling Grounded in Camera Department Precision
        </h2>
        <p style="font-size:10.5pt; line-height:1.65; color:#C9C4BC; margin-bottom:12px;">
          Based in Dubai with 18+ years across feature films, television drama, commercial campaigns, live broadcast coverage, and digital productions in the UAE, Saudi Arabia, and Egypt.
        </p>
        <p style="font-size:10.5pt; line-height:1.65; color:#C9C4BC; margin-bottom:12px;">
          Distinct separation of roles: leading lighting, framing, and visual direction as Director of Photography on 2026 Abu Dhabi &amp; Dubai institutional campaigns and narrative drama, paired with technical command as 1st AC / Focus Puller and Camera Operator on Netflix Originals and prime-time series.
        </p>
      </div>
      <div style="display:flex; gap:14px; align-items:stretch;">
        <div style="width:1.38in; height:1.42in; shrink:0; flex-shrink:0; border:1px solid rgba(201,169,110,0.4); border-radius:2px; overflow:hidden; background:#08080A;">
          <img style="width:100%; height:100%; object-fit:cover; object-position:center top; display:block;" src="{m('portrait/moataz-abdelaziz.webp')}" />
        </div>
        <div class="card" style="flex:1;">
          <div class="mono gold" style="font-size:8pt; letter-spacing:0.16em; margin-bottom:6px;">EDUCATION &amp; LANGUAGES</div>
          <div style="font-size:10.2pt; font-weight:600;">Bachelor’s Degree in Filmmaking and Cinematography</div>
          <div class="muted" style="font-size:9pt; margin-top:2px;">Egyptian Academy of Arts — High Cinema Institute · Graduated May 2019</div>
          <div style="font-size:9pt; margin-top:7px;"><strong>Languages:</strong> Arabic (Native) &nbsp;|&nbsp; English (Upper-Intermediate B2)</div>
        </div>
      </div>
    </div>
    <div style="grid-column:span 6; display:flex; flex-direction:column; gap:14px;">
      <div class="card" style="flex:1;">
        <div class="mono gold" style="font-size:8pt; letter-spacing:0.16em; margin-bottom:10px;">CAMERA SYSTEMS &amp; ECOSYSTEMS</div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
          <div style="border:1px solid rgba(255,255,255,0.08); padding:8px 10px;"><strong class="mono">ARRI</strong><div class="muted" style="font-size:8pt;">Digital Cinema</div></div>
          <div style="border:1px solid rgba(255,255,255,0.08); padding:8px 10px;"><strong class="mono">PANAVISION</strong><div class="muted" style="font-size:8pt;">Cinema Systems</div></div>
          <div style="border:1px solid rgba(255,255,255,0.08); padding:8px 10px;"><strong class="mono">RED</strong><div class="muted" style="font-size:8pt;">Large Format</div></div>
          <div style="border:1px solid rgba(255,255,255,0.08); padding:8px 10px;"><strong class="mono">SONY</strong><div class="muted" style="font-size:8pt;">Cinema &amp; Live</div></div>
          <div style="border:1px solid rgba(255,255,255,0.08); padding:8px 10px;"><strong class="mono">BLACKMAGIC</strong><div class="muted" style="font-size:8pt;">Cinema Line</div></div>
          <div style="border:1px solid rgba(255,255,255,0.08); padding:8px 10px;"><strong class="mono">DJI / CANON</strong><div class="muted" style="font-size:8pt;">Gimbal &amp; EOS</div></div>
        </div>
      </div>
      <div class="card">
        <div class="mono gold" style="font-size:8pt; letter-spacing:0.16em; margin-bottom:6px;">CORE COMPETENCIES</div>
        <div style="font-size:9.3pt; line-height:1.55; color:#D5D0C7;">
          Director of Photography (DoP) · Cinematography &amp; Visual Storytelling · Multi-Camera Operation · 1st AC / Focus Pulling · Studio &amp; Location Lighting Design · Equipment Ordering &amp; Prep · On-Set Problem-Solving
        </div>
      </div>
      <div class="card">
        <div class="mono gold" style="font-size:8pt; letter-spacing:0.16em; margin-bottom:6px;">AI &amp; PRE-VISUALIZATION WORKFLOWS</div>
        <div style="font-size:9.2pt; line-height:1.5; color:#C9C4BC;">
          Pre-shoot mood boards, lighting references &amp; camera movement exploration using Google Veo 3.1, Seedance 2.5, Kling AI 3.0, Higgsfield AI, Google Nano Banana, and Gemini.
        </div>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>CINEMATOGRAPHY PORTFOLIO</span><span>02 / 14</span></div>
</section>

<!-- PAGE 3: DP — BOY AND GIRL (SPREAD 1) -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">02 — DIRECTOR OF PHOTOGRAPHY</span>
    <span class="muted">BOY AND GIRL (2021) · MINI-DRAMA</span>
  </div>
  <div class="grid-12" style="flex:1; margin:16px 0; align-items:stretch; min-height:0;">
    <div style="grid-column:span 4; display:flex; flex-direction:column; justify-content:space-between; min-height:0;">
      <div>
        <span class="pill mono">Director of Photography</span>
        <h2 class="serif" style="font-size:34pt; margin:14px 0 6px 0;">Boy and Girl</h2>
        <div class="mono muted" style="font-size:9pt;">2021 · Mini-Drama · Dir. Shady Khalaf</div>
        <p style="font-size:10pt; line-height:1.6; color:#C9C4BC; margin-top:16px;">
          Narrative mini-drama photographed entirely as Director of Photography. Designed motivated practical interior lighting mixing warm tungsten accents with cool architectural shadows.
        </p>
      </div>
      <div>
        <div style="border-left:2px solid #C9A96E; padding-left:12px; margin-bottom:14px;">
          <div class="mono gold" style="font-size:8pt;">VISUAL APPROACH</div>
          <div style="font-size:9.2pt; color:#C9C4BC; margin-top:4px;">Layered foreground/background staging, soft window-key daylight balance, and intimate two-hander lens framing.</div>
        </div>
        <a class="btn-link mono" href="https://drive.google.com/file/d/1V9pRx4gzqiNy_lmDscIJpprX7qy0DGNG/view?usp=sharing">Watch Trailer (Google Drive) ↗</a>
      </div>
    </div>
    <div style="grid-column:span 8; display:grid; grid-template-rows:minmax(0, 1.15fr) minmax(0, 0.85fr); gap:12px; height:5.45in; min-height:0;">
      <div style="overflow:hidden; min-height:0; height:100%;"><img class="frame-box" src="{m('dp/boy-and-girl-06.webp')}" /></div>
      <div class="grid-2" style="gap:12px; min-height:0; height:100%;">
        <div style="overflow:hidden; min-height:0; height:100%;"><img class="frame-box" src="{m('dp/boy-and-girl-04.webp')}" /></div>
        <div style="overflow:hidden; min-height:0; height:100%;"><img class="frame-box" src="{m('dp/boy-and-girl-08.webp')}" /></div>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>BOY AND GIRL — SELECTED DP FRAMES (1/3)</span><span>03 / 14</span></div>
</section>

<!-- PAGE 4: DP — BOY AND GIRL (SPREAD 2) -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">02 — DIRECTOR OF PHOTOGRAPHY</span>
    <span class="muted">BOY AND GIRL (2021) · DAYLIGHT &amp; INTIMATE INTERIORS</span>
  </div>
  <div class="grid-2" style="flex:1; margin:16px 0; grid-template-rows:1fr 1fr; gap:14px;">
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-11.webp')}" /></div>
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-10.webp')}" /></div>
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-12.webp')}" /></div>
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-05.webp')}" /></div>
  </div>
  <div class="footerbar mono"><span>BOY AND GIRL — SELECTED DP FRAMES (2/3)</span><span>04 / 14</span></div>
</section>

<!-- PAGE 5: DP — BOY AND GIRL (SPREAD 3) -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">02 — DIRECTOR OF PHOTOGRAPHY</span>
    <span class="muted">BOY AND GIRL (2021) · CHARACTER PORTRAITURE</span>
  </div>
  <div class="grid-2" style="flex:1; margin:16px 0; grid-template-rows:1fr 1fr; gap:14px;">
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-07.webp')}" /></div>
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-09.webp')}" /></div>
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-01.webp')}" /></div>
    <div style="overflow:hidden;"><img class="frame-box" src="{m('dp/boy-and-girl-03.webp')}" /></div>
  </div>
  <div class="footerbar mono"><span>BOY AND GIRL — SELECTED DP FRAMES (3/3)</span><span>05 / 14</span></div>
</section>

<!-- PAGE 6: DP — DIFFERENT PROPORTIONS (2016) -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">02 — DIRECTOR OF PHOTOGRAPHY · FESTIVAL RECOGNITION</span>
    <span class="muted">DIFFERENT PROPORTIONS (2016)</span>
  </div>
  <div class="grid-12" style="flex:1; margin:18px 0; align-items:center;">
    <div style="grid-column:span 7; height:4.7in; background:#08080A;">
      <img class="frame-box" style="object-fit:contain; background:#08080A;" src="{m('dp/different-proportions.webp')}" />
    </div>
    <div style="grid-column:span 5; display:flex; flex-direction:column; gap:14px;">
      <span class="pill mono">International Festival Nominee</span>
      <h2 class="serif" style="font-size:34pt; line-height:1.05;">Different Proportions</h2>
      <div class="mono muted" style="font-size:9pt;">Director of Photography, Co-Director &amp; Co-Producer · 2016</div>
      <p style="font-size:10pt; line-height:1.6; color:#C9C4BC;">
        Short narrative film selected as a <strong>Best Short Movie Nominee</strong> at the RGU Film Festival and premiered at <strong>Belmont Filmhouse, Aberdeen, Scotland (2017)</strong>, as well as Semi-Finalist at AM Egypt Film Festival.
      </p>
      <div class="card">
        <div class="mono gold" style="font-size:8pt; margin-bottom:6px;">SCREENING &amp; VERIFICATION LINKS</div>
        <a class="btn-link mono" href="https://www.imdb.com/title/tt9309532/?ref_=ext_shr_wts">IMDb (tt9309532) ↗</a>
        <a class="btn-link mono" href="https://vimeo.com/197822854">Vimeo (Pass: 1425) ↗</a>
        <a class="btn-link mono" href="https://www.facebook.com/story.php?story_fbid=1317398495019280&id=452322214860250">Festival Trailer ↗</a>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>DIFFERENT PROPORTIONS — FAR' AHGAM</span><span>06 / 14</span></div>
</section>

<!-- PAGE 7: DP — 2026 UAE SLATE -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">02 — DIRECTOR OF PHOTOGRAPHY · 2026 UAE SLATE</span>
    <span class="muted">ABU DHABI &amp; DUBAI PRODUCTIONS</span>
  </div>
  <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
    <h2 class="serif" style="font-size:30pt; margin-bottom:18px;">2026 UAE Institutional, Commercial &amp; Live Broadcast DP Credits</h2>
    <div class="grid-3" style="gap:16px;">
      <div class="card">
        <div class="mono gold" style="font-size:8.5pt;">01 · DOCUMENTARY SERIES · 2026</div>
        <h3 class="serif" style="font-size:18pt; margin:10px 0 6px 0;">Family Frame — Year of Family</h3>
        <div class="mono" style="font-size:8.5pt; color:#C9A96E;">Creative Media Authority — Abu Dhabi</div>
        <p class="muted" style="font-size:9pt; margin-top:8px; line-height:1.5;">Short documentary episodes celebrating the UAE Year of Family. Role: Director of Photography.</p>
      </div>
      <div class="card">
        <div class="mono gold" style="font-size:8.5pt;">02 · COMMERCIAL CAMPAIGN · 2026</div>
        <h3 class="serif" style="font-size:18pt; margin:10px 0 6px 0;">Department of Culture &amp; Tourism</h3>
        <div class="mono" style="font-size:8.5pt; color:#C9A96E;">DCT Abu Dhabi</div>
        <p class="muted" style="font-size:9pt; margin-top:8px; line-height:1.5;">Cultural and tourism brand commercial photographed on location in Abu Dhabi. Role: Director of Photography.</p>
      </div>
      <div class="card">
        <div class="mono gold" style="font-size:8.5pt;">03 · COMMERCIAL CAMPAIGN · 2026</div>
        <h3 class="serif" style="font-size:18pt; margin:10px 0 6px 0;">Abu Dhabi Film Commission</h3>
        <div class="mono" style="font-size:8.5pt; color:#C9A96E;">Abu Dhabi Film Commission</div>
        <p class="muted" style="font-size:9pt; margin-top:8px; line-height:1.5;">Official film commission commercial campaign. Role: Director of Photography.</p>
      </div>
      <div class="card">
        <div class="mono gold" style="font-size:8.5pt;">04 · LIVE BROADCAST · 2026</div>
        <h3 class="serif" style="font-size:18pt; margin:10px 0 6px 0;">Eid Al Etihad 55th Celebration "LIVE"</h3>
        <div class="mono" style="font-size:8.5pt; color:#C9A96E;">Dubai Media Inc. (Media Center)</div>
        <p class="muted" style="font-size:9pt; margin-top:8px; line-height:1.5;">Special live broadcast coverage for the 55th UAE National Day celebration. Role: Director of Photography.</p>
      </div>
      <div class="card">
        <div class="mono gold" style="font-size:8.5pt;">05 · COMMERCIAL CAMPAIGN · 2026</div>
        <h3 class="serif" style="font-size:18pt; margin:10px 0 6px 0;">Eid Al Etihad 55th Celebration</h3>
        <div class="mono" style="font-size:8.5pt; color:#C9A96E;">Rominds Productions</div>
        <p class="muted" style="font-size:9pt; margin-top:8px; line-height:1.5;">National celebration commercial campaign photographed across the UAE. Role: Director of Photography.</p>
      </div>
      <div class="card" style="background:#0C0C10;">
        <div class="mono gold" style="font-size:8.5pt;">2ND UNIT DP · 2017</div>
        <h3 class="serif" style="font-size:18pt; margin:10px 0 6px 0;">Welad Tesaa (Sisters)</h3>
        <div class="mono" style="font-size:8.5pt; color:#C9A96E;">Dir. Ahmed Shafik</div>
        <p class="muted" style="font-size:9pt; margin-top:8px; line-height:1.5;">Camera Operator &amp; Second Unit Director of Photography on prime-time Egyptian drama.</p>
        <a class="btn-link mono" style="margin-top:10px;" href="https://www.youtube.com/watch?v=x4RdER8zNto&t=34m13s">Broadcast Credit ↗</a>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>2026 ABU DHABI &amp; DUBAI DP CREDITS</span><span>07 / 14</span></div>
</section>

<!-- PAGE 8: CAMERA DEPT — NETFLIX ORIGINALS -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">03 — CAMERA DEPARTMENT EXPERIENCE</span>
    <span class="muted">2025 NETFLIX ORIGINAL PRODUCTIONS</span>
  </div>
  <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
    <h2 class="serif" style="font-size:32pt; margin-bottom:8px;">Netflix Original Productions (2025)</h2>
    <p class="muted" style="font-size:10.5pt; margin-bottom:22px;">
      First Assistant Camera (1st AC / Focus Puller) across scripted feature and unscripted multi-camera reality environments in Saudi Arabia and the UAE.
    </p>
    <div class="grid-2" style="gap:22px;">
      <div class="card" style="padding:28px; border-color:rgba(229,9,20,0.35); display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="mono" style="background:rgba(229,9,20,0.18); color:#ff6b73; padding:4px 10px; font-size:8.5pt;">NETFLIX ORIGINAL</span>
            <span class="mono gold" style="font-size:8.5pt;">RELEASED · NETFLIX</span>
          </div>
          <h3 class="serif" style="font-size:30pt; margin:20px 0 8px 0;">Almahaytia</h3>
          <div class="mono gold" style="font-size:10pt;">Role: Focus Puller (1st AC) · 2025</div>
          <p class="muted" style="font-size:10pt; margin-top:14px; line-height:1.6;">
            <strong>Production House:</strong> Ideation Studios<br/>
            <strong>Location:</strong> Riyadh, Saudi Arabia<br/>
            <strong>Format:</strong> Feature Film
          </p>
        </div>
        <div style="margin-top:14px;">
          <a class="btn-link mono" href="https://www.imdb.com/title/tt43738050/">IMDb (tt43738050) ↗</a>
        </div>
      </div>
      <div class="card" style="padding:28px; border-color:rgba(229,9,20,0.35); display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="mono" style="background:rgba(229,9,20,0.18); color:#ff6b73; padding:4px 10px; font-size:8.5pt;">NETFLIX ORIGINAL</span>
            <span class="mono gold" style="font-size:8.5pt;">RELEASED · NETFLIX</span>
          </div>
          <h3 class="serif" style="font-size:30pt; margin:20px 0 8px 0;">Love Is Blind: Habibi — Season 2</h3>
          <div class="mono gold" style="font-size:10pt;">Role: Focus Puller (1st AC) · 2025</div>
          <p class="muted" style="font-size:10pt; margin-top:14px; line-height:1.6;">
            <strong>Format:</strong> Unscripted Multi-Camera Reality Series<br/>
            <strong>Location:</strong> Dubai, United Arab Emirates<br/>
            <strong>Scope:</strong> Multi-camera focus pulling in live unscripted setups
          </p>
        </div>
        <div style="margin-top:14px;">
          <a class="btn-link mono" href="https://www.imdb.com/title/tt31408266/episodes/?season=2&ref_=tt_eps_sn_2">IMDb Season 2 (tt31408266) ↗</a>
        </div>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>NETFLIX ORIGINALS — 1ST AC / FOCUS PULLER</span><span>08 / 14</span></div>
</section>

<!-- PAGE 9: CAMERA DEPT — THE ADVENTUROUS FIVE -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">03 — CAMERA DEPARTMENT · CAMERA OPERATOR</span>
    <span class="muted">THE ADVENTUROUS FIVE (2020)</span>
  </div>
  <div class="grid-12" style="flex:1; margin:18px 0; align-items:center;">
    <div style="grid-column:span 8; height:4.8in; background:#08080A;">
      <img class="frame-box" style="object-fit:contain; background:#08080A;" src="{m('camera/adventurous-five.webp')}" />
    </div>
    <div style="grid-column:span 4; display:flex; flex-direction:column; gap:14px;">
      <span class="pill mono">Camera Operator</span>
      <h2 class="serif" style="font-size:32pt; line-height:1.05;">The Adventurous Five</h2>
      <div class="mono muted" style="font-size:9pt;">2020 · Television Series · Dir. Seif Youssef</div>
      <p style="font-size:10pt; line-height:1.6; color:#C9C4BC;">
        Period adventure series adapted from Mahmoud Salem's classic novels (script by Joseph Fawzy). Served as Camera Operator on atmospheric night exterior and period studio sequences.
      </p>
      <div>
        <a class="btn-link mono" href="https://www.youtube.com/watch?v=wXJV4mPm3bw">Watch Official Trailer ↗</a>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>THE ADVENTUROUS FIVE — CAMERA OPERATOR</span><span>09 / 14</span></div>
</section>

<!-- PAGE 10: VERIFIED BROADCAST CREDITS (1/2) -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">03 — VERIFIED BROADCAST &amp; THEATRICAL CREDITS (1/2)</span>
    <span class="muted">ON-SCREEN CREDIT DOCUMENTATION</span>
  </div>
  <div class="grid-3" style="flex:1; margin:14px 0; grid-template-rows:1fr 1fr; gap:14px;">
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/derwila-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Derwila (2024)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller (2nd Unit) · <a href="https://www.youtube.com/watch?v=faw7MwvDHe0">Trailer ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/secret-file-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Secret File (2022)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://shahid.mbc.net/ar/series/%D9%85%D9%84%D9%81-%D8%B3%D8%B1%D9%8A-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-1/season-935629-935630">Shahid ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/gamgoum-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Gamgoum &amp; Bimbim (2020)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · Dir. Eslam Khairy</div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/shash-x-kotn-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Shash X Kotn (2017)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://youtu.be/of6qnS27WJs?si=cu47HELLgzu_bAIv&t=74">Trailer ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/case-g-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Case G / Al Hala Gem (2017)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://www.youtube.com/watch?v=bsykNNSjKDA&t=1m31s">Credits ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/younis-camera-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Younis Weld Fada (2016)</div>
        <div class="mono muted" style="font-size:8pt;">Camera Operator &amp; Focus Puller · <a href="https://www.youtube.com/watch?v=G4N7OpaatAE&t=2m57s">Credits ↗</a></div>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>ON-SCREEN CREDITS: MOATAZ ABDELAZIZ (معتز عبد العزيز)</span><span>10 / 14</span></div>
</section>

<!-- PAGE 11: VERIFIED BROADCAST CREDITS (2/2) -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">03 — VERIFIED BROADCAST &amp; THEATRICAL CREDITS (2/2)</span>
    <span class="muted">ON-SCREEN CREDIT DOCUMENTATION</span>
  </div>
  <div class="grid-3" style="flex:1; margin:14px 0; grid-template-rows:1fr 1fr; gap:14px;">
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/youmiat-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Youmiat Zouga Mafrousa (2015)</div>
        <div class="mono muted" style="font-size:8pt;">Camera Operator · <a href="https://www.youtube.com/watch?v=4y0Zhmr9F_8&list=PLaCGDH6_Ev57WkFvfLJuxEPH0CcG-Hlwu&index=18&t=2m50s">Credits ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/entering-forbidden-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Entering the Forbidden (2015)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://www.youtube.com/watch?v=IU0xBETLz40&t=2m12s">Credits ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/spectrum-colors-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Spectrum Colors (2015)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://www.youtube.com/watch?v=nFNk-2V6xH8&t=2m34s">Credits ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/upper-egyptian-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">An Upper Egyptian (2014)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://www.youtube.com/watch?v=Sy1GWnDkas0">Credits ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/disengagement-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Disengagement (2013)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://www.youtube.com/watch?v=f8LiT3QpEoY">Trailer ↗</a></div>
      </div>
    </div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
      <img style="width:100%; height:1.75in; object-fit:cover; border-radius:2px;" src="{m('credits/qalb-el-asad-credit.webp')}" />
      <div style="margin-top:8px;">
        <div class="serif" style="font-size:14pt;">Qalb El-Asad (2013) &amp; Sister Therese (2012)</div>
        <div class="mono muted" style="font-size:8pt;">Focus Puller · <a href="https://youtu.be/HzHz39CSRvQ?si=k5jf1MaBpDcZGjlZ&t=2665">Sister Therese ↗</a></div>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>VERIFIED BROADCAST &amp; THEATRICAL CREDITS</span><span>11 / 14</span></div>
</section>

<!-- PAGE 12: COMMERCIAL CAMPAIGNS -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">04 — SELECTED COMMERCIAL &amp; INSTITUTIONAL CAMPAIGNS</span>
    <span class="muted">UAE &amp; REGIONAL BRAND WORK</span>
  </div>
  <div class="grid-12" style="flex:1; margin:16px 0;">
    <div class="card" style="grid-column:span 8;">
      <div class="mono gold" style="font-size:8.5pt; margin-bottom:10px;">2025 COMMERCIAL CAMPAIGNS · DUBAI &amp; ABU DHABI, UAE (FOCUS PULLER / 1ST AC)</div>
      <table>
        <thead><tr><th>Brand / Campaign</th><th>Agency / Production</th><th>Location</th></tr></thead>
        <tbody>
          <tr><td><strong>Dubai Holding</strong></td><td>M+C Saatchi Middle East</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>RTA — 20 Years Celebration</strong></td><td>Social Eyez</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>TAMM Application — Abu Dhabi Government</strong></td><td>Social Eyez</td><td>Abu Dhabi / Dubai</td></tr>
          <tr><td><strong>du — Commercial Campaign</strong></td><td>Social Eyez</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>McDonald’s — Mac Crunch Campaign</strong></td><td>Let’s Vibe Social</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>Pizza Hut</strong></td><td>Liwa Content Driven</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>Danube Properties</strong></td><td>Pi Events and Production</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>Al Ansari Exchange</strong></td><td>9T Productions</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>Centrepoint Stores</strong></td><td>Feels Production</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>Ohana Developments</strong></td><td>Adsshot</td><td>Dubai, UAE</td></tr>
          <tr><td><strong>Dubai Games</strong></td><td>Social Eyez</td><td>Dubai, UAE</td></tr>
        </tbody>
      </table>
    </div>
    <div style="grid-column:span 4; display:flex; flex-direction:column; gap:14px;">
      <div class="card">
        <div class="mono gold" style="font-size:8.5pt; margin-bottom:8px;">2024 UAE DOCUMENTARIES</div>
        <div style="margin-bottom:12px;">
          <div style="font-weight:600; font-size:10pt;">ICP UAE — Zero Government Bureaucracy Initiatives</div>
          <div class="mono muted" style="font-size:8.5pt;">Role: Camera Operator · UAE</div>
        </div>
        <div>
          <div style="font-weight:600; font-size:10pt;">Sheikh Zayed Grand Mosque Library — Short Documentary</div>
          <div class="mono muted" style="font-size:8.5pt;">Role: Focus Puller · Abu Dhabi, UAE</div>
        </div>
      </div>
      <div class="card" style="flex:1;">
        <div class="mono gold" style="font-size:8.5pt; margin-bottom:8px;">REGIONAL COMMERCIAL ARCHIVE</div>
        <p class="muted" style="font-size:9pt; line-height:1.5; margin-bottom:8px;">
          Camera Operator &amp; Focus Puller across regional TVCs (Bronchicum, Al Maadi) and Marseilia Beach 5 campaign.
        </p>
        <a class="btn-link mono" href="https://www.facebook.com/ahmad.emad.18/videos/3735263876693296">TVC Spot ↗</a>
        <a class="btn-link mono" href="https://www.instagram.com/reel/Cr89kYEvDqL/">Marseilia Reel ↗</a>
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>COMMERCIAL &amp; BRANDED CONTENT</span><span>12 / 14</span></div>
</section>

<!-- PAGE 13: COMPLETE FILMOGRAPHY -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">05 — COMPLETE FILMOGRAPHY INDEX</span>
    <span class="muted">ROLE-SEPARATED PRODUCTION LOG (2012–2026)</span>
  </div>
  <div class="grid-2" style="flex:1; margin:14px 0; gap:18px;">
    <div class="card" style="padding:14px;">
      <div class="mono gold" style="font-size:8pt; margin-bottom:6px;">DIRECTOR OF PHOTOGRAPHY (DP) &amp; 2ND UNIT DP</div>
      <table>
        <thead><tr><th>Year</th><th>Title</th><th>Role</th><th>Client / Location</th></tr></thead>
        <tbody>
          <tr><td>2026</td><td>Family Frame (Doc Series)</td><td>DP</td><td>Creative Media Auth. · UAE</td></tr>
          <tr><td>2026</td><td>DCT Abu Dhabi Campaign</td><td>DP</td><td>DCT Abu Dhabi · UAE</td></tr>
          <tr><td>2026</td><td>Abu Dhabi Film Commission</td><td>DP</td><td>ADFC · UAE</td></tr>
          <tr><td>2026</td><td>Eid Al Etihad 55th "LIVE"</td><td>DP</td><td>Dubai Media Inc. · UAE</td></tr>
          <tr><td>2026</td><td>Eid Al Etihad 55th Campaign</td><td>DP</td><td>Rominds · UAE</td></tr>
          <tr><td>2021</td><td>Boy and Girl (Mini-Drama)</td><td>DP</td><td>Dir. Shady Khalaf · Egypt</td></tr>
          <tr><td>2017</td><td>Welad Tesaa (Sisters)</td><td>Cam Op / 2nd Unit DP</td><td>Dir. Ahmed Shafik · Egypt</td></tr>
          <tr><td>2016</td><td>Different Proportions</td><td>DP / Co-Dir / Co-Prod</td><td>RGU Nominee · Scotland</td></tr>
        </tbody>
      </table>
    </div>
    <div class="card" style="padding:14px;">
      <div class="mono gold" style="font-size:8pt; margin-bottom:6px;">1ST AC / FOCUS PULLER &amp; CAMERA OPERATOR (FILM &amp; TV)</div>
      <table>
        <thead><tr><th>Year</th><th>Title</th><th>Role</th><th>Network / Director</th></tr></thead>
        <tbody>
          <tr><td>2025</td><td>Almahaytia</td><td>Focus Puller</td><td>Netflix · Riyadh, KSA</td></tr>
          <tr><td>2025</td><td>Love Is Blind: Habibi S2</td><td>Focus Puller</td><td>Netflix · Dubai, UAE</td></tr>
          <tr><td>2024</td><td>Derwila (Feature)</td><td>Focus Puller (2nd Unit)</td><td>Dir. Mowad Esmail</td></tr>
          <tr><td>2023</td><td>Sea of Diamonds (Feature)</td><td>Focus Puller</td><td>Dir. Seif Youssef</td></tr>
          <tr><td>2022</td><td>Secret File (Series)</td><td>Focus Puller</td><td>Dir. Hassan Ellbalasy</td></tr>
          <tr><td>2020</td><td>Gamgoum &amp; Bimbim</td><td>Focus Puller</td><td>Dir. Eslam Khairy</td></tr>
          <tr><td>2020</td><td>The Adventurous Five</td><td>Camera Operator</td><td>Dir. Seif Youssef</td></tr>
          <tr><td>2017</td><td>Shash X Kotn / Case G</td><td>Focus Puller</td><td>Farouk / Shawkat</td></tr>
          <tr><td>2016</td><td>Younis Weld Fada</td><td>Cam Op / Focus Puller</td><td>Dir. Ahmed Shafik</td></tr>
          <tr><td>2015</td><td>Youmiat Zouga Mafrousa P1</td><td>Camera Operator</td><td>Dir. Ahmed Nour</td></tr>
          <tr><td>2015</td><td>Entering Forbidden / Spectrum</td><td>Focus Puller</td><td>El Naggar / Hashaad</td></tr>
          <tr><td>12–14</td><td>Upper Egyptian / Disengagement / Qalb El-Asad / Sister Therese</td><td>Focus Puller</td><td>Egypt Feature &amp; TV</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="footerbar mono"><span>COMPLETE FILMOGRAPHY (2012–2026)</span><span>13 / 14</span></div>
</section>

<!-- PAGE 14: CONTACT -->
<section class="slide">
  <div class="topbar mono">
    <span class="gold">05 — CONTACT &amp; REPRESENTATION</span>
    <span class="muted">AVAILABLE FOR US &amp; INTERNATIONAL OPPORTUNITIES</span>
  </div>
  <div class="grid-12" style="flex:1; margin:20px 0; align-items:center;">
    <div style="grid-column:span 7;">
      <span class="pill mono">Direct Booking &amp; Inquiries</span>
      <h2 class="serif" style="font-size:42pt; line-height:1.05; margin:16px 0;">
        Moataz Abdelaziz
      </h2>
      <p class="muted" style="font-size:11pt; line-height:1.6; max-width:5.4in; margin-bottom:24px;">
        Cinematographer, Director of Photography, and Camera Department Professional based in Dubai, UAE. Open to narrative, commercial, editorial, and branded video production roles in the United States and internationally.
      </p>
      <div style="max-width:5.4in;">
        <div class="contact-row"><span class="muted">Email</span><a href="mailto:moataz.abdelaziz8@gmail.com">moataz.abdelaziz8@gmail.com</a></div>
        <div class="contact-row"><span class="muted">Phone / WhatsApp</span><span>+971 54 449 7319</span></div>
        <div class="contact-row"><span class="muted">Instagram</span><a href="https://www.instagram.com/moataz.aziz8">@moataz.aziz8</a></div>
        <div class="contact-row"><span class="muted">Location</span><span>Dubai, United Arab Emirates</span></div>
        {site_chip}
      </div>
    </div>
    <div style="grid-column:span 5; display:flex; align-items:center; justify-content:center;">
      <div style="width:4.2in; height:4.25in; border:1px solid rgba(201,169,110,0.32); border-radius:2px; overflow:hidden; background:#08080A;">
        <img style="width:100%; height:100%; object-fit:cover; object-position:center top; display:block;" src="{m('portrait/moataz-abdelaziz.webp')}" />
      </div>
    </div>
  </div>
  <div class="footerbar mono"><span>MOATAZ ABDELAZIZ — CINEMATOGRAPHER &amp; DIRECTOR OF PHOTOGRAPHY</span><span>14 / 14</span></div>
</section>

</body>
</html>
"""


def main():
    global TMP_JPG_DIR
    os.makedirs(DELIVERABLES_DIR, exist_ok=True)

    pdf_deliv = os.path.join(DELIVERABLES_DIR, PDF_NAME)
    tmp_html = os.path.join(DELIVERABLES_DIR, "_portfolio_pdf_tmp.html")
    TMP_JPG_DIR = tempfile.mkdtemp(prefix="portfolio_pdf_jpg_")
    try:
        prepare_temp_jpegs(TMP_JPG_DIR)
        with open(tmp_html, "w", encoding="utf-8") as f:
            f.write(build_html())

        file_url = "file:///" + tmp_html.replace("\\", "/")
        cmd = [
            CHROME_PATH,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_deliv}",
            file_url,
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            raise RuntimeError(f"Chrome Portfolio PDF failed: {res.stderr}")
    finally:
        if os.path.exists(tmp_html):
            os.remove(tmp_html)
        if TMP_JPG_DIR and os.path.exists(TMP_JPG_DIR):
            shutil.rmtree(TMP_JPG_DIR, ignore_errors=True)
        TMP_JPG_DIR = None

    doc = pymupdf.open(pdf_deliv)
    print(f"Generated Editorial Portfolio PDF: {pdf_deliv} ({len(doc)} pages, {os.path.getsize(pdf_deliv)/1024/1024:.2f} MB)")
    assert 12 <= len(doc) <= 18, f"Expected 12-18 pages, got {len(doc)}"


if __name__ == "__main__":
    main()
