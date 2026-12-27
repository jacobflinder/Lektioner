#!/usr/bin/env python3
"""Build the Fy2 weekly plan. The edited source is planering-data.json."""
import html
import json
import os
import re
from pathlib import Path

root = Path(__file__).parent
repo = root.parent
data = json.loads((root / "planering-data.json").read_text(encoding="utf-8"))
template = (root / "template.html").read_text(encoding="utf-8")
esc = lambda value: html.escape(str(value), quote=True)

def review_markup(item, key, index):
    group = item.get("review_group")
    if not group:
        return ""
    if item.get("kind") != "assessment" or item["title"].startswith("Andra chansen"):
        raise ValueError("Repetition is only for first-chance assessment")
    config = data["review_groups"][group]
    chunks = []
    for topic in config["topics"]:
        chunks.append(f'<details class="assessment-topic" name="veckokoll-{key}-{index}"><summary><span class="assessment-topic-label"><strong>{esc(topic["title"])}</strong><span>{topic.get("description_math") or esc(topic["description"])}</span></span></summary><div class="assessment-topic-body"><div class="assessment-explanation">{topic["body"]}</div></div></details>')
    intro = f'<p><strong>{esc(config["heading"])}</strong> – försök förklara själv innan du öppnar.</p>'
    if config.get("goals"):
        goals = "".join(f"<li>{esc(goal)}</li>" for goal in config["goals"])
        intro += f'<div class="review-goals"><p><strong>Efter repetitionen ska du kunna</strong></p><ul>{goals}</ul></div>'
    if config.get("sequence"):
        intro += f'<p class="review-sequence">{esc(config["sequence"])}</p>'
    return intro + f'<div class="assessment-topics">{"".join(chunks)}</div>'

if len(data["weeks"]) != 40:
    raise ValueError("The source plan should contain 40 represented weeks")

seen = set()
links_count = 0
teams_count = 0
schedule = []
checks = []
for week in data["weeks"]:
    year, number = week["year"], week["week"]
    key = f"{year}-{number}"
    if key in seen or not week["items"]:
        raise ValueError(f"Duplicate or empty week {key}")
    seen.add(key)
    heading = week.get("label") or data["chapters"].get(str(week["chapter"]))
    if not heading:
        raise ValueError(f"No heading for week {key}")
    items = []
    for index, item in enumerate(week["items"], start=1):
        kind = item.get("kind", "lesson")
        lesson_links = item.get("links", [])
        for name, href in lesson_links:
            if not name or not re.fullmatch(r"kapitel-[1-5]/[a-z0-9-]+/(?:#fortsattning)?", href):
                raise ValueError(f"Bad lesson link: {href}")
            if os.environ.get("VERIFY_LINKS", "1") != "0" and not (repo / href.split("#", 1)[0] / "index.html").is_file():
                raise FileNotFoundError(f"Linked lesson does not exist: {href}")
            links_count += 1
        building = week["chapter"] in (1, 2) and kind == "lesson" and not lesson_links
        if building:
            teams_count += 1
        details = []
        if item.get("pages"):
            details.append(f'<p class="pages"><strong>Boksidor:</strong> {esc(item["pages"])}</p>')
        if item.get("tasks"):
            details.append(f'<p class="tasks"><strong>Uppgifter:</strong> {esc(item["tasks"])}</p>')
        if item.get("note"):
            details.append(f'<p class="source-note">{esc(item["note"])}</p>')
        if lesson_links:
            contents = "".join(f'<a href="../{esc(href)}">{esc(name)}</a>' for name, href in lesson_links)
            details.append(f'<div class="links" aria-label="Webblektioner">{contents}</div>')
        if item.get("review_group"):
            details.append(review_markup(item, key, index))
        if building:
            details.append('<span class="building">Webblektion under produktion · lektionsmaterial finns tills vidare i Teams</span>')
        label = {"assessment": "Kontroll", "workshop": "Arbete", "holiday": "Lov", "note": "Planeringsnotis"}.get(kind, f"Moment {index}")
        items.append(f'<article class="lesson {esc(kind)}" id="pass-{key}-{index}"><div class="date">{esc(label)}</div>'
                     f'<div><h3>{esc(item["title"])}</h3>{"".join(details)}</div></article>')
        if kind == "assessment":
            checks.append((year, number, index, item["title"]))
    opening = "open" if len(seen) == 1 else ""
    schedule.append(f'<details class="week" id="v{key}" data-year="{year}" data-week="{number}" {opening}>'
                    f'<summary><span class="week-number">Vecka {number} <span class="week-year">{year}</span></span>'
                    f'<span class="week-theme">{esc(heading)}</span><span class="current-pill" hidden>Aktuell vecka</span>'
                    f'</summary><div class="items">{"".join(items)}</div></details>')

assessment_html = []
for year, week, index, title in checks:
    assessment_html.append(f'<li class="assessment-entry" data-year="{year}" data-week="{week}">'
                           f'<a href="#pass-{year}-{week}-{index}"><span class="assessment-week">v. {week}<span>{year}</span></span>'
                           f'<span class="assessment-name">{esc(title)}</span><span class="next-tag" hidden>Nästa</span></a></li>')
if "<!-- SCHEDULE -->" not in template or "<!-- ASSESSMENTS -->" not in template:
    raise ValueError("Missing HTML placeholder")
output = template.replace("<!-- SCHEDULE -->", "\n".join(schedule)).replace("<!-- ASSESSMENTS -->", "\n".join(assessment_html))
(root / "index.html").write_text(output, encoding="utf-8")
print(f"Fy2: {len(seen)} veckor, {len(checks)} kontroller, {links_count} bekräftade lektionslänkar, {teams_count} Teams-texter")

