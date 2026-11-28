/*<hgl-voice>*/{
const HVR=v=>(/natural|neural|online/i.test(v.name)?100:0)+(/google/i.test(v.name)?40:0)+(/^sk/i.test(v.lang)?20:/^cs/i.test(v.lang)?8:0)+(v.localService?0:3);
const HVF=/vikt|vlasta|zuzan|laura|hana|eva|petra|lenka|jana|female/i,HVM=/luk|filip|anton|jakub|peter|male/i;
const HVnat=v=>!!v&&HVR(v)>=100;
const HVlist=()=>{try{return speechSynthesis.getVoices().filter(v=>/^(sk|cs)/i.test(v.lang)).sort((a,b)=>HVR(b)-HVR(a))}catch(e){return[]}};
/* najprirodzenejsi hlas pre muza / zenu; radsej prirodzeny hlas inej skupiny nez roboticky */
const HVget=sex=>{const L=HVlist();if(!L.length)return null;const nm=S.save&&S.save.voiceName;
  if(nm&&nm!=="auto"){const f=L.find(v=>v.name===nm);if(f)return f}
  const want=sex==="f"?HVF:HVM,other=sex==="f"?HVM:HVF;
  const sk=L.filter(v=>/^sk/i.test(v.lang)),pool=sk.some(HVnat)?sk:L;
  return pool.find(v=>HVnat(v)&&want.test(v.name))||pool.find(v=>HVnat(v)&&!other.test(v.name))||pool.find(HVnat)||pool.find(v=>want.test(v.name))||pool[0]};
/* text pre citanie nahlas: skratky a znaky ako slova */
const HVtxt=t=>{let s=String(t==null?"":t);
  s=s.replace(/<[^>]+>/g,"").replace(/[„“”"…*_~]/g,"").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"");
  s=s.replace(/\s*[·•→|]\s*/g,", ").replace(/\s+[–—]\s+/g,", ");
  s=s.replace(/\b([A-Z]{2})[ -]?(\d{3})[ -]?([A-Z]{2})\b/g,(m,a,b,c)=>a.split("").join(" ")+", "+b.split("").join(" ")+", "+c.split("").join(" "));
  s=s.replace(/(\d)\.(\d+)(?=\s*(?:km|m|s)\b|\s*[%‰])/g,"$1,$2");
  s=s.replace(/(\d)\s*km\/h/g,"$1 kilometrov za hodinu").replace(/km\/h/g,"kilometrov za hodinu").replace(/(\d)\s*km\b/g,"$1 kilometrov").replace(/(\d)\s*m\b/g,"$1 metrov");
  s=s.replace(/(\d)\s*%/g,"$1 percent").replace(/(\d)\s*‰/g,"$1 promile").replace(/(\d)\s*€/g,"$1 eur").replace(/€\s*(\d[\d\s]*)/g,"$1 eur");
  s=s.replace(/EČV/g,"evidenčné číslo").replace(/(^|\s)č\.\s*/g,"$1číslo ").replace(/\bul\.\s*/g,"ulica ").replace(/(\d)\s*min\b/g,"$1 minút");
  return s.replace(/\s{2,}/g," ").replace(/,\s*,/g,",").trim()};
const HVspeak=(text,sex,o)=>{o=o||{};const v=HVget(sex);if(!v)return false;const u=new SpeechSynthesisUtterance(HVtxt(text));u.voice=v;u.lang=v.lang;
  u.rate=o.rate||(HVnat(v)?1.03:1);u.pitch=o.pitch||1;u.volume=o.vol||.95;if(o.cancel!==false)speechSynthesis.cancel();speechSynthesis.speak(u);return true};
window.__hvGet=HVget;window.__hvTxt=HVtxt;
SFX.say=function(text,sex){try{if(!this.on||S.save.voice===false||!window.speechSynthesis)return;HVspeak(text,sex)}catch(e){}};
try{VOX.pick=function(){const v=HVget("m");this.v=v;this.ok=!!v;return v}}catch(e){}
/* nastavenia: vyber hlasu a skuska */
window.__hvOpts=()=>{const L=HVlist(),cur=(S.save&&S.save.voiceName)||"auto";
  return'<option value="auto"'+(cur==="auto"?" selected":"")+'>Automaticky – najprirodzenejší</option>'+L.map(v=>'<option value="'+esc(v.name)+'"'+(v.name===cur?" selected":"")+'>'+esc(v.name.replace(/^Microsoft\s+/,"").replace(/\s*-\s*(Slovak|Czech).*$/,""))+(HVnat(v)?" ★":"")+'</option>').join("")};
window.__hvTip=()=>{const L=HVlist();if(!L.length)return"Prehliadač zatiaľ neponúka slovenský hlas.";
  if(L.some(HVnat))return"★ = prirodzený (neurónový) hlas. Ženy hovoria hlasom "+((HVget("f")||{}).name||"").replace(/^Microsoft\s+/,"").replace(/\s*-.*$/,"")+", muži hlasom "+((HVget("m")||{}).name||"").replace(/^Microsoft\s+/,"").replace(/\s*-.*$/,"")+".";
  return"Tento prehliadač má len robotický hlas. Prirodzené hlasy Viktória a Lukáš (Natural) má Microsoft Edge pri pripojení na internet."};
window.__hvTest=()=>{try{const s=S.save;const on=SFX.on&&s.voice!==false;if(!on){toast("Hlasy sú vypnuté (tlačidlo hlasu hore).");return}
  HVspeak("Dobrý deň, policajná kontrola. Predložte mi, prosím, vodičský preukaz a doklady od vozidla.","m");
  const v2=HVget("f");if(v2)setTimeout(()=>HVspeak("Hliadka 158, tu operačné stredisko. Na diaľnici D1 pri Senci je nehoda, rýchlosť 130 km/h.","f",{cancel:false}),200)}catch(e){}};
try{speechSynthesis.addEventListener("voiceschanged",()=>{const el=document.getElementById("hv-pick");if(el){el.innerHTML=window.__hvOpts();const t=document.getElementById("hv-tip");if(t)t.textContent=window.__hvTip()}})}catch(e){}
}/*</hgl-voice>*/