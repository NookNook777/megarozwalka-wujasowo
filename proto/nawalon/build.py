import json,base64,mimetypes,sys
def inl(o):
    if isinstance(o,dict):return {k:inl(v) for k,v in o.items()}
    if isinstance(o,str) and o.startswith('@@'):
        p=o[2:];mt='audio/mpeg' if p.endswith('.mp3') else 'image/png'
        return 'data:%s;base64,%s'%(mt,base64.b64encode(open(p,'rb').read()).decode())
    return o
A=inl(json.load(open('assets.json')))
code=open('game.js').read().replace('__ASSETS__',json.dumps(A),1)
out=open('shell.html').read().replace('__SCRIPT__',code,1)
open('dist.html','w').write(out);print(len(out))
