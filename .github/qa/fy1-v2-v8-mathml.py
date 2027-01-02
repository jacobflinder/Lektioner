"""Validate the generated MathML in every pilot and weekly lesson."""
import json
import re
import sys
import xml.etree.ElementTree as ET

count = 0
errors = []

def inspect(value, location):
    global count
    if isinstance(value, dict):
        for key, child in value.items():
            inspect(child, f"{location}/{key}")
    elif isinstance(value, list):
        for index, child in enumerate(value, 1):
            inspect(child, f"{location}/{index}")
    elif isinstance(value, str):
        for match in re.finditer(r"<math\b.*?</math>", value, re.S):
            count += 1
            try:
                ET.fromstring(match.group())
            except ET.ParseError as error:
                errors.append(f"{location}: {error}")

for lesson in json.load(sys.stdin):
    inspect(lesson["pages"], lesson["slug"])
if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"PASS {count} välformade MathML-uttryck")
