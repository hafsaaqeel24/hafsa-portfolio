from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle,
)

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "public" / "downloads" / "hafsa-cv.pdf"

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
pdfmetrics.registerFont(TTFont("DejaVu", str(FONT_DIR / "DejaVuSans.ttf")))
pdfmetrics.registerFont(TTFont("DejaVu-Bold", str(FONT_DIR / "DejaVuSans-Bold.ttf")))
pdfmetrics.registerFont(TTFont("DejaVu-Mono", str(FONT_DIR / "DejaVuSansMono.ttf")))
pdfmetrics.registerFontFamily("DejaVu", normal="DejaVu", bold="DejaVu-Bold", italic="DejaVu", boldItalic="DejaVu-Bold")

NAVY = colors.HexColor("#17324D")
TEAL = colors.HexColor("#187F8C")
INK = colors.HexColor("#263440")
MUTED = colors.HexColor("#596A78")
PALE = colors.HexColor("#D8E2E8")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="Name", fontName="DejaVu-Bold", fontSize=22, leading=24, textColor=NAVY, spaceAfter=2))
styles.add(ParagraphStyle(name="Headline", fontName="DejaVu-Bold", fontSize=8.7, leading=11, textColor=TEAL, spaceAfter=3))
styles.add(ParagraphStyle(name="Contact", fontName="DejaVu", fontSize=7.5, leading=9.4, textColor=MUTED))
styles.add(ParagraphStyle(name="Section", fontName="DejaVu-Bold", fontSize=8.2, leading=9.4, textColor=TEAL, spaceBefore=5, spaceAfter=2, uppercase=True))
styles.add(ParagraphStyle(name="BodyCV", fontName="DejaVu", fontSize=7.65, leading=9.5, textColor=INK, spaceAfter=1.5))
styles.add(ParagraphStyle(name="BulletCV", fontName="DejaVu", fontSize=7.35, leading=8.9, textColor=INK, leftIndent=9, firstLineIndent=-7, bulletIndent=0, spaceAfter=1))
styles.add(ParagraphStyle(name="ProjectTitle", fontName="DejaVu-Bold", fontSize=7.9, leading=9.3, textColor=NAVY))
styles.add(ParagraphStyle(name="ProjectStatus", fontName="DejaVu-Mono", fontSize=6.3, leading=8, textColor=TEAL, alignment=TA_RIGHT))
styles.add(ParagraphStyle(name="Tech", fontName="DejaVu", fontSize=6.9, leading=8.2, textColor=MUTED, spaceAfter=1.2))
styles.add(ParagraphStyle(name="Footer", fontName="DejaVu-Mono", fontSize=6.2, leading=7, textColor=MUTED, alignment=TA_RIGHT))


def P(text, style="BodyCV"):
    return Paragraph(text, styles[style])


def section(title):
    return [P(escape(title.upper()), "Section"), HRFlowable(width="100%", thickness=0.45, color=PALE, spaceBefore=0, spaceAfter=3)]


def bullet(text):
    return Paragraph("• " + text, styles["BulletCV"])


def project(title, subtitle, status, tech, bullets):
    title_cell = Paragraph(f"<b>{escape(title)}</b> — {escape(subtitle)}", styles["ProjectTitle"])
    status_cell = Paragraph(escape(status.upper()), styles["ProjectStatus"])
    header = Table([[title_cell, status_cell]], colWidths=[5.5 * inch, 1.1 * inch])
    header.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return KeepTogether([header, P(escape(tech), "Tech"), *[bullet(text) for text in bullets], Spacer(1, 2)])


def draw_footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(PALE)
    canvas.setLineWidth(0.45)
    canvas.line(doc.leftMargin, 27, letter[0] - doc.rightMargin, 27)
    canvas.setFont("DejaVu-Mono", 6.2)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(letter[0] - doc.rightMargin, 16, "HAFSA AQEEL  ·  CURRICULUM VITAE")
    canvas.restoreState()


OUT.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(
    str(OUT), pagesize=letter,
    leftMargin=0.62 * inch, rightMargin=0.62 * inch,
    topMargin=0.43 * inch, bottomMargin=0.52 * inch,
    title="Hafsa Aqeel — Software Engineering CV",
    author="Hafsa Aqeel",
    subject="General-purpose software engineering, AI/ML, and cybersecurity CV",
)
doc.author = "Hafsa Aqeel"
doc.title = "Hafsa Aqeel — Software Engineering CV"
doc.subject = "General-purpose professional CV"

story = [
    P("HAFSA AQEEL", "Name"),
    P("BE SOFTWARE ENGINEERING  |  PRODUCT ENGINEERING · AI/ML · CYBERSECURITY", "Headline"),
    P("Karachi, Pakistan  ·  aqeelhafsa572@gmail.com  ·  linkedin.com/in/hafsa-aqeel-739240271", "Contact"),
    Spacer(1, 5),
    HRFlowable(width="100%", thickness=1.0, color=NAVY, spaceBefore=0, spaceAfter=2),
]

story += section("Professional Summary")
story.append(P(
    "Final-year Software Engineering student at NED University of Engineering and Technology (CGPA 3.70/4.00) with hands-on experience building full-stack applications, AI-assisted workflows, cloud/security solutions, and applied ML research. Built products combining user problem framing, feedback prioritization, privacy-aware media analysis, authentication, database design, and auditability. Interested in roles across product engineering, applied AI, cybersecurity, and reliable software delivery."
))

story += section("Core Skills")
story.append(P(
    "<b>Programming:</b> Python, C++, JavaScript/TypeScript  |  <b>Product &amp; frontend:</b> React, MERN, REST-oriented application design, user workflows, feedback triage, analytics<br/>"
    "<b>AI &amp; data:</b> Machine learning, Random Forest, sentiment and priority classification, explainability  |  <b>Security &amp; cloud:</b> Cybersecurity, networking, AWS, Zero Trust, endpoint security, Supabase Auth/PostgreSQL/RLS, private storage, audit logs<br/>"
    "<b>Tools:</b> Git, Linux, Ryu, Mininet, Flask"
))

story += section("Selected Projects")
story.append(project(
    "ProductPulse", "Product feedback and issue intelligence dashboard", "Personal project",
    "React, TypeScript, Supabase, PostgreSQL, Gemini / heuristic classification",
    [
        "Built a feedback workspace for bugs, feature requests, and product feedback with sentiment/priority classification, status workflow, search, filters, comments, internal notes, CSV export, and role-aware access.",
        "Implemented Supabase/PostgreSQL persistence, row-level security policies, audit events, and dashboard analytics; designed triage from New through Completed.",
    ],
))
story.append(project(
    "SafeLens", "AI media intelligence and privacy review workspace", "Personal project",
    "React, TypeScript, Supabase, PostgreSQL, private Storage, Edge Functions, Gemini API",
    [
        "Built an authenticated workflow for private media uploads, server-side Gemini analysis, privacy findings, asset review, and audit activity.",
        "Implemented database-backed states, RLS policies, Edge Function diagnostics, and least-privilege handling for sensitive media review.",
    ],
))
story.append(project(
    "PsyShield", "Explainable multimodal scam detection", "Final-year design project · 2026–2027",
    "Team project · multimodal AI",
    [
        "The team is building a system to detect long-running scams across text, audio, image, and video; contributing to the audio module and database layer.",
    ],
))

story += section("Research Projects")
story.append(project(
    "Energy-Aware Moving Target Defense for SDN", "Software-defined network security", "Paper under review · Co-author",
    "Ryu, Mininet, Moving Target Defense",
    [
        "Built an SDN framework that shuffles network paths and puts low-traffic ports to sleep; up to 50% estimated energy savings with 0% packet loss in a three-switch emulated testbed.",
    ],
))
story.append(project(
    "Carbon-Aware Human Activity Advisor", "Applied machine learning and scheduling", "Submitted to an Elsevier journal · Co-author",
    "Random Forest, Flask, Pakistan grid carbon-intensity data",
    [
        "Trained on 8,760 hourly observations; achieved 28.8% lower MAE than a linear baseline and built a scheduler with PKR savings and load-shedding awareness.",
    ],
))

story += section("Experience")
story.append(P("<b>Cloud Engineering Intern — Instec Digital Systems, Karachi</b>  <font color='#596A78'>| Jul 2026–Aug 2026</font>"))
story.append(bullet("Worked on Chrome Enterprise Premium deployments, including Zero Trust access and endpoint security; prepared a deployment plan for a banking-environment rollout."))

story += section("Education & Certifications")
story.append(P("<b>NED University of Engineering and Technology</b> — BE Software Engineering, 2023–2027  |  CGPA 3.70/4.00"))
story.append(P("<b>ISC2 Certified in Cybersecurity (CC)</b>  |  <b>AWS Educate:</b> eight-course cloud learning path covering compute, storage, networking, databases, security, and serverless"))

story += section("Leadership & Volunteering")
story.append(P("<b>AWS Community Day volunteer, MAJU University:</b> supported event logistics and engaged attendees and speakers on cloud technologies.  |  <b>Technical team member, GDG on Campus NEDUET.</b>"))

doc.build(story, onFirstPage=draw_footer, onLaterPages=draw_footer)
print(OUT)
