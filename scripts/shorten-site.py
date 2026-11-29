from pathlib import Path
import re,json
root=Path(__file__).resolve().parent.parent
scenes=json.loads((root/'src/editorial-scenes.json').read_text())
if len(scenes)>5: scenes=[scenes[i] for i in [0,6,10,23,25]]
scenes[0].update(title='A LITTLE LESS PREP.',serif='A LOT MORE FLAVOUR.',body='The first crisp dosa. A samosa split over chai. A bowl of curd rice at the end of a long day. Familiar food brings us back to the moments that matter.\n\nManna Foods is a small food business concept bringing together breakfast batters, teatime snacks and everyday dairy. Spend less time getting started, and more time around the table.')
scenes[-1]['body']='Planning breakfast, stocking your shop, or just curious? Something good starts with a hello.'
(root/'src/editorial-scenes.json').write_text(json.dumps(scenes,indent=2),encoding='utf-8')
p=root/'src/main.tsx'
s=p.read_text();s=re.sub(r"import \{ DishOrbitCarousel, type Dish \}[^\n]*\n|import SamosaOpening[^\n]*\n|const dishes: Dish\[\][^\n]*\n",'',s)
s=s.replace('ShoppingBag, ','').replace(', ShoppingBag','')
s=s.replace('<img src={p.image} alt={p.name} loading="lazy"/>','<img src={p.image} srcSet={[320,640,960].map(w=>p.image.replace("/images/","/images/optimized/").replace(".webp","-"+w+".webp")+" "+w+"w").join(",")} sizes="(max-width:640px) 40vw, 300px" alt={p.name} loading="lazy" decoding="async"/>')
p.write_text(s,encoding='utf-8')
p=root/'src/editorial-home.tsx';s=p.read_text().replace("import SamosaOpening from '../components/ui/samosa-opening'","import OpeningHero from '../components/ui/opening-hero'")
s=s.replace('<SamosaOpening/>','<OpeningHero/>').replace('<section key={i} className="wax-intro">','<section key={i} id="about" className="wax-intro">')
s=s.replace('<motion.p {...appear}>{s.body}</motion.p></section>:s.kind===\'products\'','<motion.p {...appear}>{s.body}</motion.p><a className="wax-contact-link" href="/contact">Let’s talk food <span aria-hidden="true">↗</span></a></section>:s.kind===\'products\'')
s=s.replace("'https://images.pexels.com/photos/14477873/pexels-photo-14477873.jpeg?auto=compress&cs=tinysrgb&w=1920&fm=webp&q=80'","'/images/stock-samosas-1920.webp'")
p.write_text(s,encoding='utf-8')
for path in ['framer/EditorialMotion.tsx','components/ui/editorial-motion.tsx']:
 p=root/path;s=p.read_text()
 s=s.replace("width*.81","width*.62")
 s=s.replace("[1.13,1.02]","[1.02,1]")
 s=s.replace("inset:'-10% 0',width:'100%',height:'120%'","inset:0,width:'100%',height:'100%'")
 s=s.replace("objectFit:'cover',y:reduced?0:drift,scale:reduced?1:zoom","objectFit:'cover',objectPosition:mobile?'50% 45%':'50% 52%',scale:reduced?1:zoom")
 s=s.replace("background:'rgba(10,12,9,.38)'","background:'linear-gradient(180deg,transparent 20%,rgba(10,12,9,.25) 48%,rgba(10,12,9,.75) 100%)'")
 s=s.replace("left:'3%',right:'3%',top:'38%'","left:'6%',right:'6%',bottom:'14%'")
 s=s.replace("fontSize:width*(mobile?.137:.145),letterSpacing:'-.075em',lineHeight:.9,whiteSpace:'nowrap'","fontSize:mobile?Math.min(64,width*.14):Math.min(96,width*.09),letterSpacing:'-.04em',lineHeight:.95,maxWidth:600,textWrap:'balance'")
 s=s.replace("bottom:20,left:25,fontSize:10","bottom:mobile?20:30,left:'6%',right:'6%',fontSize:mobile?13:14")
 s=s.replace("image.includes('images.pexels.com')?[640,1280,1920].map(w=>image.replace(/w=\\d+/,'w='+w)+' '+w+'w').join(','):undefined","image.includes('stock-samosas')?[640,1280,1920].map(w=>image.replace('1920.webp',w+'.webp')+' '+w+'w').join(','):image.includes('images.pexels.com')?[640,1280,1920].map(w=>image.replace(/w=\\d+/,'w='+w)+' '+w+'w').join(','):undefined")
 start=s.index("  {mode==='wall'&&")
 end=s.index("  {mode==='next'",start)
 s=s[:start]+'''  {mode==='wall'&&<div className="food-product-collage" style={{position:'absolute',inset:mobile?'12px':'24px',display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gridTemplateRows:'repeat(2,minmax(0,1fr))',gap:mobile?8:18}}>{[
   ['https://framerusercontent.com/images/kWlMQE7lpmZlpX8BQzdKArDuj8o.webp','Idli & dosa batter'],
   ['https://framerusercontent.com/images/qeCU5qZdAgpfWgoWulcTJX3e5Ec.webp','Medu vada batter'],
   ['https://framerusercontent.com/images/2xKjEUG0XLNiWVBLuJiI9jDY8.webp','Mirchi bajji'],
   ['https://framerusercontent.com/images/9bAdtcRlCpiawXoWOjOZfr8GF4.webp','Mysore bonda'],
   ['https://framerusercontent.com/images/2O44K4WlRtQbrLiKwCl1GekqjfU.webp','Paneer'],
   ['https://framerusercontent.com/images/mUzHNXA9SboN3QU14MgiHHycKI.webp','Milk']
  ].map(([src,title],i)=><a key={title} href={'/contact?product='+encodeURIComponent(title)} aria-label={'Enquire about '+title} style={{display:'flex',flexDirection:'column',minHeight:0,padding:mobile?10:20,background:PALETTE[i],color:'#1a191b',overflow:'hidden',transform:'rotate('+(i%2?1:-1)+'deg)'}}><img src={src} alt={title} loading="lazy" decoding="async" style={{minHeight:0,flex:1,width:'100%',objectFit:'contain',mixBlendMode:'multiply'}}/><span style={{fontFamily:'Archivo,sans-serif',fontSize:mobile?12:22,fontWeight:700,lineHeight:1.1,marginTop:mobile?8:16}}>{title}</span></a>)}</div>}
''' + s[end:]
 p.write_text(s,encoding='utf-8')
# Keep the original 3D material for the deterministic Remotion render.
s=(root/'components/ui/samosa-opening.tsx').read_text();shader=s[s.index('const VERTEX'):s.index('function Arrow')]
(root/'motion/samosa-shaders.ts').write_text(shader.replace('const VERTEX','export const VERTEX').replace('const FRAGMENT','export const FRAGMENT'),encoding='utf-8')
