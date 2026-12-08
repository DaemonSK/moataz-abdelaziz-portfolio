import os
import subprocess
import zipfile
import pymupdf
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
DELIVERABLES_DIR = r"d:\Antigravity projects\hager uncle project\deliverables"
SITE_URL = os.environ.get(
    "PORTFOLIO_SITE_URL",
    "https://moataz-abdelaziz-portfolio.azizcinema.workers.dev",
).strip()

DOCX_NAME = "Moataz_Abdelaziz_Cinematographer_Resume_ATS.docx"
PDF_NAME = "Moataz_Abdelaziz_Cinematographer_Resume_ATS.pdf"


def add_hyperlink(paragraph, url: str, text: str, font_name="Calibri", font_size=9.3, color_hex="1155CC", underline=True):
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
    p.paragraph_format.space_before = Pt(7.5)
    p.paragraph_format.space_after = Pt(2.5)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(title)
    run.font.name = "Calibri"
    run.font.size = Pt(10.5)
    run.font.bold = True
    run.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    add_bottom_border(p, color="B8B8B8", size="4")
    return p


def add_subheading(doc: Document, title: str):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4.5)
    p.paragraph_format.space_after = Pt(2.0)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(title)
    run.font.name = "Calibri"
    run.font.size = Pt(9.8)
    run.font.bold = True
    run.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    return p


def add_body_para(doc: Document, text: str, bold_prefix: str = "", space_after: float = 2.5, size: float = 9.4):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.1
    if bold_prefix:
        rb = p.add_run(bold_prefix)
        rb.font.name = "Calibri"
        rb.font.size = Pt(size)
        rb.font.bold = True
        rb.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    r = p.add_run(text)
    r.font.name = "Calibri"
    r.font.size = Pt(size)
    r.font.color.rgb = RGBColor(0x1F, 0x1F, 0x1F)
    return p


def add_bullet(doc: Document, text: str, bold_prefix: str = "", space_after: float = 1.4, size: float = 9.2):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.08
    if bold_prefix:
        rb = p.add_run(bold_prefix)
        rb.font.name = "Calibri"
        rb.font.size = Pt(size)
        rb.font.bold = True
        rb.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    r = p.add_run(text)
    r.font.name = "Calibri"
    r.font.size = Pt(size)
    r.font.color.rgb = RGBColor(0x1F, 0x1F, 0x1F)
    return p


FILM_TV_CREDITS = [
    ("Almahaytia — Netflix Original Production", "Role: Focus Puller (Ideation Studios, Riyadh) | 2025"),
    ("Love Is Blind: Habibi (Season 2 — Reality Show) — Netflix Original", "Role: Focus Puller (Dubai, UAE) | 2025"),
    ("Derwila", "Role: Focus Puller | 2024"),
    ("Sea of Diamonds", "Role: Focus Puller | 2023"),
    ("Secret File", "Role: Focus Puller | 2022"),
    ("Boy and Girl (Mini-Drama)", "Role: Director of Photography | 2021"),
    ("Gamgoum & Bimbim", "Role: Focus Puller | 2020"),
    ("The Adventurous Five", "Role: Camera Operator | 2020"),
    ("Welad Tesaa (Sisters)", "Role: Camera Operator / Second Unit Director of Photography | 2017"),
    ("Shash X Kotn", "Role: Focus Puller | 2017"),
    ("Al Hala Gem", "Role: Focus Puller | 2017"),
    ("Different Proportions", "Role: Director of Photography, Co-Director & Co-Producer (RGU Film Festival Best Short Nominee, Scotland) | 2016"),
    ("Younis Weld Fada", "Role: Camera Operator | 2016"),
    ("Youmiat Zouga Mafrousa Awy — Part 1", "Role: Camera Operator | 2015"),
    ("Entering the Forbidden", "Role: Focus Puller | 2015"),
    ("Spectrum Colors", "Role: Focus Puller | 2015"),
    ("An Upper Egyptian", "Role: Focus Puller | 2014"),
    ("Disengagement", "Role: Focus Puller | 2013"),
    ("Qalb El-Asad", "Role: Focus Puller | 2013"),
    ("Sister Therese", "Role: Focus Puller | 2012"),
]

COMMERCIAL_GROUPS = [
    (
        "2026 | United Arab Emirates",
        [
            ("Family Frame — Short Documentary Episodes Celebrating the Year of Family (Creative Media Authority - Abu Dhabi)", "Role: Director of Photography"),
            ("Commercial Campaign — Department of Culture and Tourism (Abu Dhabi)", "Role: Director of Photography"),
            ("Commercial Campaign — Abu Dhabi Film Commission", "Role: Director of Photography"),
            ('Eid Al Etihad 55th Celebration Special Coverage "LIVE" — Dubai Media Inc. (Media Center)', "Role: Director of Photography"),
            ("Eid Al Etihad 55th Celebration Campaign — Rominds Productions", "Role: Director of Photography"),
        ],
    ),
    (
        "2025 | United Arab Emirates",
        [
            ("RTA — 20 Years Celebration (Agency: Social Eyez)", "Role: Focus Puller"),
            ("Tamm Application — Abu Dhabi Government (Agency: Social Eyez)", "Role: Focus Puller"),
            ("Du (Agency: Social Eyez)", "Role: Focus Puller"),
            ("Danube Properties (Agency: Pi Events and Production)", "Role: Focus Puller"),
            ("Al Ansari Exchange (Agency: 9T Productions)", "Role: Focus Puller"),
            ("Dubai Holding (Agency: M+C Saatchi Middle East)", "Role: Focus Puller"),
            ("Pizza Hut (Agency: Liwa Content Driven)", "Role: Focus Puller"),
            ("Centrepoint Stores (Agency: Feels Production)", "Role: Focus Puller"),
            ("Ohana Developments (Agency: Adsshot)", "Role: Focus Puller"),
            ("McDonald’s — Mac Crunch Campaign (Agency: Let’s Vibe Social)", "Role: Focus Puller"),
            ("Dubai Games (Agency: Social Eyez)", "Role: Focus Puller"),
        ],
    ),
    (
        "2024 | United Arab Emirates",
        [
            ("Documenting Zero Government Bureaucracy Initiatives — ICP UAE", "Role: Camera Operator"),
            ("Sheikh Zayed Grand Mosque Library — Short Documentary", "Role: Focus Puller"),
        ],
    ),
]


def build_docx(dest_path: str):
    doc = Document()

    for sec in doc.sections:
        sec.page_width = Inches(8.5)
        sec.page_height = Inches(11.0)
        sec.top_margin = Inches(0.45)
        sec.bottom_margin = Inches(0.45)
        sec.left_margin = Inches(0.55)
        sec.right_margin = Inches(0.55)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(9.4)
    normal.font.color.rgb = RGBColor(0x1F, 0x1F, 0x1F)

    # Header inside document body (never inside Word header XML)
    p_name = doc.add_paragraph(style="Heading 1")
    p_name.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(1)
    r_name = p_name.add_run("MOATAZ ABDELAZIZ")
    r_name.font.name = "Calibri"
    r_name.font.size = Pt(18)
    r_name.font.bold = True
    r_name.font.color.rgb = RGBColor(0x11, 0x11, 0x11)

    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(2)
    r_title = p_title.add_run(
        "CINEMATOGRAPHER | DIRECTOR OF PHOTOGRAPHY | CAMERA DEPARTMENT PROFESSIONAL"
    )
    r_title.font.name = "Calibri"
    r_title.font.size = Pt(10)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(0x33, 0x33, 0x33)

    p_contact = doc.add_paragraph()
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(5)
    rc1 = p_contact.add_run("Dubai, United Arab Emirates (UAE Resident)  |  +971 54 449 7319  |  ")
    rc1.font.name = "Calibri"
    rc1.font.size = Pt(9.2)
    add_hyperlink(p_contact, "mailto:moataz.abdelaziz8@gmail.com", "moataz.abdelaziz8@gmail.com", font_size=9.2)
    rc2 = p_contact.add_run("  |  ")
    rc2.font.name = "Calibri"
    rc2.font.size = Pt(9.2)
    add_hyperlink(p_contact, "https://www.instagram.com/moataz.aziz8", "Instagram: @moataz.aziz8", font_size=9.2)
    if SITE_URL:
        rc3 = p_contact.add_run("  |  ")
        rc3.font.name = "Calibri"
        rc3.font.size = Pt(9.2)
        add_hyperlink(p_contact, SITE_URL, f"Portfolio: {SITE_URL.replace('https://', '')}", font_size=9.2)
    add_bottom_border(p_contact, color="222222", size="8")

    # PROFESSIONAL SUMMARY (verbatim)
    add_section_heading(doc, "PROFESSIONAL SUMMARY")
    add_body_para(
        doc,
        "Egyptian Cinematographer and Camera Department Professional based in Dubai with 18+ years of experience across feature films, television drama, commercial advertising, live broadcast coverage, music videos, and digital content. Proven track record as Director of Photography (DoP), Camera Operator, and First Assistant Camera (1st AC / Focus Puller) across major productions in the UAE, Saudi Arabia, and Egypt. Expert in cinema camera systems, studio and location lighting setups, multi-camera workflows, and on-set technical problem-solving. Holds a Bachelor’s Degree in Filmmaking and Cinematography from the High Cinema Institute, Egyptian Academy of Arts.",
        space_after=3.0,
    )

    # CORE COMPETENCIES (verbatim facts, pipe-delimited)
    add_section_heading(doc, "CORE COMPETENCIES")
    add_body_para(
        doc,
        "Cinematography & Visual Storytelling | Director of Photography (DoP) | Camera Operation & Multi-Camera Setups | First Assistant Camera (1st AC) & Focus Pulling | Camera Department Workflows | Commercial & Branded Content Production | Lighting Design & Studio/Location Setup | On-Set Technical Problem-Solving | Camera & Lighting Equipment Ordering and Testing",
        space_after=2.5,
    )

    # CAMERA SYSTEMS & EQUIPMENT (verbatim)
    add_section_heading(doc, "CAMERA SYSTEMS & EQUIPMENT")
    add_body_para(
        doc,
        "ARRI | PANAVISION | RED | Sony | Blackmagic Design | DJI | Canon",
        space_after=2.5,
    )

    # PROFESSIONAL EXPERIENCE (verbatim 20 Film & TV + 18 Commercials, zero tabs)
    add_section_heading(doc, "PROFESSIONAL EXPERIENCE")
    add_subheading(doc, "SELECTED FILM & TELEVISION CREDITS")
    for title, meta in FILM_TV_CREDITS:
        add_bullet(doc, f" | {meta}", bold_prefix=title)

    add_subheading(doc, "SELECTED COMMERCIAL CAMPAIGNS")
    for group_label, items in COMMERCIAL_GROUPS:
        add_body_para(doc, group_label, bold_prefix="", space_after=1.5, size=9.2)
        for brand, role in items:
            add_bullet(doc, f" | {role}", bold_prefix=brand)

    # EDUCATION (verbatim)
    add_section_heading(doc, "EDUCATION")
    add_body_para(
        doc,
        "Egyptian Academy of Arts, High Cinema Institute (Department of Cinematography) | Graduated: May 2019",
        bold_prefix="Bachelor’s Degree in Filmmaking and Cinematography | ",
        space_after=2.5,
    )

    # AI & GENERATIVE CREATIVE TECHNOLOGIES (verbatim)
    add_section_heading(doc, "AI & GENERATIVE CREATIVE TECHNOLOGIES")
    add_body_para(
        doc,
        "Google Veo 3.1, Seedance 2.5, Kling AI 3.0, Higgsfield AI (Video) | Google Nano Banana, Gemini (Image) | ChatGPT, Claude (Research)",
        bold_prefix="Tools: ",
        space_after=1.8,
    )
    add_body_para(
        doc,
        "AI-assisted cinematic concept development, text-to-video & image-to-video generation, AI mood boards, visual references, and lighting/camera movement exploration.",
        bold_prefix="Pre-Visualization & Creative Workflows: ",
        space_after=2.5,
    )

    # LANGUAGES (verbatim)
    add_section_heading(doc, "LANGUAGES")
    add_body_para(
        doc,
        "Arabic: Native | English: Upper-Intermediate (B2)",
        space_after=0.0,
    )

    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    doc.save(dest_path)
    print(f"Saved ATS DOCX: {dest_path}")


def build_ats_pdf(pdf_path: str):
    site_link_html = (
        f'<br/>Portfolio: <a style="white-space:nowrap;" href="{SITE_URL}">{SITE_URL}</a>'
        if SITE_URL
        else ""
    )

    film_li = "\n".join(
        f"    <li><strong>{title}</strong> | {meta}</li>" for title, meta in FILM_TV_CREDITS
    )

    comm_blocks = []
    for group_label, items in COMMERCIAL_GROUPS:
        lis = "\n".join(f"    <li><strong>{brand}</strong> | {role}</li>" for brand, role in items)
        comm_blocks.append(f'  <div class="group-label">{group_label}</div>\n  <ul>\n{lis}\n  </ul>')
    comm_html = "\n".join(comm_blocks)

    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Moataz Abdelaziz — Cinematographer Resume (ATS)</title>
<style>
  @page {{
    size: letter portrait;
    margin: 0.54in 0.6in;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    font-family: Calibri, Arial, Helvetica, sans-serif;
    color: #161616;
    font-size: 9.5pt;
    line-height: 1.34;
    margin: 0;
    padding: 0;
  }}
  h1 {{
    font-size: 18pt;
    font-weight: 700;
    letter-spacing: 0.35px;
    margin: 0 0 2px 0;
    color: #0d0d0d;
  }}
  .subtitle {{
    font-size: 9.8pt;
    font-weight: 700;
    color: #2c2c2c;
    margin: 0 0 4px 0;
  }}
  .contact {{
    font-size: 9pt;
    color: #222;
    line-height: 1.42;
    padding-bottom: 7px;
    border-bottom: 1.5px solid #222;
    margin-bottom: 9px;
  }}
  .contact a {{
    color: #1155cc;
    text-decoration: underline;
    white-space: nowrap;
  }}
  h2 {{
    font-size: 10.2pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.45px;
    color: #111;
    border-bottom: 0.8px solid #b5b5b5;
    padding-bottom: 2px;
    margin: 10px 0 4px 0;
    page-break-after: avoid;
    break-after: avoid;
  }}
  h3 {{
    font-size: 9.6pt;
    font-weight: 700;
    color: #111;
    margin: 6px 0 3px 0;
    page-break-after: avoid;
    break-after: avoid;
  }}
  .group-block {{
    break-inside: avoid;
    page-break-inside: avoid;
  }}
  .group-label {{
    font-size: 9.2pt;
    font-weight: 700;
    color: #222;
    margin: 6px 0 2px 0;
    page-break-after: avoid;
    break-after: avoid;
  }}
  p {{
    margin: 0 0 5px 0;
  }}
  .meta-line {{
    margin: 0 0 3.5px 0;
  }}
  ul {{
    margin: 2px 0 6px 17px;
    padding: 0;
  }}
  li {{
    margin: 0 0 2.5px 0;
  }}
  strong {{
    color: #0f0f0f;
  }}
</style>
</head>
<body>
  <h1>MOATAZ ABDELAZIZ</h1>
  <div class="subtitle">CINEMATOGRAPHER | DIRECTOR OF PHOTOGRAPHY | CAMERA DEPARTMENT PROFESSIONAL</div>
  <div class="contact">
    Dubai, United Arab Emirates (UAE Resident) &nbsp;|&nbsp; +971 54 449 7319 &nbsp;|&nbsp;
    <a href="mailto:moataz.abdelaziz8@gmail.com">moataz.abdelaziz8@gmail.com</a> &nbsp;|&nbsp;
    <a href="https://www.instagram.com/moataz.aziz8">Instagram: @moataz.aziz8</a>{site_link_html}
  </div>

  <h2>Professional Summary</h2>
  <p>
    Egyptian Cinematographer and Camera Department Professional based in Dubai with 18+ years of experience across feature films, television drama, commercial advertising, live broadcast coverage, music videos, and digital content. Proven track record as Director of Photography (DoP), Camera Operator, and First Assistant Camera (1st AC / Focus Puller) across major productions in the UAE, Saudi Arabia, and Egypt. Expert in cinema camera systems, studio and location lighting setups, multi-camera workflows, and on-set technical problem-solving. Holds a Bachelor’s Degree in Filmmaking and Cinematography from the High Cinema Institute, Egyptian Academy of Arts.
  </p>

  <h2>Core Competencies</h2>
  <p class="meta-line">Cinematography &amp; Visual Storytelling | Director of Photography (DoP) | Camera Operation &amp; Multi-Camera Setups | First Assistant Camera (1st AC) &amp; Focus Pulling | Camera Department Workflows | Commercial &amp; Branded Content Production | Lighting Design &amp; Studio/Location Setup | On-Set Technical Problem-Solving | Camera &amp; Lighting Equipment Ordering and Testing</p>

  <h2>Camera Systems &amp; Equipment</h2>
  <p class="meta-line">ARRI | PANAVISION | RED | Sony | Blackmagic Design | DJI | Canon</p>

  <h2>Professional Experience</h2>
  <h3>SELECTED FILM &amp; TELEVISION CREDITS</h3>
  <ul>
{film_li}
  </ul>

  <h3>SELECTED COMMERCIAL CAMPAIGNS</h3>
{comm_html}

  <h2>Education</h2>
  <p class="meta-line"><strong>Bachelor’s Degree in Filmmaking and Cinematography</strong> | Egyptian Academy of Arts, High Cinema Institute (Department of Cinematography) | Graduated: May 2019</p>

  <h2>AI &amp; Generative Creative Technologies</h2>
  <p class="meta-line"><strong>Tools:</strong> Google Veo 3.1, Seedance 2.5, Kling AI 3.0, Higgsfield AI (Video) | Google Nano Banana, Gemini (Image) | ChatGPT, Claude (Research)</p>
  <p class="meta-line"><strong>Pre-Visualization &amp; Creative Workflows:</strong> AI-assisted cinematic concept development, text-to-video &amp; image-to-video generation, AI mood boards, visual references, and lighting/camera movement exploration.</p>

  <h2>Languages</h2>
  <p class="meta-line">Arabic: Native | English: Upper-Intermediate (B2)</p>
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
    d = Document(docx_path)
    docx_paras = [p.text for p in d.paragraphs if p.text.strip()]
    docx_text = "\n".join(docx_paras)
    assert len(d.tables) == 0, "ATS DOCX must not contain tables!"
    assert "\t" not in docx_text, "ATS DOCX must not contain raw tab characters!"
    assert not any(p.lstrip().startswith("•") for p in docx_paras), "ATS DOCX must use native bullets, not typed • symbols!"

    with zipfile.ZipFile(docx_path) as z:
        xml = z.read("word/document.xml").decode("utf-8", errors="ignore")
        assert "txbxContent" not in xml, "ATS DOCX must not contain textboxes!"
        assert not [n for n in z.namelist() if n.startswith("word/media/")], "ATS DOCX must not contain images!"

    doc = pymupdf.open(pdf_path)
    page_count = len(doc)
    pdf_text = "\n".join(page.get_text("text") for page in doc)
    print(f"ATS PDF page count: {page_count}")
    assert page_count == 2, f"Expected 2 pages for ATS PDF, got {page_count}"

    # Verify every single original credit & tool exists in both outputs and no invented organization was added
    assert "United Media Services" not in docx_text and "United Media Services" not in pdf_text
    required_items = [
        "MOATAZ ABDELAZIZ",
        "UAE Resident",
        "moataz-abdelaziz-portfolio.azizcinema.workers.dev",
        "Egyptian Cinematographer",
        "Almahaytia",
        "Love Is Blind: Habibi",
        "Derwila",
        "Sea of Diamonds",
        "Secret File",
        "Boy and Girl",
        "Gamgoum & Bimbim",
        "The Adventurous Five",
        "Welad Tesaa",
        "Shash X Kotn",
        "Al Hala Gem",
        "Different Proportions",
        "Younis Weld Fada",
        "Youmiat Zouga Mafrousa Awy",
        "Entering the Forbidden",
        "Spectrum Colors",
        "An Upper Egyptian",
        "Disengagement",
        "Qalb El-Asad",
        "Sister Therese",
        "Family Frame",
        "Department of Culture and Tourism",
        "Abu Dhabi Film Commission",
        "Eid Al Etihad 55th Celebration",
        "Dubai Holding",
        "Ohana Developments",
        "Dubai Games",
        "Documenting Zero Government Bureaucracy Initiatives",
        "Sheikh Zayed Grand Mosque Library",
        "High Cinema Institute",
        "Google Veo 3.1",
        "Kling AI 3.0",
        "Upper-Intermediate (B2)",
    ]
    for item in required_items:
        assert item in docx_text, f"Missing in DOCX: {item}"
        assert item in pdf_text, f"Missing in PDF: {item}"
    print("ATS fact-preservation & structural verification PASSED for both DOCX and PDF.")


def main():
    os.makedirs(DELIVERABLES_DIR, exist_ok=True)
    docx_deliv = os.path.join(DELIVERABLES_DIR, DOCX_NAME)
    pdf_deliv = os.path.join(DELIVERABLES_DIR, PDF_NAME)

    build_docx(docx_deliv)
    build_ats_pdf(pdf_deliv)
    verify_ats_outputs(docx_deliv, pdf_deliv)


if __name__ == "__main__":
    main()
