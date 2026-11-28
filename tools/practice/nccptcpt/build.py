"""Build original NCCPT items and fact mapping from editable source rows."""
import json,sys
from fractions import Fraction
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[2]
SPEC=json.loads((HERE/'spec.json').read_text())
def assemble(paths,pilot=False):
 groups={x['key']:[] for x in SPEC['categories']}
 for path in paths:
  for row in json.loads(path.read_text()):
   if len(row)!=8 or not all(isinstance(v,str) and v for v in row):raise ValueError(f'Malformed source row in {path}')
   groups[row[0]].append(row[1:])
 bank=[];facts={}
 for cat in SPEC['categories']:
  rows=groups[cat['key']]
  if not pilot and len(rows)!=cat['pool']:raise ValueError(f"{cat['key']}: {len(rows)} expected {cat['pool']}")
  for i,(stem,key,a,b,c,exp,source) in enumerate(rows):
   index=len(bank)%4;opts=[a,b,c];opts.insert(index,key)
   if len(set(opts))!=4:raise ValueError('Repeated option within item')
   qid=f"NCCPT-{cat['segment']}-{i+1:03}"
   bank.append(dict(id=qid,section='cpt',test=1 if pilot or i<cat['perTest'] else 2,module=1,domain=cat['key'],skill=cat['label'],difficulty=2,format='single',stem=stem,options=opts,correct=[index],explanation=exp))
   facts[qid]=source
 return bank,facts
if __name__=='__main__':
 pilot='--pilot' in sys.argv
 paths=[HERE/'pilot-rows.json'] if pilot else sorted(p for p in HERE.glob('*-rows.json') if p.name!='pilot-rows.json')
 bank,facts=assemble(paths,pilot)
 if not pilot:
  # The v2 runner sorts IDs. Give each test numeric IDs in a proportional
  # domain weave so full and half-length practice both cover all domains.
  woven=[];mapped={};source_ids={}
  for test in (1,2):
   slots=[]
   for rank,cat in enumerate(SPEC['categories']):
    items=[q for q in bank if q['test']==test and q['domain']==cat['key']]
    for n,q in enumerate(items):slots.append((Fraction(2*n+1,2*len(items)),rank,q))
   for n,(_,_,q) in enumerate(sorted(slots,key=lambda x:(x[0],x[1])),1):
    old=q['id'];new=f'NCCPT-T{test}-{n:03}';q['id']=new
    mapped[new]=facts[old];source_ids[new]=old;woven.append(q)
  bank,facts=woven,mapped
  (HERE/'source-ids.json').write_text(json.dumps(source_ids,indent=2)+'\n')
 out=HERE/'pilot.json' if pilot else ROOT/'data/v2/nccptcpt/questions.json'
 out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(bank,indent=2)+'\n')
 (HERE/('pilot-fact-map.json' if pilot else 'fact-map.json')).write_text(json.dumps(facts,indent=2)+'\n')
 print(f'Built {len(bank)} NCCPT items: {out}')
