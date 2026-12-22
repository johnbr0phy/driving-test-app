import json
d=json.load(open('options.json'))
# picks in file order: letter+why
p=("DG AG CG DG AG BS AG AS CG CS DG CG CS AS AG DS DS AG AG DS CS DG DG CG DG DG BS BG CG BS CG AS BS CG CG BS CS CG AS DG "
"DG CG AK CS AG AG CG BG AS AS "
"BS DS CS BS CG AS BS CG "
"DG BG BS CS BG BS CG BS CG BG DS CG CS BS CG DG BG BS CG CG BS BG CG DG BG CG BG DG BG CG "
"CS CG AS DG BG BS BG BS CS CS CG BK CG AG DS BS CG CS BG AG BK CS AG CG BK CS BS").split()
assert len(p)==len(d),(len(p),len(d))
out={}
for i,(x,a) in enumerate(zip(d,p)):
    assert a[0] in x['options']
    out[x['token']]={"pick":a[0],"why":a[1]}
    if (i+1)%50==0 or i+1==len(d): json.dump(out,open('options-answers.json','w'),indent=1)
r=json.load(open('options-answers.json'))
print(len(r),len(d),all(x['token'] in r for x in d))
