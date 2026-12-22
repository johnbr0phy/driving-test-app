import json,sys,os
p='novice-answers.json'
d=json.load(open(p)) if os.path.exists(p) else {}
for line in sys.stdin.read().strip().split('\n'):
    t,v,r=line.split('|',2)
    d[t]={"novice":{"g":"giveaway","a":"ambiguous","k":"knowledge"}[v],"rule":r}
json.dump(d,open(p,'w'),indent=1)
print(len(d))
