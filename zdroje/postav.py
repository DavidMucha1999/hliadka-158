# Zostavi hru zo zdrojovych suborov v src/:
#   src/hra.html   sablona stranky; @@css:subor@@ vlozi src/css/subor, @@js@@ vlozi vsetky src/js/*.js v poradi podla nazvu
# Pouzitie: python postav.py [vystup]      (predvolene ../Hliadka 158.html)
import re,os,sys,glob
here=os.path.dirname(os.path.abspath(__file__));src=os.path.join(here,"src")
def rd(p):return open(p,encoding="utf8",newline="").read()
t=rd(os.path.join(src,"hra.html"))
js="".join(rd(f) for f in sorted(glob.glob(os.path.join(src,"js","*.js"))))
t=re.sub(r"@@css:([^@]+)@@",lambda m:rd(os.path.join(src,"css",m.group(1))),t)
assert t.count("@@js@@")==1,"sablona musi obsahovat prave jedno @@js@@"
t=t.replace("@@js@@",js)
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(here,"..","Hliadka 158.html")
open(out,"w",encoding="utf8",newline="").write(t)
print("zostavene:",len(t),"znakov")
