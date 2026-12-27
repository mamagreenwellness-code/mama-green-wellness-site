#!/usr/bin/env python3
"""Builds index.html (and the offline single-file version) from src/."""
import base64, os, re, sys
D=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(D,'src')
rd=lambda f:open(os.path.join(S,f),encoding='utf-8').read()
app=rd('app.js')
for ph,f in [('/*ICONS*/','icons.js'),('/*DIMS*/','dims.js'),('/*ASSESS*/','assess.js'),('/*ASK*/','ask.js'),('/*PRES*/','pres.js'),('/*EATS*/','eats.js'),('/*SOCIAL*/','social.js')]:
    assert ph in app, ph; app=app.replace(ph,rd(f)+('\n'+rd('personal.js') if f=='assess.js' else ''))
HEAD='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Mama Green Wellness | Love Is a Daily Necessity</title>
<meta name="description" content="Mama Green Wellness, Atlanta: plant-forward pantry, body and household goods, Build a Box, a free 8-area Wellness Check, Mama Green Kitchen juice cleanses and meal prep, and Ask Mama, our AI helper. Expo preview.">
<meta name="claude:search" content="Mama Green Wellness Expo edition website: signature opening, 7-chapter home story, four shopping modes, 2.5D Build a Box, My Home, Wellness Check, Mama Green Grow, Partner With Mama, Mama Green Kitchen provider profile, Ask Mama AI, Expo presentation mode">
<meta name="theme-color" content="#00674B">
<link rel="icon" href="img/orchard-mark.svg" type="image/svg+xml">
FONTS
<style>
'''
FONTS='''<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..700&family=Manrope:wght@400;500;600;700;800&family=Caveat:wght@500;700&display=swap" rel="stylesheet">'''
def build(offline=False):
    h=HEAD.replace('FONTS','' if offline else FONTS)+rd('base.css')+'\n'+rd('new.css')+'\n</style>\n</head>\n<body>\n'+rd('body.html')+'\n<script>\n'+rd('data.js')+'\n'+app+'\n</script>\n</body>\n</html>\n'
    if offline:
        img=os.path.join(D,'img')
        def inline(m):
            f=m.group(1); p=os.path.join(img,f)
            if not os.path.exists(p): return m.group(0)
            mt='image/svg+xml' if f.endswith('.svg') else 'image/jpeg'
            return 'data:%s;base64,%s'%(mt,base64.b64encode(open(p,'rb').read()).decode())
        # JS builds paths like `img/${x}`; give it a lookup table instead
        table={f:inline(re.match(r'(.*)', f)) for f in sorted(os.listdir(img))}
        h=re.sub(r'(?<![\w$/{])img/([\w.\-]+\.(?:jpg|svg))', inline, h)
        js='const IMG_DATA='+repr(table).replace("'",'"')+';\n'
        h=h.replace('<script>\n','<script>\n'+js,1)
        h=re.sub(r'img/\$\{([^}]+)\}', r'${IMG_DATA[\1]||"img/"+\1}', h)
        h=h.replace('<link rel="icon" href="img/orchard-mark.svg"','<link rel="icon" href="'+table['orchard-mark.svg']+'"')
    return h
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(build())
if '--offline' in sys.argv:
    os.makedirs(os.path.join(D,'dist'),exist_ok=True)
    open(os.path.join(D,'dist','mama-green-expo-offline.html'),'w',encoding='utf-8').write(build(True))
import subprocess
subprocess.run(['/opt/node22/bin/node' if os.path.exists('/opt/node22/bin/node') else 'node',os.path.join(D,'tools_prompt.js')],check=True)
print('built')
