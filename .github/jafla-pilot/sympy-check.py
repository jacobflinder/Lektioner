"""Local teacher-only calculation runner. No network or AI access."""
import sys, json, pathlib, importlib.util
def main():
    job = json.loads(sys.stdin.read(4096))
    kinds = {"primitive":{"f","F"},"integral":{"f","a","b"},"complex":{"a","b"},"ode":{"a","y","initial"},"force":{"push","friction","mass"},"circle":{"v","r"},"choose":{"n","k"}}
    if not isinstance(job,dict) or set(job)!={"kind","values"} or job["kind"] not in kinds or not isinstance(job["values"],dict) or set(job["values"])!=kinds[job["kind"]]:
        raise ValueError("Otillåten kontroll.")
    if any(not isinstance(v,str) or not 1<=len(v)<=120 for v in job["values"].values()):
        raise ValueError("Ogiltigt uttryck.")
    engine_path = pathlib.Path(__file__).resolve().parents[2] / "jafla" / "rosttest" / "engine.py"
    spec = importlib.util.spec_from_file_location("jafla_engine", engine_path)
    engine = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(engine)
    print(engine.run_json(json.dumps(job, ensure_ascii=False)))
if __name__=="__main__":
    try:
        main()
    except Exception:
        print(json.dumps({"ok":False,"error":"Kontrollen kunde inte genomföras. SymPy måste finnas lokalt och uttrycket vara tillåtet."},ensure_ascii=False))
