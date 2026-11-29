#!/usr/bin/env python3
"""Build original category drafts; --release requires the complete 200-item blueprint."""
import argparse, hashlib, json, runpy
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
spec=json.loads((HERE/'spec.json').read_text())
pilot=runpy.run_path(str(HERE/'pilot.py'))['ROWS']
files={'FUN':'fundamentals','APP':'applications','PLT':'platform','PRM':'prompting','QUA':'quality','BUS':'business'}
parser=argparse.ArgumentParser();parser.add_argument('--release',action='store_true');args=parser.parse_args()
bank=[];facts={}
for cat in spec['categories']:
 seg=cat['segment'];rows=[r for r in pilot if r[0]==seg]
 source=HERE/(files[seg]+'.py')
 if source.exists():
  for stem,options,explanation,ref,locator in runpy.run_path(str(source))['ROWS']:
   rows.append((seg,stem,options,len(rows)%4,explanation,ref,locator))
 if args.release:assert len(rows)==cat['pool'],(seg,len(rows),cat['pool'])
 for n,(_,stem,opts,key,explanation,ref,locator) in enumerate(rows,1):
  qid=f'GAL-{seg}-{n:03d}'
  q={'type':'GENAILEADER','state':'ALL','questionId':qid,'category':cat['key'],'question':stem,**dict(zip(('option'+x for x in 'ABCD'),opts)),'correctAnswer':'ABCD'[key],'correctIndex':key,'explanation':explanation}
  bank.append(q);facts[qid]={'source':ref,'locator':locator,'itemSha256':hashlib.sha256(json.dumps(q,sort_keys=True,ensure_ascii=False).encode()).hexdigest()}
pilot_facts=json.loads((HERE/'fact-map.json').read_text())
for qid,f in pilot_facts.items():
 assert facts[qid]['itemSha256']==f['itemSha256'],qid
 if 'supportingSources'in f:facts[qid]['supportingSources']=f['supportingSources']
supplemental=HERE/'additional-sources.json'
if supplemental.exists():
 for qid,refs in json.loads(supplemental.read_text()).items():
  assert qid in facts,qid
  facts[qid]['supportingSources']=refs
output=ROOT/'data/genaileader-questions.json' if args.release else HERE/'draft-bank.json'
output.parent.mkdir(exist_ok=True)
output.write_text(json.dumps(bank,indent=2,ensure_ascii=False)+'\n')
(HERE/'full-fact-map.json').write_text(json.dumps(facts,indent=2)+'\n')
print(f'Built {len(bank)} original items: {output}')
