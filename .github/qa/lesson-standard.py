"""Check the shared lesson structure. Content and rendered figures also need review."""

import argparse
from html.parser import HTMLParser
from pathlib import Path
import re
import json
from subprocess import check_output


ROOT = Path(__file__).resolve().parents[2]
LESSON = re.compile(r"[^/]+/kapitel-\d+/(?:[^/]+/)+index\.html")
REFERENCES = {
    "fy2/kapitel-1/cirkular-centralrorelse/index.html",
    "fy2/kapitel-1/fortsatt-cirkular-centralrorelse/index.html",
    "fy2/kapitel-1/gravitation-och-keplers-lagar/index.html",
}
GOAL_SECTION = "goals-and-exercises"
VOID = set("area base br col embed hr img input link meta param source track wbr".split())


class Element:
    def __init__(self, tag, attributes=()):
        self.tag = tag
        self.attributes = dict(attributes)
        self.classes = self.attributes.get("class", "").split()
        self.children = []

    def elements(self):
        for child in self.children:
            if isinstance(child, Element):
                yield child
                yield from child.elements()

    def text(self, exclude=None):
        return "".join(
            child if isinstance(child, str) else child.text(exclude)
            for child in self.children if child is not exclude
        )


class LessonParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.document = Element("document")
        self.stack = [self.document]

    def handle_starttag(self, tag, attrs):
        element = Element(tag, attrs)
        self.stack[-1].children.append(element)
        if tag not in VOID:
            self.stack.append(element)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Element(tag, attrs))

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def normalized(text):
    return " ".join(text.split())


def list_items(container):
    return [child for child in container.children if isinstance(child, Element) and child.tag == "li"]


def check_lesson(source):
    # Bundled Fy2 lessons contain their actual slide HTML in a JSON array.
    # Parse the same data the browser renders, rather than bypassing validation.
    bundled = re.search(r'<script data-fy2-bundled="content">\s*\(\(\)=>\{"use strict";const pages=(.*?)\s*;document\.getElementById\("slides"\)\.innerHTML=pages\.map', source, re.S)
    if bundled:
        try:
            pages = json.loads(bundled.group(1))
            source = "".join('<section class="slide">' + body + '</section>' for title, body in pages)
        except (ValueError, TypeError):
            return ["Kunde inte läsa lektionsbildernas bundlade innehåll."]
    parser = LessonParser()
    parser.feed(source)
    elements = list(parser.document.elements())
    slides = [element for element in elements if "slide" in element.classes]
    if not slides:
        return ["Lektionsbilder med klassen slide saknas."]

    errors = []
    start = next((element for element in slides[0].elements() if "data-start-question" in element.attributes), None)
    if start is None:
        if "data-course-opening" not in slides[0].attributes:
            errors.append("Första bilden behöver en synlig startfråga från föregående lektion.")
    elif "hidden" in start.attributes:
        errors.append("Startfrågan ska synas på första bilden.")
    else:
        prompt = next((element for element in start.elements() if element.tag == "p"), None)
        if prompt is None or "hidden" in prompt.attributes or "?" not in normalized(prompt.text()):
            errors.append("Formulera en synlig fråga före återblicken.")
        recall = next((element for element in start.elements() if "data-start-recall" in element.attributes), None)
        if recall is None or not normalized(recall.text()):
            errors.append("Startfrågan behöver tidigare samband som går att visa efter tänketid.")
        else:
            references = recall.attributes.get("id")
            button = next((element for element in start.elements() if element.tag == "button" and references
                           and element.attributes.get("aria-controls") == references), None)
            closed_details = recall.tag == "details" and "open" not in recall.attributes and any(
                element.tag == "summary" and normalized(element.text()) for element in recall.elements()
            )
            closed_panel = "hidden" in recall.attributes and button is not None and (
                button.attributes.get("aria-expanded") == "false"
            )
            if not (closed_details or closed_panel):
                errors.append("Återblicken ska vara stängd vid start och kunna visas med ett klick.")

    opening_lists = [element for element in slides[0].elements() if element.tag == "ol"]
    opening = next((element for element in opening_lists if "data-lesson-goals" in element.attributes), None)
    if opening is None and opening_lists:
        opening = opening_lists[0]
    goals = [normalized(item.text()) for item in list_items(opening)] if opening else []
    if not goals or not all(goals):
        errors.append("Skriv lektionsmålen som en numrerad lista på första bilden.")

    ending = next((element for element in slides[-1].elements()
                   if element.attributes.get("aria-labelledby") == GOAL_SECTION), None)
    if ending is None or "hidden" in ending.attributes:
        errors.append("Sista bilden ska ha en synlig mål–uppgift-översikt.")
    else:
        ending_elements = list(ending.elements())
        if not any(element.attributes.get("id") == GOAL_SECTION for element in ending_elements):
            errors.append("Mål–uppgift-översikten saknar sin rubrik.")
        goal_list = next((element for element in ending_elements if element.tag in {"ol", "ul"}), None)
        repeated = []
        for index, row in enumerate(list_items(goal_list) if goal_list else [], start=1):
            note = next((element for element in row.elements()
                         if "annotation" in element.classes or "data-goal-exercise" in element.attributes), None)
            if note is None or "hidden" in note.attributes or not normalized(note.text()):
                errors.append(f"Mål {index} saknar en synlig hänvisning till uppgift eller aktivitet.")
            repeated.append(normalized(row.text(exclude=note)))
        if not repeated or repeated != goals:
            errors.append("Sista bildens mål ska återge inledningens mål i samma ordning.")

    for layout in (element for element in elements if "data-figure-work" in element.attributes):
        contents = list(layout.elements())
        tags = {element.tag for element in contents}
        if not tags.intersection({"figure", "svg", "canvas", "img"}):
            errors.append("En figurgrupp med data-figure-work ska innehålla en figur.")
        has_calculation = any("equations" in element.classes or "data-figure-calculation" in element.attributes
                              for element in contents)
        if has_calculation and "math" not in tags:
            errors.append("Beräkningen intill figuren ska använda MathML.")
    for label in (element for element in elements if "data-figure-given" in element.attributes):
        if label.tag != "math" and not any(element.tag == "math" for element in label.elements()):
            errors.append("Varje markerat givet värde i figuren ska använda MathML.")

    return errors


def git(*args):
    return check_output(["git", *args], cwd=ROOT, text=True)


def changed_lessons(base):
    paths = set()
    for entry in git("diff", "--name-status", "--no-renames", "--diff-filter=AM", base, "HEAD").splitlines():
        status, path = entry.split("\t", 1)
        if not LESSON.fullmatch(path):
            continue
        if status == "A" or GOAL_SECTION in git("show", f"{base}:{path}") or GOAL_SECTION in (ROOT / path).read_text():
            paths.add(path)
    return paths


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", help="Kontrollera även nya och ändrade lektioner sedan denna Git-revision")
    parser.add_argument("lessons", nargs="*", help="Extra lektionsfiler att kontrollera")
    args = parser.parse_args()
    lessons = REFERENCES | set(args.lessons)
    if args.base and args.base != "0" * 40:
        lessons |= changed_lessons(args.base)

    failures = 0
    for path in sorted(lessons):
        for error in check_lesson((ROOT / path).read_text(encoding="utf-8")):
            failures += 1
            print(f"{path}: {error}")
    if not failures:
        print(f"Lektionsstandard: {len(lessons)} lektioner godkända.")
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(main())
