#!/usr/bin/env python3
"""Offline check of a bounded, structured calculation, using the existing Jafla engine.
Not a proof, a physics-model validation, or a verification of free-text AI output.
Run only in an isolated, resource-limited subprocess. No arbitrary Python or shell.
"""
import json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "jafla" / "rosttest"))
import engine

FIELDS = {
    "primitive": {"f", "F"}, "integral": {"f", "a", "b"},
    "complex": {"a", "b"}, "ode": {"a", "y", "initial"},
    "force": {"push", "friction", "mass"}, "circle": {"v", "r"},
    "choose": {"n", "k"},
}
COURSE_KINDS = {
    "Fy1": {"force"}, "Fy2": {"circle"},
    "Ma3c": {"primitive", "integral"}, "Ma4": {"complex"},
    "Ma5": {"ode", "choose"},
}

def check(payload):
    if not isinstance(payload, dict) or set(payload) != {"course", "kind", "values", "expected"}:
        raise ValueError("Invalid request")
    course, kind, values, expected = (payload[k] for k in ("course", "kind", "values", "expected"))
    if not isinstance(course, str) or not isinstance(kind, str) or kind not in COURSE_KINDS.get(course, set()):
        raise ValueError("Unsupported course or operation")
    if not isinstance(values, dict) or set(values) != FIELDS[kind]:
        raise ValueError("Invalid operation fields")
    if any(not isinstance(v, str) or not 1 <= len(v) <= 120 for v in values.values()):
        raise ValueError("Invalid expression")
    if not isinstance(expected, str) or not 1 <= len(expected) <= 120:
        raise ValueError("Invalid expected expression")
    # Identity tasks check the zero residuals rather than a model-supplied verdict.
    if kind in {"primitive", "ode"} and expected != "0":
        raise ValueError("Residual target must be zero")
    result = engine.compute({"kind": kind, "values": values})
    if kind == "primitive":
        residuals = [result["rows"][1]["text"]]
        match = all(v == "0" for v in residuals)
        scope = "Derivatans symboliska residual; definitionsmängd och mellanled inte verifierade."
    elif kind == "ode":
        residuals = [result["rows"][1]["text"], result["rows"][3]["text"]]
        match = all(v == "0" for v in residuals)
        scope = "Differentialekvationens och begynnelsevillkorets residualer; giltighetsintervall och metod inte verifierade."
    else:
        residuals = []
        # The existing engine emits a SymPy string. Re-parse through its restricted AST,
        # not sympify/eval. Unsupported exact forms become unavailable, not a match.
        actual = engine.parse(result["primary"])
        target = engine.parse(expected)
        if actual.is_real is not True or target.is_real is not True or actual.is_finite is not True or target.is_finite is not True:
            raise ValueError("Only finite real scalar comparison supported")
        delta = engine.s.simplify(actual - target)
        if delta == 0:
            match = True
        elif delta.is_zero is False:
            match = False
        else:
            return {"status": "unavailable", "reason": "comparison-undecided"}
        scope = "Exakt skalär jämförelse för givna indata; enheter, modellvillkor, definitionsmängd, metod och AI-text inte verifierade."
    return {"status": "match" if match else "mismatch", "kind": kind,
            "course": course, "primary": result["primary"], "residuals": residuals,
            "scope": scope, "sympy": result["sympy"]}

def main():
    try:
        raw = sys.stdin.buffer.read(8193)
        if len(raw) > 8192:
            raise ValueError("Too much input")
        result = check(json.loads(raw))
    except Exception:
        result = {"status": "unavailable", "reason": "invalid-or-unsupported-calculation"}
    print(json.dumps(result, ensure_ascii=False))

if __name__ == "__main__":
    main()
