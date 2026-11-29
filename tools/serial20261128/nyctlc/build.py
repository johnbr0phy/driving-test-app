#!/usr/bin/env python3
import json, pathlib, sys
from pilot import ROWS
HERE=pathlib.Path(__file__).resolve().parent
out=pathlib.Path(sys.argv[1])
counts={}; bank=[]; facts=[]
for i,(cat,seg,stem,options,explanation,locator) in enumerate(ROWS):
 counts[seg]=counts.get(seg,0)+1
 qid=f'NYCTLC-{seg}-{counts[seg]:03d}'
 answer=i%4
 ordered=options[1:]; ordered.insert(answer, options[0])
 bank.append(dict(type='NYCTLC',state='ALL',questionId=qid,category=cat,question=stem,**dict(zip(['optionA','optionB','optionC','optionD'],ordered)),correctAnswer='ABCD'[answer],correctIndex=answer,explanation=explanation))
 facts.append(dict(questionId=qid,locator=locator))
out.write_text(json.dumps(bank,indent=2)+'\n')
out.with_suffix('.facts.json').write_text(json.dumps(facts,indent=2)+'\n')
print(len(bank),out)
