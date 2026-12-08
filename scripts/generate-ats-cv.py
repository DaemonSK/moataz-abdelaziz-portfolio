import os
import shutil
import subprocess
import sys
import pymupdf
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
DELIVERABLES_DIR = r"d:\Antigravity projects\hager uncle project\deliverables"
PUBLIC_DL_DIR = r"d:\Antigravity projects\hager uncle project\portfolio-site\public\downloads"

# Allow passing live site URL via env var or CLI arg once deployed
SITE_URL = os.environ.get("PORTFOLIO_SITE_URL", "").strip()

DOCX_NAME = "Moataz_Abdelaziz_Cinematographer_Resume_ATS.docx"
PDF_NAME = "Moataz_Abdelaziz_Cinematographer_Resume_ATS.pdf"


def add_hyperlink(paragraph, url: str, text: str, font_name="Calibri", font_size=9.5, color_hex="1155CC", underline=True):
    part = paragraph.part
    r_id = part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)

    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    rFonts = OxmlElement("w:rFonts")
    rFonts.set(qn("w:ascii"), font_name)
    rFonts.set(qn("w:hAnsi"), font_name)
    rPr.append(rFonts)

    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(int(font_size * 2)))
    rPr.append(sz)

    color = OxmlElement("w:color")
    color.set(qn("w:val"), color_hex)
    rPr.append(color)

    if underline:
        u = OxmlElement("w:u")
        u.set(qn("w:val"), "single")
        rPr.append(u)

    new_run.append(rPr)
    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)
    return hyperlink


def add_bottom_border(paragraph, color="2B2B2B", size="6"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="{size}" w:space="2" w:color="{color}"/></w:pBdr>'
    )
    pPr.append(pBdr)


def add_section_heading(doc: Document, title: str):
    p = doc.add_paragraph(style="Heading 2")
    p.paragraph_format.space_before = Pt(9)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(title)
    run.font.name = "Calibri"
    run.font.size = Pt(11)
    run.font.bold = True
    run.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    add_bottom_border(p, color="B8B8B8", size="4")
    return p


def add_body_para(doc: Document, text: str, bold_prefix: str = "", space_after: float = 3.0):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.12
    if bold_prefix:
        rb = p.add_run(bold_prefix)
        rb.font.name = "Calibri"
        rb.font.size = Pt(9.8)
        rb.font.bold = True
        rb.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    r = p.add_run(text)
    r.font.name = "Calibri"
    r.font.size = Pt(9.8)
    r.font.color.rgb = RGBColor(0x1F, 0x1F, 0x1F)
    return p


def add_bullet(doc: Document, text: str, bold_prefix: str = "", space_after: float = 2.0):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.12
    if bold_prefix:
        rb = p.add_run(bold_prefix)
        rb.font.name = "Calibri"
        rb.font.size = Pt(9.6)
        rb.font.bold = True
        rb.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    r = p.add_run(text)
    r.font.name = "Calibri"
    r.font.size = Pt(9.6)
    r.font.color.rgb = RGBColor(0x1F, 0x1F, 0x1F)
    return p


def build_docx(dest_path: str):
    doc = Document()

    # US Letter single-column margins
    for sec in doc.sections:
        sec.page_width = Inches(8.5)
        sec.page_height = Inches(11.0)
        sec.top_margin = Inches(0.55)
        sec.bottom_margin = Inches(0.55)
        sec.left_margin = Inches(0.6)
        sec.right_margin = Inches(0.6)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10)
    normal.font.color.rgb = RGBColor(0x1F, 0x1F, 0x1F)

    # Header block inside body (never inside Word header XML so ATS parses 100% reliably)
    p_name = doc.add_paragraph(style="Heading 1")
    p_name.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(1)
    r_name = p_name.add_run("MOATAZ ABDELAZIZ")
    r_name.font.name = "Calibri"
    r_name.font.size = Pt(19)
    r_name.font.bold = True
    r_name.font.color.rgb = RGBColor(0x11, 0x11, 0x11)

    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(3)
    r_title = p_title.add_run(
        "Cinematographer | Director of Photography (DP) | First Assistant Camera (1st AC / Focus Puller)"
    )
    r_title.font.name = "Calibri"
    r_title.font.size = Pt(10.5)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(0x33, 0x33, 0x33)

    p_contact = doc.add_paragraph()
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(6)
    rc1 = p_contact.add_run("Dubai, United Arab Emirates (Open to US & International Relocation)  |  +971 54 449 7319  |  ")
    rc1.font.name = "Calibri"
    rc1.font.size = Pt(9.5)
    add_hyperlink(p_contact, "mailto:moataz.abdelaziz8@gmail.com", "moataz.abdelaziz8@gmail.com")
    rc2 = p_contact.add_run("  |  ")
    rc2.font.name = "Calibri"
    rc2.font.size = Pt(9.5)
    add_hyperlink(p_contact, "https://www.instagram.com/moataz.aziz8", "Instagram: @moataz.aziz8")
    if SITE_URL:
        rc3 = p_contact.add_run("  |  ")
        rc3.font.name = "Calibri"
        rc3.font.size = Pt(9.5)
        add_hyperlink(p_contact, SITE_URL, f"Portfolio: {SITE_URL.replace('https://', '')}")
    add_bottom_border(p_contact, color="222222", size="8")

    # PROFESSIONAL SUMMARY
    add_section_heading(doc, "PROFESSIONAL SUMMARY")
    add_body_para(
        doc,
        "Cinematographer, Director of Photography (DP), and Camera Department Professional based in Dubai with 18+ years of production experience across feature films, television drama, commercial advertising, live broadcast coverage, music videos, and digital content across the UAE, Saudi Arabia, and Egypt. Proven track record serving as Director of Photography on Abu Dhabi and Dubai institutional and broadcast campaigns, alongside extensive technical credits as First Assistant Camera (1st AC / Focus Puller) and Camera Operator on Netflix Original productions and high-volume multi-camera sets. Holds a Bachelor of Arts in Filmmaking and Cinematography from the High Cinema Institute, Egyptian Academy of Arts.",
        space_after=4.0,
    )

    # CORE COMPETENCIES & CAMERA SYSTEMS
    add_section_heading(doc, "CORE COMPETENCIES & CAMERA SYSTEMS")
    add_body_para(
        doc,
        "Director of Photography (DoP) | Cinematography & Visual Storytelling | Camera Operation & Multi-Camera Setups | First Assistant Camera (1st AC) & Focus Pulling | Studio & Location Lighting Design | Camera Department Workflows | Commercial & Branded Content Production | Equipment Ordering, Prep & Testing | On-Set Technical Problem-Solving",
        bold_prefix="Core Competencies: ",
        space_after=2.5,
    )
    add_body_para(
        doc,
        "ARRI, Panavision, RED, Sony, Blackmagic Design, DJI, Canon",
        bold_prefix="Camera Systems: ",
        space_after=2.5,
    )
    add_body_para(
        doc,
        "Google Veo 3.1, Seedance 2.5, Kling AI 3.0, Higgsfield AI (Video Pre-Vis) | Google Nano Banana, Gemini (Visual References & Mood Boards) | ChatGPT, Claude (Production Research)",
        bold_prefix="AI & Pre-Visualization Tools: ",
        space_after=4.0,
    )

    # CHRONOLOGICAL PROFESSIONAL EXPERIENCE (ATS Parser friendly!)
    add_section_heading(doc, "PROFESSIONAL EXPERIENCE")
    add_body_para(
        doc,
        "Freelance — Film, Television, Commercial & Live Broadcast Productions | Dubai, UAE; Riyadh, Saudi Arabia; Cairo, Egypt | 2008 – Present",
        bold_prefix="Director of Photography, Camera Operator & First Assistant Camera (1st AC) | ",
        space_after=2.5,
    )
    exp_bullets = [
        "Lead visual storytelling, lighting design, framing, and camera package decisions as Director of Photography across 2026 UAE government, cultural, and live broadcast productions (Creative Media Authority Abu Dhabi, Department of Culture and Tourism, Abu Dhabi Film Commission, Dubai Media Inc.), as well as narrative drama and festival-nominated cinema.",
        "Execute precision focus pulling (1st AC) and camera operation on multi-camera sets for Netflix Original productions (Almahaytia in Riyadh; Love Is Blind: Habibi Season 2 in Dubai) and major feature films and prime-time television dramas.",
        "Manage camera department workflows including lens/camera prep, equipment ordering and checkout, wireless follow-focus operation, and real-time technical troubleshooting under live broadcast and agency schedules.",
        "Collaborate with international agencies and production houses including M+C Saatchi Middle East, Social Eyez, Ideation Studios, Rominds Productions, and United Media Services across high-profile regional and global commercial campaigns.",
        "Develop AI-assisted cinematic pre-visualization, mood boards, lighting references, and camera movement studies prior to principal photography.",
    ]
    for b in exp_bullets:
        add_bullet(doc, b)

    # SELECTED DIRECTOR OF PHOTOGRAPHY CREDITS (Strictly isolated!)
    add_section_heading(doc, "SELECTED DIRECTOR OF PHOTOGRAPHY (DP) CREDITS")
    dp_credits = [
        ("Family Frame — Short Documentary Episodes (Year of Family)", "Director of Photography | Creative Media Authority — Abu Dhabi, UAE | 2026"),
        ("Department of Culture and Tourism — Commercial Campaign", "Director of Photography | DCT Abu Dhabi, UAE | 2026"),
        ("Abu Dhabi Film Commission — Commercial Campaign", "Director of Photography | Abu Dhabi Film Commission, UAE | 2026"),
        ('Eid Al Etihad 55th Celebration Special Coverage "LIVE"', "Director of Photography | Dubai Media Inc. (Media Center), Dubai, UAE | 2026"),
        ("Eid Al Etihad 55th Celebration Campaign", "Director of Photography | Rominds Productions, UAE | 2026"),
        ("Boy and Girl (Mini-Drama)", "Director of Photography | Dir. Shady Khalaf | Cairo, Egypt | 2021"),
        ("Welad Tesaa (Sisters — TV Series)", "Camera Operator & Second Unit Director of Photography | Dir. Ahmed Shafik | Egypt | 2017"),
        ("Different Proportions (Short Film)", "Director of Photography, Co-Director & Co-Producer | Best Short Nominee, RGU Film Festival; screened at Belmont Filmhouse, Aberdeen, Scotland (2017) | IMDb: tt9309532 | 2016"),
    ]
    for title, meta in dp_credits:
        add_bullet(doc, f" — {meta}", bold_prefix=title)

    # SELECTED CAMERA DEPARTMENT CREDITS
    add_section_heading(doc, "SELECTED CAMERA DEPARTMENT CREDITS (1ST AC / FOCUS PULLER & CAMERA OPERATOR)")
    cam_credits = [
        ("Almahaytia — Netflix Original Production", "Focus Puller (1st AC) | Ideation Studios, Riyadh, Saudi Arabia | 2025"),
        ("Love Is Blind: Habibi (Season 2) — Netflix Original", "Focus Puller (1st AC) | Dubai, UAE | 2025"),
        ("Derwila (Feature Film)", "Focus Puller (Second Unit) | Dir. Mowad Esmail | Egypt | 2024"),
        ("Sea of Diamonds (Feature Film)", "Focus Puller (1st AC) | Dir. Seif Youssef | Egypt | 2023"),
        ("Secret File (TV Series)", "Focus Puller (1st AC) | Dir. Hassan Ellbalasy | Egypt | 2022"),
        ("Gamgoum & Bimbim (TV Series)", "Focus Puller (1st AC) | Dir. Eslam Khairy | Egypt | 2020"),
        ("The Adventurous Five (TV Series)", "Camera Operator | Dir. Seif Youssef | Egypt | 2020"),
        ("Shash X Kotn (TV Series) & Case G (Al Hala Gem, TV Series)", "Focus Puller (1st AC) | Egypt | 2017"),
        ("Younis Weld Fada (TV Series)", "Camera Operator (Eps 8–30) & Focus Puller (Eps 1–7) | Dir. Ahmed Shafik | Egypt | 2016"),
        ("Youmiat Zouga Mafrousa Awy — Part 1 (TV Series)", "Camera Operator | Dir. Ahmed Nour | Egypt | 2015"),
        ("Entering the Forbidden & Spectrum Colors (TV Series)", "Focus Puller (1st AC) | Egypt | 2015"),
        ("An Upper Egyptian (2014), Disengagement (2013), Qalb El-Asad (2013), Sister Therese (2012)", "Focus Puller (1st AC) | Egypt | 2012–2014"),
    ]
    for title, meta in cam_credits:
        add_bullet(doc, f" — {meta}", bold_prefix=title)

    # SELECTED COMMERCIAL & DOCUMENTARY CAMPAIGNS (UAE)
    add_section_heading(doc, "SELECTED COMMERCIAL & DOCUMENTARY CAMPAIGNS (UAE)")
    comm_bullets = [
        ("2025 Commercial Campaigns (Focus Puller / 1st AC, Dubai & Abu Dhabi, UAE): ",
         "Dubai Holding (M+C Saatchi Middle East); RTA — 20 Years Celebration, TAMM Application — Abu Dhabi Government, du, and Dubai Games (Social Eyez); McDonald's Mac Crunch Campaign (Let's Vibe Social); Pizza Hut (Liwa Content Driven); Danube Properties (Pi Events and Production); Al Ansari Exchange (9T Productions); Centrepoint Stores (Feels Production); Ohana Developments (Adsshot)."),
        ("2024 Institutional & Cultural Documentaries (UAE): ",
         "Documenting Zero Government Bureaucracy Initiatives — ICP UAE (Camera Operator); Sheikh Zayed Grand Mosque Library Short Documentary (Focus Puller)."),
    ]
    for bp, txt in comm_bullets:
        add_bullet(doc, txt, bold_prefix=bp)

    # EDUCATION & LANGUAGES
    add_section_heading(doc, "EDUCATION & LANGUAGES")
    add_body_para(
        doc,
        "Egyptian Academy of Arts — High Cinema Institute (Department of Cinematography) | Graduated: May 2019",
        bold_prefix="Bachelor's Degree in Filmmaking and Cinematography | ",
        space_after=2.5,
    )
    add_body_para(
        doc,
        "Arabic (Native)  |  English (Upper-Intermediate B2 — Professional Working Proficiency)",
        bold_prefix="Languages: ",
        space_after=0.0,
    )

    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    doc.save(dest_path)
    print(f"Saved ATS DOCX: {dest_path}")


def build_ats_pdf(pdf_path: str):
    site_link_html = (
        f' &nbsp;|&nbsp; <a href="{SITE_URL}">Portfolio: {SITE_URL.replace("https://", "")}</a>'
        if SITE_URL
        else ""
    )

    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Moataz Abdelaziz — Cinematographer Resume (ATS)</title>
<style>
  @page {{
    size: letter portrait;
    margin: 0.48in 0.56in;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    font-family: Calibri, Arial, Helvetica, sans-serif;
    color: #161616;
    font-size: 9.3pt;
    line-height: 1.32;
    margin: 0;
    padding: 0;
  }}
  h1 {{
    font-size: 17.5pt;
    font-weight: 700;
    letter-spacing: 0.4px;
    margin: 0 0 2px 0;
    color: #0d0d0d;
  }}
  .subtitle {{
    font-size: 9.8pt;
    font-weight: 700;
    color: #2c2c2c;
    margin: 0 0 3px 0;
  }}
  .contact {{
    font-size: 8.9pt;
    color: #222;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #222;
    margin-bottom: 8px;
  }}
  .contact a {{
    color: #1155cc;
    text-decoration: underline;
  }}
  h2 {{
    font-size: 10pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #111;
    border-bottom: 0.8px solid #b5b5b5;
    padding-bottom: 2px;
    margin: 8px 0 4px 0;
    page-break-after: avoid;
    break-after: avoid;
  }}
  p {{
    margin: 0 0 4px 0;
  }}
  .meta-line {{
    margin: 0 0 3px 0;
  }}
  ul {{
    margin: 2px 0 4px 16px;
    padding: 0;
  }}
  li {{
    margin: 0 0 2.2px 0;
  }}
  strong {{
    color: #0f0f0f;
  }}
  .role-header {{
    font-weight: 700;
    margin: 2px 0 3px 0;
  }}
</style>
</head>
<body>
  <h1>MOATAZ ABDELAZIZ</h1>
  <div class="subtitle">Cinematographer | Director of Photography (DP) | First Assistant Camera (1st AC / Focus Puller)</div>
  <div class="contact">
    Dubai, United Arab Emirates (Open to US &amp; International Relocation) &nbsp;|&nbsp; +971 54 449 7319 &nbsp;|&nbsp;
    <a href="mailto:moataz.abdelaziz8@gmail.com">moataz.abdelaziz8@gmail.com</a> &nbsp;|&nbsp;
    <a href="https://www.instagram.com/moataz.aziz8">Instagram: @moataz.aziz8</a>{site_link_html}
  </div>

  <h2>Professional Summary</h2>
  <p>
    Cinematographer, Director of Photography (DP), and Camera Department Professional based in Dubai with 18+ years of production experience across feature films, television drama, commercial advertising, live broadcast coverage, music videos, and digital content across the UAE, Saudi Arabia, and Egypt. Proven track record serving as Director of Photography on Abu Dhabi and Dubai institutional and broadcast campaigns, alongside extensive technical credits as First Assistant Camera (1st AC / Focus Puller) and Camera Operator on Netflix Original productions and high-volume multi-camera sets. Holds a Bachelor of Arts in Filmmaking and Cinematography from the High Cinema Institute, Egyptian Academy of Arts.
  </p>

  <h2>Core Competencies &amp; Camera Systems</h2>
  <p class="meta-line"><strong>Core Competencies:</strong> Director of Photography (DoP) | Cinematography &amp; Visual Storytelling | Camera Operation &amp; Multi-Camera Setups | First Assistant Camera (1st AC) &amp; Focus Pulling | Studio &amp; Location Lighting Design | Camera Department Workflows | Commercial &amp; Branded Content Production | Equipment Ordering, Prep &amp; Testing | On-Set Technical Problem-Solving</p>
  <p class="meta-line"><strong>Camera Systems:</strong> ARRI, Panavision, RED, Sony, Blackmagic Design, DJI, Canon</p>
  <p class="meta-line"><strong>AI &amp; Pre-Visualization Tools:</strong> Google Veo 3.1, Seedance 2.5, Kling AI 3.0, Higgsfield AI (Video Pre-Vis) | Google Nano Banana, Gemini (Visual References &amp; Mood Boards) | ChatGPT, Claude (Production Research)</p>

  <h2>Professional Experience</h2>
  <div class="role-header">Director of Photography, Camera Operator &amp; First Assistant Camera (1st AC) | Freelance — Film, Television, Commercial &amp; Live Broadcast Productions | Dubai, UAE; Riyadh, Saudi Arabia; Cairo, Egypt | 2008 – Present</div>
  <ul>
    <li>Lead visual storytelling, lighting design, framing, and camera package decisions as Director of Photography across 2026 UAE government, cultural, and live broadcast productions (Creative Media Authority Abu Dhabi, Department of Culture and Tourism, Abu Dhabi Film Commission, Dubai Media Inc.), as well as narrative drama and festival-nominated cinema.</li>
    <li>Execute precision focus pulling (1st AC) and camera operation on multi-camera sets for Netflix Original productions (<em>Almahaytia</em> in Riyadh; <em>Love Is Blind: Habibi Season 2</em> in Dubai) and major feature films and prime-time television dramas.</li>
    <li>Manage camera department workflows including lens/camera prep, equipment ordering and checkout, wireless follow-focus operation, and real-time technical troubleshooting under live broadcast and agency schedules.</li>
    <li>Collaborate with international agencies and production houses including M+C Saatchi Middle East, Social Eyez, Ideation Studios, Rominds Productions, and United Media Services across high-profile regional and global commercial campaigns.</li>
    <li>Develop AI-assisted cinematic pre-visualization, mood boards, lighting references, and camera movement studies prior to principal photography.</li>
  </ul>

  <h2>Selected Director of Photography (DP) Credits</h2>
  <ul>
    <li><strong>Family Frame — Short Documentary Episodes (Year of Family)</strong> — Director of Photography | Creative Media Authority — Abu Dhabi, UAE | 2026</li>
    <li><strong>Department of Culture and Tourism — Commercial Campaign</strong> — Director of Photography | DCT Abu Dhabi, UAE | 2026</li>
    <li><strong>Abu Dhabi Film Commission — Commercial Campaign</strong> — Director of Photography | Abu Dhabi Film Commission, UAE | 2026</li>
    <li><strong>Eid Al Etihad 55th Celebration Special Coverage "LIVE"</strong> — Director of Photography | Dubai Media Inc. (Media Center), Dubai, UAE | 2026</li>
    <li><strong>Eid Al Etihad 55th Celebration Campaign</strong> — Director of Photography | Rominds Productions, UAE | 2026</li>
    <li><strong>Boy and Girl (Mini-Drama)</strong> — Director of Photography | Dir. Shady Khalaf | Cairo, Egypt | 2021</li>
    <li><strong>Welad Tesaa (Sisters — TV Series)</strong> — Camera Operator &amp; Second Unit Director of Photography | Dir. Ahmed Shafik | Egypt | 2017</li>
    <li><strong>Different Proportions (Short Film)</strong> — Director of Photography, Co-Director &amp; Co-Producer | Best Short Nominee, RGU Film Festival; screened at Belmont Filmhouse, Aberdeen, Scotland (2017) | IMDb: tt9309532 | 2016</li>
  </ul>

  <h2>Selected Camera Department Credits (1st AC / Focus Puller &amp; Camera Operator)</h2>
  <ul>
    <li><strong>Almahaytia — Netflix Original Production</strong> — Focus Puller (1st AC) | Ideation Studios, Riyadh, Saudi Arabia | 2025</li>
    <li><strong>Love Is Blind: Habibi (Season 2) — Netflix Original</strong> — Focus Puller (1st AC) | Dubai, UAE | 2025</li>
    <li><strong>Derwila (Feature Film)</strong> — Focus Puller (Second Unit) | Dir. Mowad Esmail | Egypt | 2024</li>
    <li><strong>Sea of Diamonds (Feature Film)</strong> — Focus Puller (1st AC) | Dir. Seif Youssef | Egypt | 2023</li>
    <li><strong>Secret File (TV Series)</strong> — Focus Puller (1st AC) | Dir. Hassan Ellbalasy | Egypt | 2022</li>
    <li><strong>Gamgoum &amp; Bimbim (TV Series)</strong> — Focus Puller (1st AC) | Dir. Eslam Khairy | Egypt | 2020</li>
    <li><strong>The Adventurous Five (TV Series)</strong> — Camera Operator | Dir. Seif Youssef | Egypt | 2020</li>
    <li><strong>Shash X Kotn &amp; Case G (Al Hala Gem) (TV Series)</strong> — Focus Puller (1st AC) | Egypt | 2017</li>
    <li><strong>Younis Weld Fada (TV Series)</strong> — Camera Operator (Eps 8–30) &amp; Focus Puller (Eps 1–7) | Dir. Ahmed Shafik | Egypt | 2016</li>
    <li><strong>Youmiat Zouga Mafrousa Awy — Part 1 (TV Series)</strong> — Camera Operator | Dir. Ahmed Nour | Egypt | 2015</li>
    <li><strong>Entering the Forbidden &amp; Spectrum Colors (TV Series)</strong> — Focus Puller (1st AC) | Egypt | 2015</li>
    <li><strong>An Upper Egyptian (2014), Disengagement (2013), Qalb El-Asad (2013), Sister Therese (2012)</strong> — Focus Puller (1st AC) | Egypt | 2012–2014</li>
  </ul>

  <h2>Selected Commercial &amp; Documentary Campaigns (UAE)</h2>
  <ul>
    <li><strong>2025 Commercial Campaigns (Focus Puller / 1st AC, Dubai &amp; Abu Dhabi, UAE):</strong> Dubai Holding (M+C Saatchi Middle East); RTA — 20 Years Celebration, TAMM Application — Abu Dhabi Government, du, and Dubai Games (Social Eyez); McDonald's Mac Crunch Campaign (Let's Vibe Social); Pizza Hut (Liwa Content Driven); Danube Properties (Pi Events and Production); Al Ansari Exchange (9T Productions); Centrepoint Stores (Feels Production); Ohana Developments (Adsshot).</li>
    <li><strong>2024 Institutional &amp; Cultural Documentaries (UAE):</strong> Documenting Zero Government Bureaucracy Initiatives — ICP UAE (Camera Operator); Sheikh Zayed Grand Mosque Library Short Documentary (Focus Puller).</li>
  </ul>

  <h2>Education &amp; Languages</h2>
  <p class="meta-line"><strong>Bachelor's Degree in Filmmaking and Cinematography</strong> | Egyptian Academy of Arts — High Cinema Institute (Department of Cinematography) | Graduated: May 2019</p>
  <p class="meta-line"><strong>Languages:</strong> Arabic (Native) &nbsp;|&nbsp; English (Upper-Intermediate B2 — Professional Working Proficiency)</p>
</body>
</html>
"""

    tmp_html = os.path.join(os.path.dirname(pdf_path), "_ats_resume_tmp.html")
    os.makedirs(os.path.dirname(pdf_path), exist_ok=True)
    with open(tmp_html, "w", encoding="utf-8") as f:
        f.write(html)

    file_url = "file:///" + tmp_html.replace("\\", "/")
    cmd = [
        CHROME_PATH,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        file_url,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Chrome PDF failed: {res.stderr}")
    os.remove(tmp_html)
    print(f"Saved ATS PDF: {pdf_path}")


def verify_ats_outputs(docx_path: str, pdf_path: str):
    # Verify DOCX plain text parse
    d = Document(docx_path)
    docx_text = "\n".join(p.text for p in d.paragraphs if p.text.strip())
    assert len(d.tables) == 0, "ATS DOCX must not contain tables!"
    assert "Riyadh)2025" not in docx_text and ")20" not in docx_text, "Glued date detected in DOCX!"

    # Verify PDF text parse & page count
    doc = pymupdf.open(pdf_path)
    page_count = len(doc)
    pdf_text = "\n".join(page.get_text("text") for page in doc)
    print(f"ATS PDF page count: {page_count}")
    assert 1 <= page_count <= 2, f"Expected 1-2 pages for ATS PDF, got {page_count}"
    for kw in [
        "MOATAZ ABDELAZIZ",
        "Director of Photography",
        "1st AC",
        "Focus Puller",
        "Camera Operator",
        "ARRI",
        "Panavision",
        "RED",
        "Sony",
        "Netflix",
        "High Cinema Institute",
    ]:
        assert kw in docx_text, f"Missing keyword in DOCX: {kw}"
        assert kw in pdf_text, f"Missing keyword in PDF: {kw}"
    print("ATS verification PASSED for both DOCX and PDF.")


def main():
    os.makedirs(DELIVERABLES_DIR, exist_ok=True)
    os.makedirs(PUBLIC_DL_DIR, exist_ok=True)

    docx_deliv = os.path.join(DELIVERABLES_DIR, DOCX_NAME)
    pdf_deliv = os.path.join(DELIVERABLES_DIR, PDF_NAME)

    build_docx(docx_deliv)
    build_ats_pdf(pdf_deliv)
    verify_ats_outputs(docx_deliv, pdf_deliv)

    shutil.copy2(docx_deliv, os.path.join(PUBLIC_DL_DIR, DOCX_NAME))
    shutil.copy2(pdf_deliv, os.path.join(PUBLIC_DL_DIR, PDF_NAME))
    print("Copied ATS DOCX and PDF to public/downloads/.")


if __name__ == "__main__":
    main()
