"""Tiny exact-replace helper: raises if a target string is missing."""
def sub(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(p,a[:90])
        s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='\n').write(s)
