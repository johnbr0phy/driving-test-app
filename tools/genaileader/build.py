#!/usr/bin/env python3
import json,hashlib
from pathlib import Path
from pilot import ROWS
HERE=Path(__file__).resolve().parent
spec=json.loads((HERE/'spec.json').read_text())
cat={x['segment']:x['key'] for x in spec['categories']}
counts={};bank=[];facts={}
for seg,stem,options,key,explanation,source,locator in ROWS:
 counts[seg]=counts.get(seg,0)+1
 qid=f'GAL-{seg}-{counts[seg]:03d}'
 row={'type':'GENAILEADER','state':'ALL','questionId':qid,'category':cat[seg],'question':stem,**dict(zip(('option'+x for x in 'ABCD'),options)),'correctAnswer':'ABCD'[key],'correctIndex':key,'explanation':explanation}
 bank.append(row);facts[qid]={'source':source,'locator':locator,'itemSha256':hashlib.sha256(json.dumps(row,sort_keys=True,ensure_ascii=False).encode()).hexdigest()}
(HERE/'pilot-bank.json').write_text(json.dumps(bank,indent=2,ensure_ascii=False)+'\n')
(HERE/'fact-map.json').write_text(json.dumps(facts,indent=2)+'\n')
print(f'Built {len(bank)} original pilot items')
