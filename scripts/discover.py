"""Discover public official URLs from Wikidata, verify HTTP response, persist audit history."""
import collections, concurrent.futures, datetime as dt, html, ipaddress, json, re, socket, sys, time, unicodedata
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, urlencode
from urllib.request import Request, build_opener, HTTPRedirectHandler, urlopen, ProxyHandler
from urllib.error import HTTPError

ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/'public/data'
UA='WebAtlasGlobal/1.0 (public web directory; https://github.com/lucas266i/webatlas-global)'
COUNTRIES = dict(x.split(':') for x in 'CO:Q739 MX:Q96 AR:Q414 CL:Q298 PE:Q419 EC:Q736 BR:Q155 ES:Q29 US:Q30 GB:Q145 CA:Q16 DE:Q183 FR:Q142 IT:Q38 PT:Q45 NL:Q55 BE:Q31 CH:Q39 AT:Q40 NO:Q20 SE:Q34 DK:Q35 FI:Q33 IE:Q27 AU:Q408 NZ:Q664 JP:Q17 KR:Q884 IN:Q668 SG:Q334 CN:Q148 ZA:Q258 NG:Q1033 KE:Q114 EG:Q79 MA:Q1028 UY:Q77 PY:Q733 BO:Q750 CR:Q800 PA:Q804 DO:Q786 GT:Q774 HN:Q783 SV:Q792 NI:Q811 CU:Q241 VE:Q717 CZ:Q213 PL:Q36 GR:Q41 RO:Q218 TR:Q43 ID:Q252 MY:Q833 TH:Q869 VN:Q881 PH:Q928 IL:Q801 AE:Q878 SA:Q851 IS:Q189 UA:Q212 HR:Q224 RS:Q403 HU:Q28 SK:Q214 SI:Q215 EE:Q191 LV:Q211 LT:Q37 BG:Q219 TN:Q948 GH:Q117 TZ:Q924 SN:Q1041'.split())
LANGS={'Q1321':'es','Q1860':'en','Q150':'fr','Q188':'de','Q5146':'pt','Q652':'it','Q5287':'ja','Q7850':'zh','Q9176':'ko','Q7411':'nl','Q7737':'ru','Q13955':'ar','Q1568':'hi','Q809':'pl','Q256':'tr'}
def read(name,default):
    p=DATA/name
    return json.loads(p.read_text()) if p.exists() else default
def write(name,obj):
    p=DATA/name; tmp=p.with_suffix('.tmp')
    tmp.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n');tmp.replace(p)
def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if not unicodedata.combining(c))
def tokens(s): return set(re.findall(r'[a-z0-9]{3,}',norm(s)))
def host(url):
    try: return (urlsplit(url).hostname or '').lower().removeprefix('www.').rstrip('.')
    except ValueError: return ''
def candidate_url(url):
    try:
        p=urlsplit(url)
        if p.scheme not in ('http','https') or p.username or p.password or p.port not in (None,80,443) or '.' not in (p.hostname or ''): return None
        if any(ord(c)<33 for c in url):return None
        return urlunsplit((p.scheme,p.netloc,p.path or '/',p.query,''))
    except ValueError: return None
def public_url(url):
    url=candidate_url(url)
    if not url: raise ValueError('invalid URL')
    for info in socket.getaddrinfo(urlsplit(url).hostname,None):
        if not ipaddress.ip_address(info[4][0]).is_global: raise ValueError('private IP')
    return url
class PublicRedirect(HTTPRedirectHandler):
    max_redirections=4
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        return super().redirect_request(req,fp,code,msg,headers,public_url(newurl))
def verify(site):
    try:
        u=public_url(site['url'])
        op=build_opener(ProxyHandler({}),PublicRedirect())
        with op.open(Request(u,headers={'User-Agent':UA,'Accept':'text/html,application/xhtml+xml'}),timeout=8) as r:
            if not 200<=r.status<300 or 'html' not in r.headers.get('Content-Type','').lower(): return None
            final=public_url(r.geturl()); raw=r.read(100000).decode('utf-8','replace')
            if not raw.strip():return None
            low=raw.lower()
            if any(x in low for x in ('domain is for sale','this domain is for sale','domain has expired','domain parking','buy this domain','just a moment...','verify you are human','access denied')):return None
            lang=re.search(r'<html[^>]*\blang=["\']?([a-zA-Z]{2,3})',raw,re.I)
            if lang and site['language']=='?':site['language']=lang.group(1).lower()
            site.update(url=final,status='active',verifiedAt=dt.datetime.now(dt.timezone.utc).isoformat(),httpStatus=r.status)
            return site
    except Exception:return None
def request_json(url,params,accept='application/json',timeout=45):
    request=Request(url+'?'+urlencode(params),headers={'User-Agent':UA,'Accept':accept})
    with urlopen(request,timeout=timeout) as res:return json.load(res)
def discover_country(code,offset):
    q=COUNTRIES[code]
    query=f'SELECT DISTINCT ?item ?website WHERE {{ ?item wdt:P17 wd:{q}; wdt:P856 ?website . }} LIMIT 300 OFFSET {offset}'
    js=request_json('https://query.wikidata.org/sparql',{'query':query,'format':'json'},'application/sparql-results+json',35)
    rows=js['results']['bindings']
    return [(x['item']['value'].rsplit('/',1)[-1],x['website']['value']) for x in rows]
def entities(ids):
    js=request_json('https://www.wikidata.org/w/api.php',{'action':'wbgetentities','ids':'|'.join(ids),'props':'labels|descriptions|claims','languages':'es|en','languagefallback':1,'format':'json'},timeout=30)
    return js.get('entities',{})
def vals(entity,p):return [row['mainsnak'].get('datavalue',{}).get('value') for row in entity.get('claims',{}).get(p,[])]
ALIASES={'university':'Educación superior','college':'Educación superior','school':'Educación escolar','museum':'Arte','library':'Patrimonio','newspaper':'Prensa general','football':'Fútbol','radio':'Radio','hospital':'Medicina','bank':'Banca','research':'Investigación científica','software':'Software libre','government':'Gobierno','municipality':'Gobierno','city':'Ciudades y movilidad','church':'Religión','airport':'Transporte','railway':'Transporte','hotel':'Alojamiento','company':'Gestión empresarial','association':'Organizaciones sociales','foundation':'Organizaciones sociales','university press':'Edición y publicaciones','nature reserve':'Medio ambiente','publisher':'Edición y publicaciones','restaurant':'Gastronomía','insurance':'Seguros','tourism':'Turismo','television':'Medios audiovisuales','football club':'Fútbol','theatre':'Entretenimiento'}
def classify(name,desc,tax):
    text=norm(name+' '+desc); words=tokens(text)
    ranked=[]
    for label,code,_,subs in tax:
        best=0; sub='Sin clasificar'
        for s in subs:
            if re.search(r'\b'+re.escape(norm(s))+r'\b',text) and len(norm(s))>3:best=max(best,4+len(norm(s))/100);sub=s
        score=best+(5 if re.search(r'\b'+re.escape(norm(label))+r'\b',text) else 0)
        if any(norm(alias) in text and dest==label for alias,dest in ALIASES.items()):score+=4
        if score:ranked.append((score,code,sub))
    if not ranked:return 'SC','Sin clasificar'
    _,cat,sub=max(ranked);return cat,sub
def entity_record(qid,url,entity,code,tax):
    labels=entity.get('labels',{});descs=entity.get('descriptions',{})
    name=(labels.get('es') or labels.get('en') or {}).get('value') or host(url)
    desc=(descs.get('es') or descs.get('en') or {}).get('value','')
    if not desc:return None
    cat,sub=classify(name,desc,tax)
    langs={LANGS.get(x.get('id')) for x in vals(entity,'P407') if isinstance(x,dict)}-{None}
    return {'name':name,'url':url,'cat':cat,'sub':sub,'country':code,'language':next(iter(langs)) if len(langs)==1 else 'multi' if len(langs)>1 else '?','desc':desc,'tags':desc,'source':'verified','sourceUrl':'https://www.wikidata.org/wiki/'+qid,'qid':qid,'addedAt':dt.datetime.now(dt.timezone.utc).isoformat()}
def main():
    catalog=read('discovered.json',[]);state=read('state.json',{'offsets':{},'index':0});history=read('history.json',[])
    tax=read('taxonomy.json',[]);seed=read('seed.json',[])
    assert len(seed)==243,'missing original catalog'
    existing={host(x['url']) for x in seed+catalog}; target=100;added=[];errors=[];checked=0;discovered=0
    day=dt.datetime.now(dt.timezone.utc).date().isoformat()
    already=sum(1 for x in catalog if x.get('addedAt','')[:10]==day)
    limit=max(0,target-already);start=time.monotonic()
    for turn in range(min(10,len(COUNTRIES))):
        if len(added)>=limit or time.monotonic()-start>390:break
        codes=list(COUNTRIES);code=codes[state.get('index',0)%len(codes)]; state['index']=state.get('index',0)+1
        offset=state['offsets'].get(code,0)
        try: pairs=discover_country(code,offset)
        except Exception as e:errors.append(code+': '+str(e)[:200]);continue
        state['offsets'][code]=offset+len(pairs) if len(pairs)>=300 else 0
        candidates=[];pending=set()
        for qid,url in pairs:
            url=candidate_url(url);h=host(url or '')
            if not url or not h or h in existing or h in pending:continue
            pending.add(h);candidates.append((qid,url))
        discovered+=len(candidates)
        for i in range(0,len(candidates),50):
            if len(added)>=limit or time.monotonic()-start>390:break
            batch=candidates[i:i+50]
            try: es=entities(list(dict.fromkeys(q for q,u in batch)))
            except Exception as e:errors.append('entities: '+str(e)[:200]);continue
            records=[r for q,u in batch if (r:=entity_record(q,u,es.get(q,{}),code,tax))]
            checked+=len(records)
            with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
                for r in pool.map(verify,records):
                    if not r or len(added)>=limit:continue
                    h=host(r['url'])
                    if h and h not in existing:
                        existing.add(h);added.append(r)
        print(code,'new',len(added),'checked',checked,flush=True)
    catalog.extend(added)
    status={'timestamp':dt.datetime.now(dt.timezone.utc).isoformat(),'target':target,'added':len(added),'today':already+len(added),'total':len(seed)+len(catalog),'checked':checked,'candidates':discovered,'errors':errors,'metTarget':already+len(added)>=target}
    history.insert(0,status)
    write('discovered.json',catalog);write('state.json',state);write('history.json',history[:400]);write('status.json',status)
    print(json.dumps(status,ensure_ascii=False))
if __name__=='__main__':main()
