#!/usr/bin/env python3
"""Build original KCSA items and their question-specific primary-source map."""
import json, hashlib
from pathlib import Path
from pilot import ROWS
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
URLS={
 'client-auth':'https://kubernetes.io/docs/reference/access-authn-authz/authentication/',
 'validating-policy':'https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/',
 'istio-security':'https://istio.io/latest/docs/concepts/security/',
 'oscal':'https://pages.nist.gov/OSCAL/',
 'whitepaper':'https://tag-security.cncf.io/community/resources/security-whitepaper/v2/cloud-native-security-whitepaper/',
 'checklist':'https://kubernetes.io/docs/concepts/security/security-checklist/',
 'kubelet':'https://kubernetes.io/docs/reference/access-authn-authz/kubelet-authn-authz/',
 'volumes':'https://kubernetes.io/docs/concepts/storage/persistent-volumes/',
 'kubeconfig':'https://kubernetes.io/docs/tasks/access-application-cluster/configure-access-multiple-clusters/',
 'pod-security-admission':'https://kubernetes.io/docs/concepts/security/pod-security-admission/',
 'rbac':'https://kubernetes.io/docs/reference/access-authn-authz/rbac/',
 'network-policy':'https://kubernetes.io/docs/concepts/services-networking/network-policies/',
 'secrets':'https://kubernetes.io/docs/concepts/configuration/secret/',
 'quotas':'https://kubernetes.io/docs/concepts/policy/resource-quotas/',
 'auditing':'https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/',
 'security-context':'https://kubernetes.io/docs/tasks/configure-pod-container/security-context/',
}
bank=[];facts=[]
for i,(ident,category,stem,choices,explanation,source,section) in enumerate(ROWS):
 slot=i%4;options=list(choices[1:]);options.insert(slot,choices[0])
 q=dict(type='Universal',state='ALL',questionId='KCSA-'+ident[:2]+'-'+ident[2:],category=category,question=stem,**{f'option{letter}':value for letter,value in zip('ABCD',options)},correctAnswer='ABCD'[slot],correctIndex=slot,explanation=explanation)
 bank.append(q);facts.append({'questionId':q['questionId'],'source':URLS[source],'section':section,'proposition':explanation,'sha256':hashlib.sha256(json.dumps(q,sort_keys=True,separators=(',',':')).encode()).hexdigest()})
(HERE/'pilot-bank.json').write_text(json.dumps(bank,indent=2)+'\n')
(HERE/'pilot-fact-map.json').write_text(json.dumps(facts,indent=2)+'\n')
print(f'Built {len(bank)} original pilot items')
