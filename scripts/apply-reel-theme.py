from pathlib import Path
import math,json
r=Path(__file__).resolve().parent.parent
mapping={'#1a191b':'#2e2b31','#ece4da':'#f3edf6','#f59371':'#ffc247','#a9bda1':'#b4a1c9','#d6b7cb':'#d9cee6','#b7bfdb':'#9883ad','#d5c777':'#ffc247','#c0b8b0':'#c9bfd1','#bfb7af':'#c9bfd1','#615d58':'#f3edf633','#242225':'#3d3646','#293d29':'#2e2b31','#425d35':'#75648c','#e8eddc':'#d9cee6','#fafbf6':'#f3edf6','#c2b0dc':'#75648c','#b4d58a':'#6c5c82','#f3da8a':'#7c678e','#f2afc0':'#715c82'}
files=['src/styles.css','src/editorial-scenes.json','components/ui/food-hero.tsx','components/ui/editorial-motion.tsx','components/ui/kinetic-text.tsx','framer/EditorialMotion.tsx','framer/KineticText.tsx','framer/EnquiryForm.tsx','framer/ProductBrowser.tsx']
for name in files:
 p=r/name;s=p.read_text(encoding='utf-8')
 for a,b in mapping.items():s=s.replace(a,b).replace(a.upper(),b)
 if 'food-hero' in name:
  s=s.replace("color:'#2e2b31'","color:'#f3edf6'").replace("#293d2966","#f3edf655")
  s=s.replace("height:mobile?'min(780px,calc(100svh - 76px))':'min(900px,calc(100svh - 98px))'","height:mobile?'min(780px,calc(100dvh - 76px))':'min(900px,calc(100dvh - 98px))'")
  s=s.replace("borderRadius:8","borderRadius:18").replace("borderRadius:3","borderRadius:mobile?10:6")
  s=s.replace("background:'currentColor'","background:'#ffc247'")
  s=s.replace(".manna-food-hero a:hover{color:#182b18}",".manna-food-hero a:hover{color:#ffc247}")
  s=s.replace("outline:3px solid #2e2b31","outline:3px solid #ffc247")
  s=s.replace("minHeight:44}}>EXPLORE OUR FOOD","minHeight:44,background:'#ffc247',color:'#2e2b31',borderRadius:30}}>EXPLORE OUR FOOD")
  s=s.replace("borderRadius:mobile?10:6}}/>","borderRadius:mobile?10:6,mixBlendMode:current===1?'multiply':undefined}}/>")
  s=s.replace('<svg viewBox="0 0 24 24" width="17"','<AnimatePresence initial={false} mode="wait"><motion.svg key={paused?"play":"pause"} initial={reduced?false:{opacity:0,filter:"blur(4px)"}} animate={{opacity:1,filter:"blur(0px)"}} exit={{opacity:0,filter:"blur(4px)"}} transition={{duration:reduced?0:.15}} viewBox="0 0 24 24" width="17"')
  s=s.replace('</svg></button><button type="button" aria-label="Next food"','</motion.svg></AnimatePresence></button><button type="button" aria-label="Next food"')
 if 'editorial-motion' in name.lower() or name.endswith('EditorialMotion.tsx'):
  s=s.replace("gap:mobile?12:38}}>","gap:mobile?12:38,maskImage:'linear-gradient(90deg,transparent,#000 8% 92%,transparent)'}}>")
  s=s.replace("linear-gradient(180deg,transparent 20%,rgba(10,12,9,.25) 48%,rgba(10,12,9,.75) 100%)","linear-gradient(180deg in oklch,transparent 20%,rgb(46 43 49 / .25) 48%,rgb(46 43 49 / .8) 100%)")
 p.write_text(s,encoding='utf-8')
# Perceptual CSS tokens use OKLCH; native canvas styles retain corresponding hex values.
def oklch(hex):
 c=[int(hex[i:i+2],16)/255 for i in (1,3,5)];a=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
 l=(.4122214708*a[0]+.5363325363*a[1]+.0514459929*a[2])**(1/3);m=(.2119034982*a[0]+.6806995451*a[1]+.1073969566*a[2])**(1/3);s=(.0883024619*a[0]+.2817188376*a[1]+.6299787005*a[2])**(1/3)
 L=.2104542553*l+.793617785*m-.0040720468*s;A=1.9779984951*l-2.428592205*m+.4505937099*s;B=.0259040371*l+.7827717662*m-.808675766*s
 return f'oklch({L:.4f} {math.hypot(A,B):.4f} {math.degrees(math.atan2(B,A))%360:.2f})'
tokens={'canvas':'#2e2b31','purple':'#75648c','gold':'#ffc247','paper':'#f3edf6','surface':'#3d3646','muted':'#c9bfd1'}
css='\n/* First reel: Dusty Purple / Charcoal / Gold. */\n:root{'+''.join('--manna-'+k+':'+oklch(v)+';' for k,v in tokens.items())+'--ink:var(--manna-canvas);--green:var(--manna-purple);--pale:var(--manna-paper);--line:rgb(243 237 246 / .2);background:var(--manna-canvas);color:var(--manna-paper);caret-color:var(--manna-gold)}\n'
css+='''.site-header{background:var(--manna-canvas);color:var(--manna-paper);max-width:none;border-color:var(--line)}.site-header .button{background:var(--manna-gold);color:var(--manna-canvas);border-color:transparent}.site-header nav a:hover{border-color:var(--manna-gold)}.site-header .menu-toggle{color:var(--manna-paper)}.site-header .menu-toggle svg{stroke-width:1.7}.wax-editorial,footer,.contact-main{background:var(--manna-canvas);color:var(--manna-paper)}.wax-editorial .product-image{background:var(--manna-paper)}.wax-editorial .product-link,.wax-contact-link{background:var(--manna-gold);color:var(--manna-canvas)}.contact-layout form{background:var(--manna-surface)}.contact-main input,.contact-main textarea,.contact-main select{background:var(--manna-canvas);border-color:var(--line);color:var(--manna-paper)}.contact-main .button{background:var(--manna-gold);color:var(--manna-canvas)}.wax-editorial .button.outline{border-color:var(--line)}.wax-editorial ::selection,::selection{background:var(--manna-gold);color:var(--manna-canvas)}::-webkit-scrollbar-thumb{background:var(--manna-purple);border-color:var(--manna-canvas)}a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline-color:var(--manna-gold)}footer{border-color:var(--line)}.product-image{border-radius:0}.contact-main input,.contact-main select,.contact-main textarea{border-radius:6px}.contact-layout form{border-radius:18px}.menu-toggle>span{display:flex}@media(max-width:640px){.site-header nav{background:var(--manna-canvas);color:var(--manna-paper);border-color:var(--line)}}\n'''
p=r/'src/styles.css';p.write_text(p.read_text(encoding='utf-8')+css,encoding='utf-8')
p=r/'src/main.tsx';s=p.read_text(encoding='utf-8').replace("import { createRoot } from 'react-dom/client'","import { createRoot } from 'react-dom/client'\nimport {AnimatePresence,motion,useReducedMotion} from 'framer-motion'")
s=s.replace('function Header(){const[open,setOpen]=useState(false);','function Header(){const[open,setOpen]=useState(false);const reduced=useReducedMotion();')
s=s.replace('{open?<X/>:<Menu/>}','<AnimatePresence initial={false} mode="wait"><motion.span key={open?"close":"open"} initial={reduced?false:{opacity:0,filter:"blur(4px)"}} animate={{opacity:1,filter:"blur(0px)"}} exit={{opacity:0,filter:"blur(4px)"}} transition={{duration:reduced?0:.15}}>{open?<X/>:<Menu/>}</motion.span></AnimatePresence>')
p.write_text(s,encoding='utf-8')
(r/'framer/theme.json').write_text(json.dumps({'hex':tokens,'oklch':{k:oklch(v) for k,v in tokens.items()},'map':mapping}),encoding='utf-8')
