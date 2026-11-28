"""Rebuild the Wolverhampton private hire practice bank and its source map."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]
HERE=Path(__file__).resolve().parent
SPEC=json.loads((HERE/'spec.json').read_text())

def assemble(paths):
 groups={k:[] for k in SPEC['categories']}
 for p in paths:
  for row in json.loads(p.read_text()):
   if len(row)!=8 or not all(isinstance(v,str) and v for v in row):raise ValueError(f'Invalid row: {p}')
   groups[row[0]].append(row[1:])
 bank=[];sources={}
 for cat,(seg,per) in SPEC['categories'].items():
  for i,(stem,key,a,b,c,exp,source) in enumerate(groups[cat]):
   opts=[a,b,c];opts.insert(len(bank)%4,key);qid=f"{SPEC['prefix']}-{seg}-{i+1:03}"
   bank.append(dict(type=SPEC['stateCode'],state='ALL',questionId=qid,category=cat,question=stem,**dict(zip(['optionA','optionB','optionC','optionD'],opts)),correctAnswer='ABCD'[len(bank)%4],correctIndex=len(bank)%4,explanation=exp))
   sources[qid]=source
 return bank,sources
if __name__=='__main__':
 bank,sources=assemble(sorted(p for p in HERE.glob('*-rows.json') if p.name != 'pilot-rows.json'))
 for cat,(_,n) in SPEC['categories'].items():
  actual=sum(q['category']==cat for q in bank)
  if actual!=4*n:raise ValueError(f'{cat}: {actual}, expected {4*n}')
 (ROOT/'data/ukwolvph-questions.json').write_text(json.dumps(bank,indent=2)+'\n')
 (HERE/'fact-map.json').write_text(json.dumps(sources,indent=2)+'\n')
 print(f'Built {len(bank)} original Wolverhampton private hire questions')
