# Saca de assets/js/data.js los eventos y servicios, y los guarda en assets/eventos.json para la App Faro Pastoral.
# Correrlo cada vez que cambien los eventos o servicios de data.js, antes de publicar:  python .github/scripts/eventos.py
import re,json
s=open('assets/js/data.js',encoding='utf8').read()
def lista(k):
    i=s.index('\n  '+k+': [')+len('\n  '+k+': '); t=s[i:]; out=[];n=0
    for m in re.finditer(r'"(?:\\.|[^"\\])*"|/\*.*?\*/|//[^\n]*|[\[\]{}]|(\w+)(?=\s*:)|,(?=\s*[\]}])|[^"\[\]{}/\w,]+|.',t,re.S):
        x=m[0]
        if x.startswith(('/*','//')): continue
        if x in '[{': n+=1
        if x in ']}': n-=1
        out.append(f'"{x}"' if m[1] else x)
        if n==0: break
    return json.loads(re.sub(r',(\s*[\]}])',r'\1',''.join(out)))
limpio=lambda o:{k:v for k,v in o.items() if v not in (None,'',False) or v==0 and v is not False}
def filas(l): return '[\n'+',\n'.join('    '+json.dumps(limpio(x),ensure_ascii=False,separators=(',',':')) for x in l)+'\n  ]'
S=[dict(dia=x['day'],hora=x['time'],nombre=x['name'],nombre_en=x['name_en']) for x in lista('services')]
g=lambda e:dict(fecha=e['date'],fin=e.get('end'),hora=e.get('time'),titulo=e['title'],titulo_en=e.get('title_en'),lugar=e.get('place'),lugar_en=e.get('place_en'),cerrado=e.get('closed'),tentativa=e.get('tentative'))
E=[g(e) for e in lista('events')]
assert S and E and all(re.fullmatch(r'\d{4}-\d\d-\d\d',e['fecha']) and e['titulo'] for e in E), 'falta la fecha o el título de un evento'
open('assets/eventos.json','w',encoding='utf8',newline='\n').write('{\n  "servicios": '+filas(S)+',\n  "eventos": '+filas(E)+'\n}\n')
print(len(S),len(E))
