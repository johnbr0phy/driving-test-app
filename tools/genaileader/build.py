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
supplemental = {
 'GAL-FUN-005': [{'source':'gemma-card','locator':'Description: multimodal input and multilingual support are distinct'}],
 'GAL-APP-003': [{'source':'translate-text','locator':'Advanced text translation; target/source languages'}, {'source':'translate-docs','locator':'Introduction: formatting and layout; scanned PDF limitations'}],
 'GAL-PLT-003': [{'source':'entities','locator':'Entity types define how parameter data is extracted'}],
 'GAL-BUS-001': [{'source':'deidentify','locator':'Redaction transformation removes detected text'}],
 'GAL-BUS-003': [{'source':'iam','locator':'Access in Google Cloud'}, {'source':'kms','locator':'Overview introduction: creates and manages cryptographic keys'}, {'source':'armor','locator':'Overview and security policies: application protection'}],
}
for qid, refs in supplemental.items():
 facts[qid]['supportingSources']=refs
(HERE/'pilot-bank.json').write_text(json.dumps(bank,indent=2,ensure_ascii=False)+'\n')
(HERE/'fact-map.json').write_text(json.dumps(facts,indent=2)+'\n')
print(f'Built {len(bank)} original pilot items')
