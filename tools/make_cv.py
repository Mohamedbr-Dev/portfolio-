import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import ParagraphStyle

OUT = sys.argv[1]
INK = HexColor("#111111")
MUTED = HexColor("#555555")
ACCENT = HexColor("#5b3fd1")

base = dict(fontName="Helvetica", textColor=INK)
name = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=21, leading=24, textColor=INK)
title = ParagraphStyle("title", **base, fontSize=10.5, leading=14)
contact = ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=11, textColor=MUTED)
h = ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10, leading=12, textColor=ACCENT, spaceBefore=7, spaceAfter=2)
body = ParagraphStyle("body", **base, fontSize=8.9, leading=11.6)
bullet = ParagraphStyle("bullet", parent=body, leftIndent=10, bulletIndent=1, spaceAfter=0.5)
role = ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=9.3, leading=12, textColor=INK)
right = ParagraphStyle("right", fontName="Helvetica", fontSize=8.6, leading=12, textColor=MUTED, alignment=2)
sub = ParagraphStyle("sub", fontName="Helvetica-Oblique", fontSize=8.7, leading=11, textColor=MUTED)

story = []
W = A4[0] - 32 * mm - 12  # frame has 6pt padding each side


def rule():
    story.append(HRFlowable(width="100%", thickness=0.6, color=HexColor("#cccccc"), spaceBefore=1, spaceAfter=3))


def section(t):
    story.append(Paragraph(t.upper(), h))
    rule()


def row(left, rt, style=role):
    t = Table([[Paragraph(left, style), Paragraph(rt, right)]], colWidths=[W * 0.56, W * 0.44], hAlign="LEFT")
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                           ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    story.append(t)


def bullets(items):
    for b in items:
        story.append(Paragraph(b, bullet, bulletText="•"))


link = lambda url, text: f'<link href="{url}" color="#5b3fd1">{text}</link>'

story.append(Paragraph("Mohamed Ben Romdhane", name))
story.append(Paragraph("Full-Stack &amp; AI Engineer — Python · Java · React · Applied AI", title))
story.append(Spacer(1, 2))
story.append(Paragraph(
    "Monastir, Tunisia &nbsp;|&nbsp; +216 99 106 591 &nbsp;|&nbsp; " + link("mailto:tn.mn121@gmail.com", "tn.mn121@gmail.com") +
    " &nbsp;|&nbsp; " + link("https://mbr-pf.vercel.app", "mbr-pf.vercel.app") +
    " &nbsp;|&nbsp; " + link("https://github.com/Mohamedbr-Dev", "github.com/Mohamedbr-Dev") +
    " &nbsp;|&nbsp; " + link("https://www.linkedin.com/in/med-br/", "linkedin.com/in/med-br"), contact))

section("Summary")
story.append(Paragraph(
    "Software engineer who builds complete products end to end: REST APIs and multi-service backends, web and mobile "
    "apps, and the AI inside them — from a fine-tuned Arabic transformer to LLM-based analysis and speech. "
    "I test what I build at every layer, deploy it, and report honestly where it still fails.", body))

section("Technical skills")
skills = [
    ("Backend", "Python, Django / DRF, FastAPI, Java, Spring Boot, Node.js / Express, REST APIs, WebSocket, Celery, microservices"),
    ("AI / ML", "PyTorch, Hugging Face Transformers (AraBERT fine-tuning), ONNX, LLM integration, Ollama, Whisper, scikit-learn, TensorFlow / Keras"),
    ("Frontend &amp; mobile", "React, Next.js, TypeScript, Redux Toolkit, Tailwind CSS, React Native (Expo)"),
    ("Data &amp; DevOps", "PostgreSQL, MySQL, Redis, Flyway, Docker / Docker Compose, nginx, GitHub Actions, Render, Vercel, Neon"),
    ("Testing", "JUnit 5 + Testcontainers, Jest + Supertest, Vitest + Testing Library, Django test runner, unittest"),
    ("Languages", "Arabic (native) · French (fluent) · English (professional)"),
]
for k, v in skills:
    story.append(Paragraph(f"<b>{k}:</b> {v}", bullet, bulletText="•"))

section("Experience")
row("Full-Stack Developer — Client projects", "Jul 2025 – Present")
story.append(Paragraph("Independent / Freelance · Remote", sub))
bullets([
    "Deliver business applications end to end: scoping, architecture, development, deployment and direct client iteration.",
    "Build REST APIs (FastAPI, Spring Boot, Node.js) with PostgreSQL schemas, containerized with Docker.",
])
story.append(Spacer(1, 4))
row("Full-Stack Developer — Internship (final-year project)", "Jan 2025 – Jun 2025")
story.append(Paragraph("Emka Med · Emka FixPro, an AI-assisted industrial maintenance platform", sub))
bullets([
    "Built the Django REST API (machines, breakdowns, tasks, spare-parts stock, reports) with role permissions, "
    "cookie sessions with CSRF and an authenticated WebSocket for live notifications.",
    "Added background analysis of reported breakdowns (Celery + a FastAPI service calling an LLM, local Ollama as fallback) "
    "and a dashboard computing MTBF / MTTR per machine.",
    "Shipped a Next.js web app (French / English / Arabic) and an Expo mobile app on the same API; 334 backend tests; "
    "public demo on Render, Vercel and Neon. Source: " + link("https://github.com/Mohamedbr-Dev/emka-fixPro", "github.com/Mohamedbr-Dev/emka-fixPro") + ".",
])

section("Projects")
row("Cedarline — Full-stack e-commerce platform", "Spring Boot · Node.js · React · PostgreSQL")
bullets([
    "Three services behind nginx: React storefront, Node.js gateway (JWT, validation, rate limits, Stripe Checkout), "
    "Spring Boot API (JPA, Flyway). Server-side pricing, signed and idempotent Stripe webhooks.",
    "No overselling: atomic stock reservation, proven by a test firing 10 concurrent checkouts at 3 units on real PostgreSQL. "
    "110 automated tests across the three layers. " + link("https://cedarline-jet.vercel.app", "Live demo") + ".",
])
story.append(Spacer(1, 3))
row("Sada — Arabic sentiment analysis", "AraBERT · PyTorch · FastAPI · ONNX")
bullets([
    "Fine-tuned AraBERT on 17,000 tweets and reviews; 87% accuracy on held-out tweets, 89% on hotel reviews, "
    "83% on a domain never seen in training. Weak spots documented.",
    "Served with FastAPI and exported to ONNX for in-browser inference on Hugging Face Spaces; 69 tests. "
    + link("https://medtn12-arabic-sentiment-analysis.static.hf.space", "Live demo") + ".",
])
story.append(Spacer(1, 3))
row("VoxDB — Voice-driven business app", "FastAPI · Whisper · LLM · Expo")
bullets([
    "Shop owners design their database and record sales by speaking Tunisian Arabic. The LLM extracts meaning only; "
    "code validates it, nothing is saved without confirmation, every change can be undone.",
    "On a 385-sentence test set: correct actions from 47.5% to 80%, wrong actions from 30 to 0.",
])
story.append(Spacer(1, 3))
row("Your First Week — Developer job simulator", "React · FastAPI · PostgreSQL · Playwright")
bullets([
    "Browser game of a junior developer's first week: customer bugs, PR reviews, a production incident and vague requests, "
    "with real JavaScript run in a sandboxed Web Worker. English and Arabic; optional accounts with synced saves.",
    "Missions are generated from a seed and proven by a quality gate (checks fail before the fix, pass after). "
    "529 unit, 78 browser and 34 API tests. Rebuilt from DevPath, an RPG learning path with AI-generated missions, to run at zero cost. "
    + link("https://first-week-demo.vercel.app", "Live demo") + " · "
    + link("https://github.com/Mohamedbr-Dev/first-week", "source") + ".",
])

section("Education")
row("B.Sc. Computer Science", "2022 – 2025")
story.append(Paragraph("ISIMAK — Institut Supérieur de Mathématiques Appliquées et d'Informatique de Kairouan, Tunisia", sub))
story.append(Spacer(1, 3))
story.append(Paragraph("<b>Also:</b> founder and technical lead of an artistic group in a local association; "
                       "Adobe Photoshop, Illustrator, Premiere Pro and After Effects.", body))

doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=13 * mm, bottomMargin=11 * mm,
                        title="Mohamed Ben Romdhane — CV", author="Mohamed Ben Romdhane")
doc.build(story)
