from pathlib import Path
import json,subprocess
for p in Path("apps/web/src/i18n/translations").glob("*.json"):
 def load(ref):
  return json.loads(subprocess.check_output(["git","show",ref+":"+str(p)]))
 old=load("base-atelier"); new=load("custom")
 missing={k:v for k,v in new.items() if k not in old and k not in json.loads(p.read_text())}
 if missing:
  p.write_text(p.read_text().rstrip()[:-1].rstrip()+',\n'+',\n'.join('  "'+k+'": '+json.dumps(v,ensure_ascii=False) for k,v in missing.items())+'\n}\n')
