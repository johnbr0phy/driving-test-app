#!/usr/bin/env python3
"""Build the original NYC TLC bank from individually sourced editable rows."""
import argparse,json,pathlib
HERE=pathlib.Path(__file__).resolve().parent
ROOT=HERE.parents[2]
p=argparse.ArgumentParser();p.add_argument('--out',type=pathlib.Path,default=ROOT/'data/nyctlc-questions.json');p.add_argument('--partial',action='store_true');a=p.parse_args()
spec=json.loads((HERE/'spec.json').read_text());bank=[];facts=[]
for category,(segment,per_test,label) in spec['categories'].items():
 rows=json.loads((HERE/(category+'.json')).read_text())
 if not a.partial: assert len(rows)==per_test*4,(category,len(rows))
 for i,row in enumerate(rows):
  assert row['category']==category
  assert row['questionId']==f'NYCTLC-{segment}-{i+1:03d}'
  opts=row['options'];assert len(opts)==len(set(opts))==4
  answer=i%4;ordered=opts[1:];ordered.insert(answer,opts[0])
  bank.append(dict(type='NYCTLC',state='ALL',questionId=row['questionId'],category=category,question=row['question'],**dict(zip(['optionA','optionB','optionC','optionD'],ordered)),correctAnswer='ABCD'[answer],correctIndex=answer,explanation=row['explanation']))
  facts.append(dict(questionId=row['questionId'],**row['source']))
a.out.parent.mkdir(parents=True,exist_ok=True);a.out.write_text(json.dumps(bank,ensure_ascii=False,indent=2)+'\n')
if not a.partial:(HERE/'fact-map.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2)+'\n')
print(len(bank),a.out)
